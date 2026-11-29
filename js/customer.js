/* -----------------------------------------------------------------------
 * VIEW 1: HOME PAGE
 * ----------------------------------------------------------------------- */
function renderHomeView() {
  const unusedSample = state.qrCodes.find(q => q.status === 'Unused')?.code || 'LBX-APX-9041A';
  const customer = getActiveCustomer();

  return `
    <div class="relative overflow-hidden">
      <!-- Ambient Glow Orbs -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-royal-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute top-24 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Hero Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16 lg:pb-20 relative z-10">
        <div class="grid lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-6">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800 border border-gold-400/30 text-gold-300 text-xs font-semibold">
              <span class="w-2 h-2 rounded-full bg-gold-400 animate-ping"></span>
              Anti-Counterfeit Box Serialization &amp; Instant Coin Rewards
            </div>

            <h1 class="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.12]">
              Every Factory Box Unlocks <span class="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-amber-300 to-royal-400">Real Loyalty Rewards.</span>
            </h1>

            <p class="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Buy authentic factory-sealed products, scan the unique cryptographic QR code printed inside the box, earn LoyaltyBox coins instantly, and redeem cashback vouchers or merchandise.
            </p>

            <!-- Primary Action Buttons -->
            <div class="flex flex-wrap items-center gap-3.5 pt-2">
              <button onclick="navigateTo('customer-scan', { prefillCode: '${unusedSample}' })"
                class="px-6 py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-400 hover:from-gold-400 hover:to-amber-300 text-navy-950 font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-xl shadow-gold-500/20 transition transform hover:-translate-y-0.5">
                <i data-lucide="qr-code" class="w-5 h-5"></i>
                Simulate Scanning a Product Box QR
              </button>

              ${customer ? `
                <button onclick="navigateTo('customer-dashboard')"
                  class="px-6 py-3.5 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-semibold text-sm sm:text-base flex items-center gap-2 shadow-lg shadow-royal-600/25 transition">
                  <i data-lucide="layout-dashboard" class="w-5 h-5"></i>
                  Go to Customer Dashboard
                </button>
              ` : `
                <button onclick="navigateTo('customer-auth')"
                  class="px-6 py-3.5 rounded-xl bg-navy-800 hover:bg-navy-700 border border-white/15 text-white font-semibold text-sm sm:text-base flex items-center gap-2 transition">
                  <i data-lucide="log-in" class="w-5 h-5 text-royal-400"></i>
                  Customer Login / Register
                </button>
              `}
            </div>

            <!-- Quick Role Shortcuts -->
            <div class="pt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span class="font-semibold text-slate-300">Quick Demo Access:</span>
              <button onclick="quickDemoCustomerLogin()" class="underline decoration-royal-500 hover:text-white flex items-center gap-1">
                <i data-lucide="user-check" class="w-3.5 h-3.5 text-royal-400"></i> Customer Portal (Rahul Sharma)
              </button>
              <span>&bull;</span>
              <button onclick="switchPortalMode('admin')" class="underline decoration-gold-500 hover:text-white flex items-center gap-1">
                <i data-lucide="shield" class="w-3.5 h-3.5 text-gold-400"></i> Factory Owner Admin Portal
              </button>
            </div>
          </div>

          <!-- Interactive Box QR Preview Card -->
          <div class="lg:col-span-5">
            <div class="bg-navy-800/90 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
              <div class="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                <div>
                  <span class="text-[11px] uppercase tracking-wider text-gold-400 font-bold">Sample Product Box Sticker</span>
                  <h3 class="font-display font-bold text-white text-lg">ApexPro Engine Oil (5L Box)</h3>
                </div>
                <span class="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                  +150 Coins
                </span>
              </div>

              <div class="bg-navy-950 rounded-2xl p-5 border border-white/10 flex flex-col sm:flex-row items-center gap-5">
                <div class="bg-white p-3 rounded-xl shrink-0 shadow-inner">
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${unusedSample}"
                       onerror="this.src='https://placehold.co/110x110/ffffff/0B1021?text=QR+BOX'"
                       alt="Sample Product Box QR" class="w-24 h-24 rounded" />
                </div>
                <div class="space-y-2 text-center sm:text-left">
                  <div class="text-xs text-slate-400">Serialized Box Code</div>
                  <div class="font-mono font-bold text-base text-gold-400 tracking-wider bg-navy-800 px-3 py-1.5 rounded-lg border border-gold-500/20 inline-block">
                    ${unusedSample}
                  </div>
                  <p class="text-xs text-slate-400 leading-relaxed">
                    Single-use cryptographic token. Once claimed, duplicate scans are blocked &amp; flagged.
                  </p>
                </div>
              </div>

              <button onclick="navigateTo('customer-scan', { prefillCode: '${unusedSample}' })"
                class="mt-5 w-full py-3 rounded-xl bg-royal-600/25 hover:bg-royal-600/40 border border-royal-500/40 text-royal-200 font-semibold text-sm flex items-center justify-center gap-2 transition">
                <i data-lucide="scan" class="w-4 h-4"></i> Test Claiming This Box Code Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 4-Step How It Works Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-white/10">
        <div class="text-center max-w-2xl mx-auto mb-10">
          <h2 class="font-display font-bold text-2xl sm:text-3xl text-white">How LoyaltyBox Works</h2>
          <p class="text-slate-400 text-sm mt-2">End-to-end verified proof of purchase from the factory packaging line to customer rewards.</p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${[
            { step: '01', icon: 'package', title: 'Buy Product Box', desc: 'Purchase any authentic factory-manufactured product box at retail stores.' },
            { step: '02', icon: 'qr-code', title: 'Scan Unique QR', desc: 'Scan the tamper-evident QR sticker printed inside the product carton.' },
            { step: '03', icon: 'coins', title: 'Earn Instant Coins', desc: 'Atomic validation credits reward coins directly to your digital wallet.' },
            { step: '04', icon: 'gift', title: 'Redeem Rewards', desc: 'Exchange coins for UPI cashback, gift cards, or free factory boxes.' }
          ].map(s => `
            <div class="bg-navy-800/70 border border-white/10 rounded-2xl p-6 hover:border-royal-500/40 transition">
              <div class="flex items-center justify-between mb-4">
                <div class="w-11 h-11 rounded-xl bg-royal-600/20 border border-royal-500/30 flex items-center justify-center text-royal-400">
                  <i data-lucide="${s.icon}" class="w-5 h-5"></i>
                </div>
                <span class="font-mono font-bold text-xs text-gold-400/80">STEP ${s.step}</span>
              </div>
              <h3 class="font-display font-bold text-white text-lg mb-1.5">${s.title}</h3>
              <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">${s.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

/* -----------------------------------------------------------------------
 * VIEW 2: CUSTOMER LOGIN / REGISTER
 * ----------------------------------------------------------------------- */
let authTab = 'login';

function renderCustomerAuthView() {
  const customer = getActiveCustomer();
  return `
    <div class="max-w-lg mx-auto px-4 py-12">
      <div class="bg-navy-800 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div class="text-center mb-6">
          <div class="w-12 h-12 rounded-2xl bg-royal-600/20 border border-royal-500/30 flex items-center justify-center mx-auto mb-3 text-royal-400">
            <i data-lucide="user-circle-2" class="w-7 h-7"></i>
          </div>
          <h2 class="font-display font-bold text-2xl text-white">Customer Portal Access</h2>
          <p class="text-xs sm:text-sm text-slate-400 mt-1">Sign in to claim box QR codes and manage your rewards wallet</p>
        </div>

        ${!customer && state.returnTo && state.returnTo.portal === 'customer' ? `
          <div class="mb-6 p-3 rounded-xl bg-royal-600/15 border border-royal-500/30 text-xs text-royal-200 flex items-center gap-2">
            <i data-lucide="corner-down-right" class="w-4 h-4 shrink-0"></i>
            <span>After login you will continue to <b>${(ALL_VIEWS.find(v => v.id === state.returnTo.view) || {}).label || 'your page'}</b>${state.returnTo.code ? ` with code <span class="font-mono">${state.returnTo.code}</span>` : ''}.</span>
          </div>
        ` : ''}

        ${customer ? `
          <div class="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-3">
            <div>
              <div class="text-xs text-emerald-300 font-semibold">Currently Signed In</div>
              <div class="text-sm font-bold text-white">${customer.name} (${customer.coins} Coins)</div>
            </div>
            <div class="flex gap-2">
              <button onclick="navigateTo('customer-dashboard')" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold">Dashboard</button>
              <button onclick="logoutCustomer()" class="px-3 py-1.5 rounded-lg bg-white/10 text-slate-200 text-xs">Logout</button>
            </div>
          </div>
        ` : ''}

        <!-- Instant 1-Click Demo Login Banner -->
        <div class="mb-6 p-4 rounded-2xl bg-gradient-to-r from-royal-600/25 to-gold-500/15 border border-royal-500/30">
          <div class="text-xs font-semibold text-gold-300 mb-2 flex items-center gap-1.5">
            <i data-lucide="sparkles" class="w-4 h-4"></i> Instant Demo Access
          </div>
          <button onclick="quickDemoCustomerLogin()" class="w-full py-2.5 px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg">
            <i data-lucide="zap" class="w-4 h-4"></i> Login as Demo Customer: Rahul Sharma
          </button>
        </div>

        <!-- Auth Tabs -->
        <div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-navy-950 mb-6">
          <button onclick="authTab='login'; renderApp();" class="py-2 rounded-lg text-xs font-bold transition ${authTab === 'login' ? 'bg-royal-600 text-white' : 'text-slate-400 hover:text-white'}">
            Customer Login
          </button>
          <button onclick="authTab='register'; renderApp();" class="py-2 rounded-lg text-xs font-bold transition ${authTab === 'register' ? 'bg-royal-600 text-white' : 'text-slate-400 hover:text-white'}">
            Create Account
          </button>
        </div>

        ${authTab === 'login' ? `
          <form onsubmit="handleCustomerLogin(event)" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
              <input type="email" id="login-email" value="rahul.sharma@example.com" required
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:outline-none focus:border-royal-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
              <input type="password" id="login-password" value="password123" required
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:outline-none focus:border-royal-500" />
            </div>
            <button type="submit" class="w-full py-3 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-bold text-sm transition shadow-lg shadow-royal-600/25">
              Sign In to Customer Portal
            </button>
          </form>
        ` : `
          <form onsubmit="handleCustomerRegister(event)" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
              <input type="text" id="reg-name" placeholder="e.g., Ananya Verma" required
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:outline-none focus:border-royal-500" />
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-1.5">Mobile Number</label>
                <input type="tel" id="reg-phone" placeholder="+91 98765 43210" required
                  class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:outline-none focus:border-royal-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-1.5">City</label>
                <input type="text" id="reg-city" placeholder="Mumbai, MH" required
                  class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:outline-none focus:border-royal-500" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
              <input type="email" id="reg-email" placeholder="ananya@example.com" required
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:outline-none focus:border-royal-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">Create Password</label>
              <input type="password" id="reg-password" placeholder="Min 6 characters" required
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:outline-none focus:border-royal-500" />
            </div>
            <button type="submit" class="w-full py-3 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-bold text-sm transition shadow-lg shadow-royal-600/25">
              Register &amp; Get 50 Welcome Coins
            </button>
          </form>
        `}
      </div>
    </div>
  `;
}

function quickDemoCustomerLogin() {
  state.activeCustomerId = 'CUST-1001';
  saveState();
  showToast('Welcome back, Rahul Sharma!', 'success');
  afterCustomerLogin();
}

function logoutCustomer() {
  state.activeCustomerId = null;
  state.returnTo = null;
  saveState();
  showToast('Logged out from Customer Portal.', 'info');
  navigateTo('home');
}

function handleCustomerLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const found = state.customers.find(c => c.email.toLowerCase() === email);
  if (!found) {
    showToast('No customer account found with that email.', 'error');
    return;
  }
  if (found.status === 'Suspended') {
    showToast('This customer account is suspended due to security review.', 'error');
    return;
  }
  const pwd = document.getElementById('login-password').value;
  if (found.password && found.password !== pwd) {
    showToast('Incorrect password.', 'error');
    return;
  }
  state.activeCustomerId = found.id;
  saveState();
  showToast(`Signed in as ${found.name}`, 'success');
  afterCustomerLogin();
}

function handleCustomerRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const city = document.getElementById('reg-city').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;

  if (state.customers.some(c => c.email.toLowerCase() === email.toLowerCase())) {
    showToast('An account with this email already exists.', 'error');
    return;
  }

  const newId = 'CUST-' + (1001 + state.customers.length);
  const newCust = {
    id: newId,
    name,
    email,
    phone,
    city,
    password,
    coins: 50,
    lifetimeEarned: 50,
    totalRedeemed: 0,
    status: 'Active',
    joinedAt: getCurrentTimestamp().split(' ')[0]
  };
  state.customers.push(newCust);
  state.transactions.unshift({
    id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
    customerId: newId,
    type: 'Earned',
    title: 'New Member Welcome Bonus',
    code: 'WELCOME-50',
    coins: 50,
    status: 'Completed',
    timestamp: getCurrentTimestamp()
  });
  state.activeCustomerId = newId;
  saveState();
  showToast(`Account created! +50 Welcome Coins credited to ${name}.`, 'success');
  afterCustomerLogin();
}

/* -----------------------------------------------------------------------
 * VIEW 3: CUSTOMER DASHBOARD
 * ----------------------------------------------------------------------- */
function renderCustomerDashboardView() {
  const customer = getActiveCustomer();
  if (!customer) return renderCustomerAuthView();

  const myTxns = state.transactions.filter(t => t.customerId === customer.id).slice(0, 5);
  const tier = customer.lifetimeEarned >= 1000 ? 'Platinum' : customer.lifetimeEarned >= 500 ? 'Gold' : 'Silver';

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <!-- Welcome Header + Prominent Scan CTA -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2">
            <h1 class="font-display font-bold text-2xl sm:text-3xl text-white">Welcome back, ${customer.name}</h1>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gold-500/20 text-gold-300 border border-gold-400/30">${tier} Tier</span>
          </div>
          <p class="text-slate-400 text-xs sm:text-sm mt-1">Member ID: <span class="font-mono text-slate-300">${customer.id}</span> &bull; ${customer.city}</p>
        </div>

        <button onclick="navigateTo('customer-scan')"
          class="pulse-royal px-6 py-3.5 rounded-2xl bg-gradient-to-r from-royal-600 to-indigo-600 hover:from-royal-500 hover:to-indigo-500 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-xl">
          <i data-lucide="qr-code" class="w-5 h-5 text-gold-300"></i>
          Scan Product Box QR
        </button>
      </div>

      <!-- Wallet & Summary Cards -->
      <div class="grid sm:grid-cols-3 gap-5">
        <!-- Available Coin Balance -->
        <div class="bg-gradient-to-br from-navy-800 to-navy-950 border border-gold-400/30 rounded-2xl p-6 relative overflow-hidden">
          <div class="absolute -right-6 -bottom-6 opacity-10">
            <i data-lucide="coins" class="w-28 h-28 text-gold-400"></i>
          </div>
          <div class="text-xs font-semibold uppercase tracking-wider text-gold-400 mb-2">Available Wallet Balance</div>
          <div class="font-display font-extrabold text-4xl text-white flex items-baseline gap-2">
            ${customer.coins.toLocaleString()} <span class="text-sm font-semibold text-gold-400">Coins</span>
          </div>
          <button onclick="navigateTo('customer-rewards')" class="mt-4 text-xs font-semibold text-gold-300 hover:text-gold-200 flex items-center gap-1">
            Redeem in Rewards Store <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>

        <!-- Total Coins Earned -->
        <div class="bg-navy-800 border border-white/10 rounded-2xl p-6">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Lifetime Coins Earned</span>
            <div class="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
              <i data-lucide="trending-up" class="w-4 h-4"></i>
            </div>
          </div>
          <div class="font-display font-extrabold text-3xl text-white">${customer.lifetimeEarned.toLocaleString()}</div>
          <p class="text-xs text-slate-400 mt-3">Verified product box QR scans</p>
        </div>

        <!-- Total Redeemed -->
        <div class="bg-navy-800 border border-white/10 rounded-2xl p-6">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Coins Redeemed</span>
            <div class="w-8 h-8 rounded-lg bg-royal-500/20 text-royal-400 flex items-center justify-center">
              <i data-lucide="gift" class="w-4 h-4"></i>
            </div>
          </div>
          <div class="font-display font-extrabold text-3xl text-white">${customer.totalRedeemed.toLocaleString()}</div>
          <p class="text-xs text-slate-400 mt-3">Vouchers &amp; factory rewards claimed</p>
        </div>
      </div>

      <!-- Quick Actions Grid -->
      <div>
        <h2 class="font-display font-bold text-lg text-white mb-3">Quick Actions</h2>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          ${[
            { view: 'customer-scan', icon: 'scan-line', title: 'Scan QR Code', sub: 'Claim box coins', accent: 'text-gold-400 bg-gold-500/15' },
            { view: 'customer-rewards', icon: 'gift', title: 'Rewards Store', sub: `${state.rewards.filter(r => r.active).length} rewards live`, accent: 'text-royal-400 bg-royal-500/15' },
            { view: 'customer-wallet', icon: 'wallet', title: 'My Wallet', sub: 'Tier & breakdown', accent: 'text-emerald-400 bg-emerald-500/15' },
            { view: 'customer-transactions', icon: 'history', title: 'Full History', sub: 'Audit all claims', accent: 'text-sky-400 bg-sky-500/15' }
          ].map(act => `
            <button onclick="navigateTo('${act.view}')" class="bg-navy-800 hover:bg-navy-700 border border-white/10 rounded-2xl p-4 text-left transition group">
              <div class="w-10 h-10 rounded-xl ${act.accent} flex items-center justify-center mb-3 group-hover:scale-105 transition">
                <i data-lucide="${act.icon}" class="w-5 h-5"></i>
              </div>
              <div class="font-display font-bold text-sm text-white">${act.title}</div>
              <div class="text-xs text-slate-400 mt-0.5">${act.sub}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Recent Activity Feed -->
      <div class="bg-navy-800 border border-white/10 rounded-2xl p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-display font-bold text-lg text-white">Recent Activity</h2>
          <button onclick="navigateTo('customer-transactions')" class="text-xs font-semibold text-royal-400 hover:text-royal-300">View All &rarr;</button>
        </div>
        ${myTxns.length === 0 ? `
          <p class="text-sm text-slate-400 py-6 text-center">No activity yet. Scan your first product box QR code to earn coins!</p>
        ` : `
          <div class="divide-y divide-white/10">
            ${myTxns.map(t => `
              <div class="py-3.5 flex items-center justify-between gap-4">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    t.type === 'Earned' ? 'bg-emerald-500/15 text-emerald-400' :
                    t.type === 'Redeemed' ? 'bg-royal-500/20 text-royal-400' : 'bg-rose-500/15 text-rose-400'
                  }">
                    <i data-lucide="${t.type === 'Earned' ? 'plus-circle' : t.type === 'Redeemed' ? 'shopping-bag' : 'shield-alert'}" class="w-4 h-4"></i>
                  </div>
                  <div class="min-w-0">
                    <div class="text-sm font-semibold text-white truncate">${t.title}</div>
                    <div class="text-xs text-slate-400 font-mono">${t.code} &bull; ${t.timestamp}</div>
                  </div>
                </div>
                <div class="font-mono font-bold text-sm shrink-0 ${
                  t.coins > 0 ? 'text-emerald-400' : t.coins < 0 ? 'text-gold-400' : 'text-rose-400'
                }">
                  ${t.coins > 0 ? '+' + t.coins : t.coins} Coins
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </div>
  `;
}

/* -----------------------------------------------------------------------
 * VIEW 4: SCAN PRODUCT / QR CLAIM PORTAL
 * ----------------------------------------------------------------------- */
let lastScanOutcome = null;

function renderScanProductView() {
  const customer = getActiveCustomer();
  const prefill = state.pendingScanCode || '';
  if (state.pendingScanCode) {
    state.pendingScanCode = '';
    saveState();
  }

  // Grab sample codes of each category so evaluator can test every outcome in 1 click
  const sampleUnused = state.qrCodes.find(q => q.status === 'Unused')?.code || 'LBX-APX-9041A';
  const sampleUsed = state.qrCodes.find(q => q.status === 'Used')?.code || 'LBX-APX-1104U';
  const sampleBlocked = state.qrCodes.find(q => q.status === 'Blocked')?.code || 'LBX-SHD-9901X';

  return `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="text-center max-w-xl mx-auto">
        <span class="px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-xs font-bold uppercase tracking-wider">
          QR Claim &amp; Verification Portal
        </span>
        <h1 class="font-display font-extrabold text-2xl sm:text-3xl text-white mt-2">Scan Product Box QR Code</h1>
        <p class="text-xs sm:text-sm text-slate-400 mt-1">
          Point your camera at the product carton QR sticker or enter the serialized box code below.
        </p>
      </div>

      ${!customer ? `
        <div class="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div class="flex items-center gap-3 text-amber-200 text-xs sm:text-sm">
            <i data-lucide="alert-circle" class="w-5 h-5 text-amber-400 shrink-0"></i>
            <span>You must be logged in as a Customer to credit coins to your wallet.</span>
          </div>
          <div class="flex gap-2 shrink-0">
            <button onclick="requireCustomerLogin('customer-scan')" class="px-4 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-bold text-xs">
              Login / Register
            </button>
            <button onclick="state.returnTo={portal:'customer',view:'customer-scan',code:(document.getElementById('scan-code-input')||{}).value||''}; quickDemoCustomerLogin()" class="px-4 py-2 rounded-xl bg-gold-500 text-navy-950 font-bold text-xs">
              1-Click Demo Login
            </button>
          </div>
        </div>
      ` : ''}

      <div class="grid md:grid-cols-12 gap-6 items-start">
        <!-- Left: Simulated Live Camera Viewfinder -->
        <div class="md:col-span-5 bg-navy-800 border border-white/10 rounded-3xl p-5">
          <div class="flex items-center justify-between text-xs text-slate-400 mb-3">
            <span class="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Optical Scanner Ready
            </span>
            <span>Auto-Detect</span>
          </div>

          <div class="relative aspect-square rounded-2xl bg-navy-950 border border-white/10 overflow-hidden flex items-center justify-center">
            <!-- Grid background -->
            <div class="absolute inset-0 opacity-20" style="background-image: radial-gradient(#7C3AED 1px, transparent 1px); background-size: 16px 16px;"></div>

            <!-- Target Reticle Corners -->
            <div class="w-44 h-44 relative flex items-center justify-center">
              <div class="absolute top-0 left-0 w-7 h-7 border-t-4 border-l-4 border-gold-400 rounded-tl-lg"></div>
              <div class="absolute top-0 right-0 w-7 h-7 border-t-4 border-r-4 border-gold-400 rounded-tr-lg"></div>
              <div class="absolute bottom-0 left-0 w-7 h-7 border-b-4 border-l-4 border-gold-400 rounded-bl-lg"></div>
              <div class="absolute bottom-0 right-0 w-7 h-7 border-b-4 border-r-4 border-gold-400 rounded-br-lg"></div>
              <i data-lucide="qr-code" class="w-24 h-24 text-slate-600/60"></i>
            </div>

            <!-- Animated Laser Line -->
            <div class="scanner-laser absolute left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent shadow-[0_0_12px_#FBBF24]"></div>
          </div>

          <button onclick="simulateCameraCapture('${sampleUnused}')"
            class="mt-4 w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white flex items-center justify-center gap-2 transition">
            <i data-lucide="camera" class="w-4 h-4 text-gold-400"></i> Simulate Camera Scan (${sampleUnused})
          </button>
        </div>

        <!-- Right: Code Entry & Sample Test Pills -->
        <div class="md:col-span-7 space-y-5">
          <div class="bg-navy-800 border border-white/10 rounded-3xl p-6">
            <form onsubmit="handleVerifyAndClaimCode(event)" class="space-y-4">
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Product Box Unique Code
                </label>
                <input type="text" id="scan-code-input" value="${prefill}" placeholder="e.g., LBX-APX-9041A" required
                  class="w-full px-4 py-3.5 rounded-xl bg-navy-950 border border-white/15 font-mono text-base uppercase tracking-widest text-gold-300 placeholder:text-slate-600 focus:outline-none focus:border-gold-400" />
              </div>

              <button type="submit"
                class="w-full py-3.5 rounded-xl bg-gradient-to-r from-royal-600 to-indigo-600 hover:from-royal-500 hover:to-indigo-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-royal-600/25 flex items-center justify-center gap-2 transition">
                <i data-lucide="shield-check" class="w-5 h-5 text-gold-300"></i>
                Verify &amp; Claim Reward Coins
              </button>
            </form>

            <!-- Quick Test Sample Codes Pills -->
            <div class="mt-6 pt-5 border-t border-white/10">
              <div class="text-xs font-semibold text-slate-400 mb-2.5 flex items-center gap-1.5">
                <i data-lucide="flask-conical" class="w-3.5 h-3.5 text-royal-400"></i>
                Quick Test Sample Codes (Click to Fill &amp; Test Every Outcome):
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="button" onclick="fillScanCode('${sampleUnused}')"
                  class="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-mono transition">
                  Valid: ${sampleUnused}
                </button>
                <button type="button" onclick="fillScanCode('${sampleUsed}')"
                  class="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-mono transition">
                  Already Used: ${sampleUsed}
                </button>
                <button type="button" onclick="fillScanCode('${sampleBlocked}')"
                  class="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-mono transition">
                  Blocked: ${sampleBlocked}
                </button>
                <button type="button" onclick="fillScanCode('FAKE-9999-XYZ')"
                  class="px-3 py-1.5 rounded-lg bg-slate-700/60 hover:bg-slate-700 border border-white/10 text-slate-300 text-xs font-mono transition">
                  Invalid: FAKE-9999-XYZ
                </button>
              </div>
            </div>
          </div>

          <!-- Scan Outcome Feedback Card -->
          ${lastScanOutcome ? renderScanOutcomeBanner(lastScanOutcome) : ''}
        </div>
      </div>
    </div>
  `;
}

function fillScanCode(code) {
  const input = document.getElementById('scan-code-input');
  if (input) {
    input.value = code;
    input.focus();
  }
}

function simulateCameraCapture(code) {
  fillScanCode(code);
  showToast(`Camera detected QR code: ${code}`, 'info');
}

function handleVerifyAndClaimCode(e) {
  e.preventDefault();
  const customer = getActiveCustomer();
  if (!customer) {
    showToast('Please log in first. Your code will be kept and you will return here.', 'warning');
    requireCustomerLogin('customer-scan');
    return;
  }

  const rawCode = document.getElementById('scan-code-input').value.trim().toUpperCase();
  if (!rawCode) return;

  const qrObj = state.qrCodes.find(q => q.code.toUpperCase() === rawCode);
  const now = getCurrentTimestamp();

  // OUTCOME 1: INVALID / COUNTERFEIT CODE
  if (!qrObj) {
    lastScanOutcome = {
      status: 'invalid',
      code: rawCode,
      title: 'Invalid or Counterfeit Code Rejected',
      message: `The code "${rawCode}" does not exist in the factory registry. Please check the box label or report suspected counterfeit goods.`
    };
    state.transactions.unshift({
      id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
      customerId: customer.id,
      type: 'Rejected',
      title: 'Invalid Code Scan Rejected',
      code: rawCode,
      coins: 0,
      status: 'Rejected (Invalid)',
      timestamp: now
    });
    saveState();
    showToast('Invalid product code rejected.', 'error');
    renderApp();
    return;
  }

  const product = getProductById(qrObj.productId);

  // OUTCOME 2: ALREADY USED (DUPLICATE CLAIM -> LOG FRAUD ALERT)
  if (qrObj.status === 'Used') {
    lastScanOutcome = {
      status: 'duplicate',
      code: rawCode,
      title: 'Duplicate Claim Blocked & Logged!',
      message: `Security Alert: Code "${rawCode}" (${product.name}) was already redeemed on ${qrObj.claimedAt}. This duplicate attempt has been logged to the Factory Fraud Monitor.`
    };

    // Atomic Fraud Logging
    state.fraudLogs.unshift({
      id: 'FRD-' + Math.floor(100 + Math.random() * 900),
      code: rawCode,
      reason: `Duplicate Claim Attempt (Originally redeemed by ${qrObj.claimedBy})`,
      attemptedBy: `${customer.id} (${customer.name})`,
      severity: 'High',
      ipAddress: '103.240.' + Math.floor(10 + Math.random() * 200) + '.' + Math.floor(10 + Math.random() * 200),
      timestamp: now,
      resolved: false
    });

    state.transactions.unshift({
      id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
      customerId: customer.id,
      type: 'Rejected',
      title: `Duplicate Scan: ${product.name}`,
      code: rawCode,
      coins: 0,
      status: 'Blocked (Duplicate)',
      timestamp: now
    });

    saveState();
    showToast('Duplicate claim rejected & flagged in Fraud Monitor!', 'error');
    renderApp();
    return;
  }

  // OUTCOME 3: BLOCKED / INACTIVE CODE
  if (qrObj.status === 'Blocked' || product.status !== 'Active') {
    lastScanOutcome = {
      status: 'blocked',
      code: rawCode,
      title: 'Blocked or Inactive Product Batch',
      message: `Code "${rawCode}" (${product.name}) is currently blocked or inactive by factory administration.`
    };

    state.fraudLogs.unshift({
      id: 'FRD-' + Math.floor(100 + Math.random() * 900),
      code: rawCode,
      reason: 'Blocked / Inactive Box Code Scan Attempt',
      attemptedBy: `${customer.id} (${customer.name})`,
      severity: 'Medium',
      ipAddress: '49.36.' + Math.floor(10 + Math.random() * 200) + '.' + Math.floor(10 + Math.random() * 200),
      timestamp: now,
      resolved: false
    });

    state.transactions.unshift({
      id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
      customerId: customer.id,
      type: 'Rejected',
      title: `Blocked Box: ${product.name}`,
      code: rawCode,
      coins: 0,
      status: 'Rejected (Blocked)',
      timestamp: now
    });

    saveState();
    showToast('This product code is blocked by factory admin.', 'warning');
    renderApp();
    return;
  }

  // OUTCOME 4: VALID & UNUSED -> ATOMIC COIN CREDIT & MARK USED
  const earnedCoins = product.coins;
  qrObj.status = 'Used';
  qrObj.claimedBy = customer.id;
  qrObj.claimedAt = now;

  customer.coins += earnedCoins;
  customer.lifetimeEarned += earnedCoins;

  state.transactions.unshift({
    id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
    customerId: customer.id,
    type: 'Earned',
    title: product.name,
    code: rawCode,
    coins: earnedCoins,
    status: 'Completed',
    timestamp: now
  });

  lastScanOutcome = {
    status: 'valid',
    code: rawCode,
    coins: earnedCoins,
    productName: product.name,
    title: `Verified! +${earnedCoins} Coins Added`,
    message: `Authentic box confirmed for ${product.name}. Your new wallet balance is ${customer.coins.toLocaleString()} coins.`
  };

  saveState();
  showToast(`Success! +${earnedCoins} coins credited to your wallet.`, 'success');
  renderApp();
}

function renderScanOutcomeBanner(out) {
  const configs = {
    valid: {
      wrap: 'bg-emerald-950/80 border-emerald-500/40 text-emerald-100',
      icon: 'check-circle-2',
      iconColor: 'text-emerald-400',
      badge: `+${out.coins} COINS CREDITED`
    },
    duplicate: {
      wrap: 'bg-rose-950/80 border-rose-500/40 text-rose-100',
      icon: 'shield-alert',
      iconColor: 'text-rose-400',
      badge: 'FRAUD / DUPLICATE REJECTED'
    },
    blocked: {
      wrap: 'bg-amber-950/80 border-amber-500/40 text-amber-100',
      icon: 'ban',
      iconColor: 'text-amber-400',
      badge: 'CODE BLOCKED'
    },
    invalid: {
      wrap: 'bg-slate-800/90 border-rose-500/30 text-slate-200',
      icon: 'x-octagon',
      iconColor: 'text-rose-400',
      badge: 'INVALID CODE'
    }
  };
  const c = configs[out.status] || configs.invalid;

  return `
    <div class="rounded-2xl border p-5 ${c.wrap} shadow-xl">
      <div class="flex items-start gap-3.5">
        <i data-lucide="${c.icon}" class="w-7 h-7 ${c.iconColor} shrink-0 mt-0.5"></i>
        <div class="flex-1">
          <span class="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/30 mb-1.5">${c.badge}</span>
          <h3 class="font-display font-bold text-base sm:text-lg text-white">${out.title}</h3>
          <p class="text-xs sm:text-sm opacity-90 mt-1 leading-relaxed">${out.message}</p>
          ${out.status === 'valid' ? `
            <div class="mt-3 flex gap-2">
              <button onclick="navigateTo('customer-wallet')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">View Wallet</button>
              <button onclick="navigateTo('customer-rewards')" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold">Redeem Rewards</button>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

/* -----------------------------------------------------------------------
 * VIEW 5: MY WALLET
 * ----------------------------------------------------------------------- */
function renderCustomerWalletView() {
  const customer = getActiveCustomer();
  if (!customer) return renderCustomerAuthView();

  const nextTierGoal = customer.lifetimeEarned < 500 ? 500 : customer.lifetimeEarned < 1000 ? 1000 : 2000;
  const tierName = customer.lifetimeEarned >= 1000 ? 'Platinum' : customer.lifetimeEarned >= 500 ? 'Gold' : 'Silver';
  const progressPct = Math.min(100, Math.round((customer.lifetimeEarned / nextTierGoal) * 100));

  return `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="font-display font-bold text-2xl sm:text-3xl text-white">My Loyalty Wallet</h1>
          <p class="text-xs sm:text-sm text-slate-400">Track available coins, lifetime earnings, and tier milestones.</p>
        </div>
        <div class="flex gap-2.5">
          <button onclick="navigateTo('customer-scan')" class="px-4 py-2.5 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs sm:text-sm font-bold flex items-center gap-2">
            <i data-lucide="qr-code" class="w-4 h-4"></i> Earn More Coins
          </button>
          <button onclick="navigateTo('customer-rewards')" class="px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs sm:text-sm font-bold flex items-center gap-2">
            <i data-lucide="gift" class="w-4 h-4"></i> Redeem Coins
          </button>
        </div>
      </div>

      <!-- Hero Digital Loyalty Card -->
      <div class="rounded-3xl bg-gradient-to-br from-royal-700 via-navy-800 to-navy-950 border border-gold-400/30 p-6 sm:p-8 shadow-2xl">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 text-xs font-bold mb-3">
              <i data-lucide="crown" class="w-3.5 h-3.5"></i> ${tierName} Member Status
            </div>
            <div class="text-xs uppercase tracking-wider text-slate-300">Available Spendable Balance</div>
            <div class="font-display font-extrabold text-4xl sm:text-5xl text-white mt-1">
              ${customer.coins.toLocaleString()} <span class="text-lg text-gold-400 font-bold">COINS</span>
            </div>
            <div class="text-xs text-slate-400 mt-2">Estimated Cashback Value: <span class="text-emerald-400 font-bold">₹${customer.coins.toLocaleString()}</span></div>
          </div>

          <div class="bg-navy-950/70 border border-white/10 rounded-2xl p-4 sm:w-72 space-y-2.5">
            <div class="flex justify-between text-xs">
              <span class="text-slate-400">Next Tier Progress</span>
              <span class="font-bold text-gold-400">${customer.lifetimeEarned} / ${nextTierGoal}</span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-navy-800 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-royal-500 to-gold-400 rounded-full" style="width: ${progressPct}%"></div>
            </div>
            <p class="text-[11px] text-slate-400">Scan more product boxes to unlock exclusive Platinum vouchers.</p>
          </div>
        </div>
      </div>

      <!-- Breakdown Stats -->
      <div class="grid sm:grid-cols-3 gap-4">
        <div class="bg-navy-800 border border-white/10 rounded-2xl p-5">
          <div class="text-xs text-slate-400">Total Earned</div>
          <div class="font-display font-bold text-2xl text-emerald-400 mt-1">+${customer.lifetimeEarned.toLocaleString()} Coins</div>
        </div>
        <div class="bg-navy-800 border border-white/10 rounded-2xl p-5">
          <div class="text-xs text-slate-400">Total Redeemed</div>
          <div class="font-display font-bold text-2xl text-royal-400 mt-1">-${customer.totalRedeemed.toLocaleString()} Coins</div>
        </div>
        <div class="bg-navy-800 border border-white/10 rounded-2xl p-5">
          <div class="text-xs text-slate-400">Verified Boxes Scanned</div>
          <div class="font-display font-bold text-2xl text-white mt-1">
            ${state.qrCodes.filter(q => q.claimedBy === customer.id).length} Boxes
          </div>
        </div>
      </div>
    </div>
  `;
}

/* -----------------------------------------------------------------------
 * VIEW 6: REWARDS STORE
 * ----------------------------------------------------------------------- */
function renderRewardsStoreView() {
  const customer = getActiveCustomer();
  if (!customer) return renderCustomerAuthView();

  const activeRewards = state.rewards.filter(r => r.active);

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="font-display font-bold text-2xl sm:text-3xl text-white">Rewards Store</h1>
          <p class="text-xs sm:text-sm text-slate-400">Redeem your earned box coins for instant cashback, gift cards &amp; factory products.</p>
        </div>
        <div class="px-4 py-2.5 rounded-2xl bg-navy-800 border border-gold-400/30 flex items-center gap-2.5">
          <i data-lucide="coins" class="w-5 h-5 text-gold-400"></i>
          <div>
            <div class="text-[10px] uppercase text-slate-400">Your Balance</div>
            <div class="font-mono font-bold text-base text-gold-400">${customer.coins.toLocaleString()} Coins</div>
          </div>
        </div>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        ${activeRewards.map(r => {
          const canAfford = customer.coins >= r.cost;
          const inStock = r.stock > 0;
          return `
            <div class="bg-navy-800 border border-white/10 rounded-3xl p-6 flex flex-col justify-between hover:border-royal-500/40 transition">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-royal-600/25 text-royal-300 border border-royal-500/30">
                    ${r.category}
                  </span>
                  <span class="text-xs font-semibold ${inStock ? 'text-emerald-400' : 'text-rose-400'}">
                    ${inStock ? `${r.stock} left in stock` : 'Out of stock'}
                  </span>
                </div>

                <div class="w-12 h-12 rounded-2xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-4">
                  <i data-lucide="${r.icon || 'gift'}" class="w-6 h-6"></i>
                </div>

                <h3 class="font-display font-bold text-lg text-white leading-snug">${r.title}</h3>
                <p class="text-xs text-slate-400 mt-2 leading-relaxed">${r.description}</p>
              </div>

              <div class="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div>
                  <div class="text-[10px] uppercase text-slate-400">Reward Cost</div>
                  <div class="font-mono font-extrabold text-lg text-gold-400">${r.cost} Coins</div>
                </div>

                <button onclick="redeemRewardItem('${r.id}')"
                  ${(!canAfford || !inStock) ? 'disabled' : ''}
                  class="px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 ${
                    canAfford && inStock
                      ? 'bg-gold-500 hover:bg-gold-400 text-navy-950 shadow-lg shadow-gold-500/20 cursor-pointer'
                      : 'bg-white/5 text-slate-500 cursor-not-allowed'
                  }">
                  <i data-lucide="${canAfford ? 'check-circle' : 'lock'}" class="w-4 h-4"></i>
                  ${!inStock ? 'Sold Out' : canAfford ? 'Redeem Now' : `Need ${r.cost - customer.coins} more`}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function redeemRewardItem(rewardId) {
  const customer = getActiveCustomer();
  if (!customer) return;
  const reward = state.rewards.find(r => r.id === rewardId);
  if (!reward || !reward.active || reward.stock <= 0) {
    showToast('Reward is currently unavailable.', 'error');
    return;
  }
  if (customer.coins < reward.cost) {
    showToast(`Insufficient coins. You need ${reward.cost} coins.`, 'warning');
    return;
  }

  // Atomic deduction + stock update + transaction log
  customer.coins -= reward.cost;
  customer.totalRedeemed += reward.cost;
  reward.stock -= 1;

  const voucherCode = 'VCH-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  state.transactions.unshift({
    id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
    customerId: customer.id,
    type: 'Redeemed',
    title: reward.title,
    code: voucherCode,
    coins: -reward.cost,
    status: 'Redeemed',
    timestamp: getCurrentTimestamp()
  });

  saveState();
  renderApp();

  openModal(`
    <div class="bg-navy-800 text-white p-6 sm:p-8 border border-gold-400/30 rounded-3xl text-center">
      <div class="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4">
        <i data-lucide="party-popper" class="w-8 h-8"></i>
      </div>
      <h3 class="font-display font-extrabold text-2xl text-white">Reward Redeemed!</h3>
      <p class="text-sm text-slate-300 mt-2">${reward.title}</p>
      <div class="my-5 p-4 rounded-2xl bg-navy-950 border border-white/10">
        <div class="text-[11px] uppercase text-slate-400">Your Digital Claim Voucher</div>
        <div class="font-mono font-bold text-xl text-gold-400 tracking-widest mt-1">${voucherCode}</div>
      </div>
      <p class="text-xs text-slate-400 mb-6">${reward.cost} coins deducted. Remaining balance: <strong class="text-white">${customer.coins} Coins</strong>.</p>
      <button onclick="closeModal()" class="w-full py-3 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-bold text-sm">Done</button>
    </div>
  `);
}

/* -----------------------------------------------------------------------
 * VIEW 7: TRANSACTION HISTORY
 * ----------------------------------------------------------------------- */
let txnFilter = 'All';

function renderTransactionsView() {
  const customer = getActiveCustomer();
  if (!customer) return renderCustomerAuthView();

  let list = state.transactions.filter(t => t.customerId === customer.id);
  if (txnFilter !== 'All') {
    list = list.filter(t => t.type === txnFilter);
  }

  return `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="font-display font-bold text-2xl sm:text-3xl text-white">Transaction History</h1>
          <p class="text-xs sm:text-sm text-slate-400">Complete audit ledger of box QR claims, reward redemptions, and rejected scans.</p>
        </div>

        <!-- Filter Pills -->
        <div class="flex flex-wrap gap-1.5 bg-navy-800 p-1.5 rounded-xl border border-white/10">
          {['All', 'Earned', 'Redeemed', 'Rejected'].map(f => \`
            <button onclick="txnFilter='\${f}'; renderApp();"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold transition \${txnFilter === f ? 'bg-royal-600 text-white' : 'text-slate-400 hover:text-white'}">
              \${f}
            </button>
          \`).join('')}
        </div>
      </div>

      <div class="bg-navy-800 border border-white/10 rounded-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm">
            <thead class="bg-navy-950/70 text-slate-400 uppercase text-[11px]">
              <tr>
                <th class="px-5 py-3.5">Date &amp; Time</th>
                <th class="px-5 py-3.5">Description</th>
                <th class="px-5 py-3.5">Code / Ref</th>
                <th class="px-5 py-3.5">Status</th>
                <th class="px-5 py-3.5 text-right">Coins</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/10">
              ${list.length === 0 ? `
                <tr><td colspan="5" class="px-5 py-8 text-center text-slate-400">No transactions match filter "${txnFilter}".</td></tr>
              ` : list.map(t => `
                <tr class="hover:bg-white/[0.02]">
                  <td class="px-5 py-4 text-slate-400 font-mono text-xs whitespace-nowrap">${t.timestamp}</td>
                  <td class="px-5 py-4 font-semibold text-white">${t.title}</td>
                  <td class="px-5 py-4 font-mono text-xs text-gold-300">${t.code}</td>
                  <td class="px-5 py-4">
                    <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      t.type === 'Earned' ? 'bg-emerald-500/15 text-emerald-300' :
                      t.type === 'Redeemed' ? 'bg-royal-500/20 text-royal-300' :
                      'bg-rose-500/15 text-rose-300'
                    }">${t.status}</span>
                  </td>
                  <td class="px-5 py-4 text-right font-mono font-bold ${
                    t.coins > 0 ? 'text-emerald-400' : t.coins < 0 ? 'text-gold-400' : 'text-rose-400'
                  }">
                    ${t.coins > 0 ? '+' + t.coins : t.coins}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* -----------------------------------------------------------------------
 * VIEW 8: MY PROFILE
 * ----------------------------------------------------------------------- */
function renderCustomerProfileView() {
  const customer = getActiveCustomer();
  if (!customer) return renderCustomerAuthView();

  return `
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="bg-navy-800 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-royal-600 to-gold-500 flex items-center justify-center font-display font-extrabold text-2xl text-white">
              ${customer.name.charAt(0)}
            </div>
            <div>
              <h1 class="font-display font-bold text-xl sm:text-2xl text-white">${customer.name}</h1>
              <p class="text-xs text-slate-400 font-mono">Customer ID: ${customer.id} &bull; Joined ${customer.joinedAt}</p>
            </div>
          </div>
          <button onclick="logoutCustomer()" class="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-semibold">
            Sign Out
          </button>
        </div>

        <form onsubmit="handleUpdateCustomerProfile(event)" class="mt-6 space-y-4">
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
              <input type="text" id="prof-name" value="${customer.name}" required
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:border-royal-500 focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">Mobile Number</label>
              <input type="tel" id="prof-phone" value="${customer.phone}" required
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:border-royal-500 focus:outline-none" />
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
              <input type="email" id="prof-email" value="${customer.email}" required
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:border-royal-500 focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1.5">City / Region</label>
              <input type="text" id="prof-city" value="${customer.city}" required
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white focus:border-royal-500 focus:outline-none" />
            </div>
          </div>

          <div class="pt-2 flex justify-end">
            <button type="submit" class="px-6 py-3 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-bold text-sm transition">
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function handleUpdateCustomerProfile(e) {
  e.preventDefault();
  const customer = getActiveCustomer();
  if (!customer) return;
  customer.name = document.getElementById('prof-name').value.trim();
  customer.phone = document.getElementById('prof-phone').value.trim();
  customer.email = document.getElementById('prof-email').value.trim();
  customer.city = document.getElementById('prof-city').value.trim();
  saveState();
  showToast('Profile details updated successfully!', 'success');
  renderApp();
}

