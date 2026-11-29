function confirmResetDemo() {
  openModal(`
    <div class="bg-navy-800 text-white p-6 border border-white/10 rounded-2xl">
      <div class="flex items-center gap-3 text-rose-400 mb-3">
        <div class="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center">
          <i data-lucide="rotate-ccw" class="w-5 h-5"></i>
        </div>
        <h3 class="font-display font-bold text-lg text-white">Reset Factory Demo Data?</h3>
      </div>
      <p class="text-sm text-slate-300 mb-6">
        This will restore all initial factory products, 12 serialized QR codes, customer coin balances, rewards stock, and fraud alerts back to default values.
      </p>
      <div class="flex justify-end gap-3">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-medium">Cancel</button>
        <button onclick="executeResetDemo()" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold shadow-lg shadow-rose-600/25">Yes, Reset Everything</button>
      </div>
    </div>
  `);
}

function executeResetDemo() {
  localStorage.removeItem(STORAGE_KEY);
  state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  saveState();
  closeModal();
  showToast('Demo data restored to original factory state!', 'info');
  renderApp();
}

/*************************************************************************
 * 2. PAGE MAP & NAVIGATION ENGINE (14 VIEWS, 3 PORTALS)
 *
 *  PUBLIC   (no login)  : 1 Home -> 2 Login/Register, 4 QR Scan (verify)
 *  CUSTOMER (login)     : 3 Dashboard, 4 Scan, 5 Wallet, 6 Rewards, 7 History, 8 Profile
 *  ADMIN    (admin login): 9 Admin Login -> 10 Dashboard, 11 Customers, 12 Products,
 *                          13 QR Management, 14 Rewards Mgmt
 *
 *  `portals` = which portal's sub-navigation shows that page.
 *************************************************************************/
const ALL_VIEWS = [
  { id: 'home',                  num: '1',  label: 'Home Page',        icon: 'home',             portals: ['public', 'customer'] },
  { id: 'customer-auth',         num: '2',  label: 'Login / Register', icon: 'log-in',           portals: ['public'] },
  { id: 'customer-dashboard',    num: '3',  label: 'Dashboard',        icon: 'layout-dashboard', portals: ['customer'] },
  { id: 'customer-scan',         num: '4',  label: 'QR Scan Portal',   icon: 'qr-code',          portals: ['public', 'customer'] },
  { id: 'customer-wallet',       num: '5',  label: 'My Wallet',        icon: 'wallet',           portals: ['customer'] },
  { id: 'customer-rewards',      num: '6',  label: 'Rewards Store',    icon: 'gift',             portals: ['customer'] },
  { id: 'customer-transactions', num: '7',  label: 'History',          icon: 'history',          portals: ['customer'] },
  { id: 'customer-profile',      num: '8',  label: 'My Profile',       icon: 'user-cog',         portals: ['customer'] },
  { id: 'admin-login',           num: '9',  label: 'Admin Login',      icon: 'key-round',        portals: ['admin-guest'] },
  { id: 'admin-dashboard',       num: '10', label: 'Admin Dashboard',  icon: 'bar-chart-3',      portals: ['admin'] },
  { id: 'admin-customers',       num: '11', label: 'Customers',        icon: 'users',            portals: ['admin'] },
  { id: 'admin-products',        num: '12', label: 'Products',         icon: 'boxes',            portals: ['admin'] },
  { id: 'admin-qr',              num: '13', label: 'QR Management',    icon: 'qr-code',          portals: ['admin'] },
  { id: 'admin-rewards',         num: '14', label: 'Rewards Mgmt',     icon: 'award',            portals: ['admin'] }
];

// Pages that need a logged-in customer (4 = Scan is public: it can verify, but claiming needs login)
const PROTECTED_CUSTOMER_VIEWS = ['customer-dashboard', 'customer-wallet', 'customer-rewards', 'customer-transactions', 'customer-profile'];
// Pages that need an authenticated admin
const PROTECTED_ADMIN_VIEWS = ['admin-dashboard', 'admin-customers', 'admin-products', 'admin-qr', 'admin-rewards'];

function getActiveCustomer() {
  if (!state.activeCustomerId) return null;
  const c = state.customers.find(c => c.id === state.activeCustomerId) || null;
  // A suspended account is treated as logged out (so admin "Suspend" really locks the user out)
  if (c && c.status === 'Suspended') return null;
  return c;
}

function getProductById(id) {
  return state.products.find(p => p.id === id) || { name: 'Unknown Product', sku: 'N/A', coins: 0, status: 'Inactive' };
}

function getCurrentTimestamp() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function isAdminView(viewId) {
  return viewId.startsWith('admin-');
}

/** Which portal a page belongs to right now (scan page depends on login state). */
function getActivePortal(viewId) {
  if (isAdminView(viewId)) return 'admin';
  if (viewId === 'home' || viewId === 'customer-auth') return 'public';
  if (viewId === 'customer-scan') return getActiveCustomer() ? 'customer' : 'public';
  return 'customer';
}

/** Route guard: returns the page the user is actually allowed to see. */
function resolveView(viewId) {
  if (!ALL_VIEWS.some(v => v.id === viewId)) return 'home';
  if (PROTECTED_CUSTOMER_VIEWS.includes(viewId) && !getActiveCustomer()) return 'customer-auth';
  if (PROTECTED_ADMIN_VIEWS.includes(viewId) && !state.isAdminAuthenticated) return 'admin-login';
  if (viewId === 'admin-login' && state.isAdminAuthenticated) return 'admin-dashboard';
  return viewId;
}

function navigateTo(viewId, options = {}) {
  if (options.prefillCode) state.pendingScanCode = options.prefillCode;

  const target = resolveView(viewId);

  if (target !== viewId) {
    // Redirected by a guard -> remember where the user wanted to go, send them back after login
    if (target === 'customer-auth') {
      state.returnTo = { portal: 'customer', view: viewId, code: options.prefillCode || '' };
      showToast('Please login to continue.', 'warning');
    } else if (target === 'admin-login') {
      state.returnTo = { portal: 'admin', view: viewId };
      showToast('Admin authentication required.', 'warning');
    }
  } else if (target !== 'customer-auth' && target !== 'admin-login') {
    state.returnTo = null; // normal navigation clears any stale "return to" target
  }

  state.currentView = target;
  saveState();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderApp();
}

function switchPortalMode(mode) {
  if (mode === 'public') navigateTo('home');
  else if (mode === 'customer') navigateTo(getActiveCustomer() ? 'customer-dashboard' : 'customer-auth');
  else if (mode === 'admin') navigateTo(state.isAdminAuthenticated ? 'admin-dashboard' : 'admin-login');
}

/** Called after any successful customer login / register: go back to where they were headed. */
function afterCustomerLogin() {
  const r = state.returnTo;
  state.returnTo = null;
  if (r && r.portal === 'customer' && r.view) navigateTo(r.view, { prefillCode: r.code });
  else navigateTo('customer-dashboard');
}

/** Called after successful admin login. */
function afterAdminLogin() {
  const r = state.returnTo;
  state.returnTo = null;
  if (r && r.portal === 'admin' && r.view) navigateTo(r.view);
  else navigateTo('admin-dashboard');
}

/** Customer scan page -> "Login" button keeps the typed code and returns to scan after login. */
function requireCustomerLogin(view = 'customer-scan') {
  const input = document.getElementById('scan-code-input');
  state.returnTo = { portal: 'customer', view, code: input ? input.value.trim() : '' };
  navigateTo('customer-auth');
}

function logoutAdmin() {
  state.isAdminAuthenticated = false;
  saveState();
  showToast('Logged out from Factory Admin.', 'info');
  navigateTo('admin-login');
}

/*************************************************************************
 * 3. TOAST & MODAL UTILITIES (Zero alert() / confirm())
 *************************************************************************/
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const id = 'toast-' + Date.now();
  const styles = {
    success: 'bg-emerald-950/95 border-emerald-500/40 text-emerald-100',
    error: 'bg-rose-950/95 border-rose-500/40 text-rose-100',
    warning: 'bg-amber-950/95 border-amber-500/40 text-amber-100',
    info: 'bg-navy-800/95 border-royal-500/40 text-slate-100'
  };
  const icons = {
    success: 'check-circle-2',
    error: 'shield-alert',
    warning: 'alert-triangle',
    info: 'info'
  };

  const el = document.createElement('div');
  el.id = id;
  el.className = `pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-2xl backdrop-blur-md transition-all transform translate-y-0 ${styles[type] || styles.info}`;
  el.innerHTML = `
    <i data-lucide="${icons[type] || 'info'}" class="w-5 h-5 shrink-0 mt-0.5"></i>
    <div class="text-xs sm:text-sm font-medium leading-snug flex-1">${message}</div>
    <button onclick="document.getElementById('${id}')?.remove()" class="opacity-70 hover:opacity-100">
      <i data-lucide="x" class="w-4 h-4"></i>
    </button>
  `;
  container.appendChild(el);
  lucide.createIcons();
  setTimeout(() => el.remove(), 4500);
}

function openModal(htmlContent) {
  const backdrop = document.getElementById('modal-backdrop');
  const box = document.getElementById('modal-box');
  box.innerHTML = htmlContent;
  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.add('hidden');
}

// Close modal on backdrop click
document.getElementById('modal-backdrop').addEventListener('click', (e) => {
  if (e.target.id === 'modal-backdrop') closeModal();
});

/*************************************************************************
 * 4. NAVIGATION BAR RENDERER
 *************************************************************************/
function getNavItems(portal) {
  const byId = id => ALL_VIEWS.find(v => v.id === id);
  if (portal === 'admin') {
    return state.isAdminAuthenticated
      ? ALL_VIEWS.filter(v => v.portals.includes('admin'))
      : [byId('admin-login')];
  }
  if (portal === 'customer') return ALL_VIEWS.filter(v => v.portals.includes('customer'));
  // Public portal: Home, Login (or Dashboard when already signed in), QR Scan
  return [
    byId('home'),
    getActiveCustomer() ? byId('customer-dashboard') : byId('customer-auth'),
    byId('customer-scan')
  ];
}

function renderNavigation() {
  const v = state.currentView;
  const activeGroup = getActivePortal(v);

  // Highlight top portal pills
  ['public', 'customer', 'admin'].forEach(g => {
    const btn = document.getElementById(`mode-btn-${g}`);
    const mobBtn = document.getElementById(`mob-mode-${g}`);
    const isActive = activeGroup === g;
    if (btn) {
      btn.className = isActive
        ? 'px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 bg-royal-600 text-white shadow'
        : 'px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 text-slate-300 hover:text-white hover:bg-white/5';
    }
    if (mobBtn) {
      mobBtn.className = isActive
        ? 'flex-1 py-1.5 rounded-lg text-xs font-semibold text-center transition bg-royal-600 text-white'
        : 'flex-1 py-1.5 rounded-lg text-xs font-semibold text-center transition bg-navy-800 text-slate-300';
    }
  });

  // Header coin pill + logout button (depend on who is logged in)
  const customer = getActiveCustomer();
  const coinPill = document.getElementById('header-coin-pill');
  if (customer && activeGroup !== 'admin') {
    coinPill.classList.remove('hidden');
    coinPill.classList.add('flex');
    document.getElementById('header-coin-balance').textContent = customer.coins.toLocaleString();
  } else {
    coinPill.classList.add('hidden');
    coinPill.classList.remove('flex');
  }

  const logoutBtn = document.getElementById('header-logout-btn');
  const logoutLabel = document.getElementById('header-logout-label');
  if (activeGroup === 'admin' && state.isAdminAuthenticated) {
    logoutBtn.onclick = logoutAdmin;
    logoutLabel.textContent = 'Admin Logout';
    logoutBtn.classList.remove('hidden'); logoutBtn.classList.add('flex');
  } else if (activeGroup !== 'admin' && customer) {
    logoutBtn.onclick = logoutCustomer;
    logoutLabel.textContent = 'Logout';
    logoutBtn.classList.remove('hidden'); logoutBtn.classList.add('flex');
  } else {
    logoutBtn.classList.add('hidden'); logoutBtn.classList.remove('flex');
  }

  // Sub-navigation for the active portal
  const subNav = document.getElementById('sub-nav-links');
  subNav.innerHTML = getNavItems(activeGroup).map(item => {
    const active = item.id === v;
    return `
      <button onclick="navigateTo('${item.id}')"
        class="px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition ${
          active
            ? 'bg-gold-500 text-navy-950 font-bold shadow-sm'
            : 'text-slate-300 hover:text-white hover:bg-white/10'
        }">
        <span class="text-[10px] px-1.5 py-0.2 rounded ${active ? 'bg-navy-950/20 text-navy-950' : 'bg-white/10 text-slate-400'}">${item.num}</span>
        <i data-lucide="${item.icon}" class="w-3.5 h-3.5"></i>
        <span>${item.label}</span>
      </button>
    `;
  }).join('');
}

/*************************************************************************
 * 5. VIEW RENDERERS (ALL 14 VIEWS)
 *************************************************************************/
function renderApp() {
  // Guard again on render: a saved/reloaded page must not bypass login
  const v = resolveView(state.currentView);
  state.currentView = v;
  renderNavigation();
  const root = document.getElementById('app-root');

  // Admin pages = light enterprise theme, everything else = dark navy
  if (isAdminView(v) && v !== 'admin-login') {
    document.body.className = 'bg-slate-100 text-slate-900 min-h-screen flex flex-col selection:bg-royal-600 selection:text-white';
  } else {
    document.body.className = 'bg-navy-900 text-slate-100 min-h-screen flex flex-col selection:bg-royal-600 selection:text-white';
  }

  switch (v) {
    case 'home': root.innerHTML = renderHomeView(); break;
    case 'customer-auth': root.innerHTML = renderCustomerAuthView(); break;
    case 'customer-dashboard': root.innerHTML = renderCustomerDashboardView(); break;
    case 'customer-scan': root.innerHTML = renderScanProductView(); break;
    case 'customer-wallet': root.innerHTML = renderCustomerWalletView(); break;
    case 'customer-rewards': root.innerHTML = renderRewardsStoreView(); break;
    case 'customer-transactions': root.innerHTML = renderTransactionsView(); break;
    case 'customer-profile': root.innerHTML = renderCustomerProfileView(); break;
    case 'admin-login': root.innerHTML = renderAdminLoginView(); break;
    case 'admin-dashboard': root.innerHTML = renderAdminDashboardView(); break;
    case 'admin-customers': root.innerHTML = renderAdminCustomersView(); break;
    case 'admin-products': root.innerHTML = renderAdminProductsView(); break;
    case 'admin-qr': root.innerHTML = renderAdminQRView(); initAdminQRCodes(); break;
    case 'admin-rewards': root.innerHTML = renderAdminRewardsView(); break;
    default: root.innerHTML = renderHomeView();
  }

  lucide.createIcons();
}
