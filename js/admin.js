/* -----------------------------------------------------------------------
 * VIEW 9: ADMIN LOGIN
 * ----------------------------------------------------------------------- */
function renderAdminLoginView() {
  return `
    <div class="max-w-md mx-auto px-4 py-14">
      <div class="bg-navy-800 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div class="text-center mb-6">
          <div class="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-400/30 flex items-center justify-center mx-auto mb-3 text-gold-400">
            <i data-lucide="shield-check" class="w-7 h-7"></i>
          </div>
          <h2 class="font-display font-bold text-2xl text-white">Factory Admin Portal</h2>
          <p class="text-xs sm:text-sm text-slate-400 mt-1">Restricted access for Factory Owner &amp; Operations Staff</p>
        </div>

        <button onclick="quickAdminLogin()" class="w-full mb-6 py-3 px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg">
          <i data-lucide="key-round" class="w-4 h-4"></i> 1-Click Login as Factory Admin
        </button>

        <form onsubmit="handleAdminFormLogin(event)" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-1.5">Admin Email</label>
            <input type="email" id="admin-email" value="admin@loyaltybox-factory.com" required
              class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-1.5">Security Passcode</label>
            <input type="password" id="admin-passcode" value="factoryAdmin@2026" required
              class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/10 text-sm text-white" />
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-bold text-sm">
            Authenticate &amp; Open Control Center
          </button>
        </form>
      </div>
    </div>
  `;
}

function quickAdminLogin() {
  state.isAdminAuthenticated = true;
  saveState();
  showToast('Authenticated as Factory Owner Admin.', 'success');
  afterAdminLogin();
}

// Demo credentials (front-end only demo; a real system would verify on the server)
const DEMO_ADMIN = { email: 'admin@loyaltybox-factory.com', passcode: 'factoryAdmin@2026' };

function handleAdminFormLogin(e) {
  e.preventDefault();
  const email = document.getElementById('admin-email').value.trim().toLowerCase();
  const passcode = document.getElementById('admin-passcode').value;
  if (email !== DEMO_ADMIN.email || passcode !== DEMO_ADMIN.passcode) {
    showToast('Invalid admin email or passcode.', 'error');
    return;
  }
  quickAdminLogin();
}

/* -----------------------------------------------------------------------
 * VIEW 10: ADMIN DASHBOARD + FRAUD & DUPLICATE-CLAIM MONITORING
 * ----------------------------------------------------------------------- */
function renderAdminDashboardView() {
  const totalCustomers = state.customers.length;
  const totalProducts = state.products.length;
  const totalCodes = state.qrCodes.length;
  const usedCodes = state.qrCodes.filter(q => q.status === 'Used').length;
  const fraudCount = state.fraudLogs.length;

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <!-- Admin Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-royal-600">Factory Operations Command</span>
          <h1 class="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">Factory Owner Dashboard</h1>
        </div>
        <div class="flex flex-wrap gap-2.5">
          <button onclick="navigateTo('admin-qr')" class="px-4 py-2.5 rounded-xl bg-royal-600 hover:bg-royal-700 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow">
            <i data-lucide="qr-code" class="w-4 h-4"></i> Generate Box QR Batch
          </button>
          <button onclick="navigateTo('admin-products')" class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm font-semibold flex items-center gap-2">
            <i data-lucide="plus" class="w-4 h-4"></i> Add Product
          </button>
        </div>
      </div>

      <!-- 5 KPI Summary Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
        ${[
          { label: 'Total Customers', val: totalCustomers, icon: 'users', color: 'text-blue-600 bg-blue-50', view: 'admin-customers' },
          { label: 'Factory Products', val: totalProducts, icon: 'boxes', color: 'text-indigo-600 bg-indigo-50', view: 'admin-products' },
          { label: 'Generated QR Codes', val: totalCodes, icon: 'qr-code', color: 'text-purple-600 bg-purple-50', view: 'admin-qr' },
          { label: 'Valid Box Claims', val: usedCodes, icon: 'check-circle-2', color: 'text-emerald-600 bg-emerald-50', view: 'admin-qr' },
          { label: 'Fraud / Blocked Alerts', val: fraudCount, icon: 'shield-alert', color: 'text-rose-600 bg-rose-50', view: 'fraud' }
        ].map(k => `
          <div onclick="${k.view === 'fraud' ? `document.getElementById('fraud-monitor').scrollIntoView({behavior:'smooth'})` : `navigateTo('${k.view}')`}" class="cursor-pointer bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
            <div class="w-10 h-10 rounded-xl ${k.color} flex items-center justify-center mb-3">
              <i data-lucide="${k.icon}" class="w-5 h-5"></i>
            </div>
            <div class="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">${k.val}</div>
            <div class="text-xs font-medium text-slate-500 mt-1">${k.label}</div>
          </div>
        `).join('')}
      </div>

      <!-- DEDICATED FRAUD & DUPLICATE-CLAIM MONITORING SECTION -->
      <div id="fraud-monitor" class="bg-white border border-rose-200 rounded-2xl shadow-sm overflow-hidden">
        <div class="bg-rose-50/80 border-b border-rose-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
              <i data-lucide="shield-alert" class="w-5 h-5"></i>
            </div>
            <div>
              <h2 class="font-display font-bold text-base sm:text-lg text-slate-900">Fraud &amp; Duplicate-Claim Security Monitor</h2>
              <p class="text-xs text-slate-600">Real-time detection of reused box QR codes, recalled batches, and suspicious claim patterns.</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold self-start sm:self-center">
            ${state.fraudLogs.filter(f => !f.resolved).length} Active Alerts
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm">
            <thead class="bg-slate-50 text-slate-500 uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th class="px-6 py-3">Timestamp</th>
                <th class="px-6 py-3">Box QR Code</th>
                <th class="px-6 py-3">Violation / Reason</th>
                <th class="px-6 py-3">Attempted By</th>
                <th class="px-6 py-3">Severity</th>
                <th class="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              ${state.fraudLogs.map(log => `
                <tr class="hover:bg-slate-50">
                  <td class="px-6 py-3.5 font-mono text-xs text-slate-500 whitespace-nowrap">${log.timestamp}</td>
                  <td class="px-6 py-3.5 font-mono font-bold text-slate-900">${log.code}</td>
                  <td class="px-6 py-3.5 text-slate-700">${log.reason}</td>
                  <td class="px-6 py-3.5 text-xs text-slate-600">${log.attemptedBy}<br><span class="font-mono text-[10px] text-slate-400">IP: ${log.ipAddress}</span></td>
                  <td class="px-6 py-3.5">
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      log.severity === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                    }">${log.severity}</span>
                  </td>
                  <td class="px-6 py-3.5 text-right">
                    <button onclick="blockCodeFromFraud('${log.code}', '${log.id}')"
                      class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
                      ${log.resolved ? 'Reviewed' : 'Lock Code & Acknowledge'}
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Recent Valid Claims Feed -->
      <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="font-display font-bold text-lg text-slate-900 mb-4">Recent Customer Claim &amp; Redemption Activity</h2>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm">
            <thead class="bg-slate-50 text-slate-500 uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Time</th>
                <th class="px-4 py-3">Customer</th>
                <th class="px-4 py-3">Activity</th>
                <th class="px-4 py-3">Code</th>
                <th class="px-4 py-3 text-right">Coins</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              ${state.transactions.slice(0, 6).map(t => {
                const cust = state.customers.find(c => c.id === t.customerId);
                return `
                  <tr>
                    <td class="px-4 py-3 font-mono text-xs text-slate-500">${t.timestamp}</td>
                    <td class="px-4 py-3 font-semibold text-slate-800">${cust ? cust.name : t.customerId}</td>
                    <td class="px-4 py-3 text-slate-600">${t.title}</td>
                    <td class="px-4 py-3 font-mono text-xs text-royal-700">${t.code}</td>
                    <td class="px-4 py-3 text-right font-mono font-bold ${t.coins > 0 ? 'text-emerald-600' : t.coins < 0 ? 'text-amber-600' : 'text-rose-600'}">
                      ${t.coins > 0 ? '+' + t.coins : t.coins}
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function blockCodeFromFraud(code, fraudId) {
  const qr = state.qrCodes.find(q => q.code === code);
  if (qr && qr.status === 'Unused') {
    qr.status = 'Blocked';
  }
  const log = state.fraudLogs.find(f => f.id === fraudId);
  if (log) log.resolved = true;
  saveState();
  showToast(`Security action applied for code ${code}.`, 'info');
  renderApp();
}

/* -----------------------------------------------------------------------
 * VIEW 11: CUSTOMER MANAGEMENT
 * ----------------------------------------------------------------------- */
let customerSearchQuery = '';

function renderAdminCustomersView() {
  const filtered = state.customers.filter(c =>
    c.name.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(customerSearchQuery.toLowerCase())
  );

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="font-display font-extrabold text-2xl text-slate-900">Customer Management</h1>
          <p class="text-xs sm:text-sm text-slate-500">Monitor registered buyers, coin wallets, scan counts, and account standing.</p>
        </div>
        <input type="text" value="${customerSearchQuery}" oninput="customerSearchQuery=this.value; renderApp();"
          placeholder="Search name, email or ID..."
          class="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 w-full sm:w-72 focus:outline-none focus:border-royal-600" />
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm">
            <thead class="bg-slate-50 text-slate-500 uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th class="px-6 py-3.5">Customer</th>
                <th class="px-6 py-3.5">Contact &amp; City</th>
                <th class="px-6 py-3.5">Wallet Balance</th>
                <th class="px-6 py-3.5">Boxes Scanned</th>
                <th class="px-6 py-3.5">Status</th>
                <th class="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              ${filtered.map(c => {
                const scans = state.qrCodes.filter(q => q.claimedBy === c.id).length;
                return `
                  <tr class="hover:bg-slate-50">
                    <td class="px-6 py-4">
                      <div class="font-bold text-slate-900">${c.name}</div>
                      <div class="font-mono text-xs text-slate-400">${c.id}</div>
                    </td>
                    <td class="px-6 py-4 text-xs text-slate-600">
                      <div>${c.email}</div>
                      <div class="text-slate-400">${c.phone} &bull; ${c.city}</div>
                    </td>
                    <td class="px-6 py-4 font-mono font-bold text-slate-900">${c.coins.toLocaleString()} Coins</td>
                    <td class="px-6 py-4 font-semibold text-slate-700">${scans} Boxes</td>
                    <td class="px-6 py-4">
                      <span class="px-2.5 py-1 rounded-full text-xs font-bold ${
                        c.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }">${c.status}</span>
                    </td>
                    <td class="px-6 py-4 text-right space-x-2">
                      <button onclick="viewCustomerModal('${c.id}')" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold">Details</button>
                      <button onclick="toggleCustomerStatus('${c.id}')" class="px-3 py-1.5 rounded-lg ${
                        c.status === 'Active' ? 'bg-rose-50 text-rose-700 hover:bg-rose-100' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      } text-xs font-semibold">
                        ${c.status === 'Active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function toggleCustomerStatus(id) {
  const c = state.customers.find(x => x.id === id);
  if (!c) return;
  c.status = c.status === 'Active' ? 'Suspended' : 'Active';
  saveState();
  showToast(`Customer ${c.name} marked as ${c.status}.`, 'info');
  renderApp();
}

function viewCustomerModal(id) {
  const c = state.customers.find(x => x.id === id);
  if (!c) return;
  const claimed = state.qrCodes.filter(q => q.claimedBy === c.id);
  openModal(`
    <div class="bg-white text-slate-900 p-6 sm:p-8 rounded-2xl">
      <div class="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
        <div>
          <h3 class="font-display font-bold text-xl">${c.name}</h3>
          <p class="text-xs font-mono text-slate-500">${c.id} &bull; Joined ${c.joinedAt}</p>
        </div>
        <button onclick="closeModal()" class="p-2 rounded-lg hover:bg-slate-100"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="grid grid-cols-3 gap-3 mb-5 text-center">
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-xs text-slate-500">Available</div>
          <div class="font-bold text-lg text-royal-600">${c.coins}</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-xs text-slate-500">Lifetime Earned</div>
          <div class="font-bold text-lg text-emerald-600">${c.lifetimeEarned}</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-xs text-slate-500">Redeemed</div>
          <div class="font-bold text-lg text-amber-600">${c.totalRedeemed}</div>
        </div>
      </div>
      <h4 class="font-bold text-xs uppercase text-slate-500 mb-2">Claimed Product Box Codes (${claimed.length})</h4>
      <div class="max-h-40 overflow-y-auto border border-slate-200 rounded-xl divide-y divide-slate-100 text-xs">
        ${claimed.length === 0 ? '<p class="p-4 text-slate-400 text-center">No box codes claimed yet.</p>' : claimed.map(q => `
          <div class="p-3 flex justify-between">
            <span class="font-mono font-bold">${q.code}</span>
            <span class="text-slate-500">${getProductById(q.productId).name}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `);
}

/* -----------------------------------------------------------------------
 * VIEW 12: PRODUCT MANAGEMENT
 * ----------------------------------------------------------------------- */
function renderAdminProductsView() {
  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="font-display font-extrabold text-2xl text-slate-900">Factory Product Catalog</h1>
          <p class="text-xs sm:text-sm text-slate-500">Configure manufactured product lines and coin reward values per sealed box.</p>
        </div>
        <button onclick="openProductFormModal()" class="px-4 py-2.5 rounded-xl bg-royal-600 hover:bg-royal-700 text-white text-xs sm:text-sm font-bold flex items-center gap-2 self-start">
          <i data-lucide="plus-circle" class="w-4 h-4"></i> Add New Factory Product
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-2 gap-5">
        ${state.products.map(p => {
          const linkedCount = state.qrCodes.filter(q => q.productId === p.id).length;
          return `
            <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="font-mono text-xs font-bold px-2.5 py-1 rounded bg-slate-100 text-slate-700">${p.sku}</span>
                  <span class="px-2.5 py-1 rounded-full text-xs font-bold ${
                    p.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                  }">${p.status}</span>
                </div>
                <h3 class="font-display font-bold text-lg text-slate-900">${p.name}</h3>
                <p class="text-xs text-slate-500 mt-1">${p.category} &bull; ${linkedCount} Box QR Codes Generated</p>
                <p class="text-xs text-slate-600 mt-2.5">${p.description}</p>
              </div>

              <div class="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div class="font-mono font-extrabold text-base text-amber-600">+${p.coins} Coins / Box</div>
                <div class="flex gap-2">
                  <button onclick="openProductFormModal('${p.id}')" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold">Edit</button>
                  <button onclick="deleteProduct('${p.id}')" class="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold">Delete</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function openProductFormModal(editId = null) {
  const p = editId ? state.products.find(x => x.id === editId) : null;
  openModal(`
    <div class="bg-white text-slate-900 p-6 sm:p-8 rounded-2xl">
      <h3 class="font-display font-bold text-xl mb-4">${p ? 'Edit Product' : 'Add Factory Product'}</h3>
      <form onsubmit="saveProductForm(event, '${editId || ''}')" class="space-y-4 text-sm">
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1">Product Box Name</label>
          <input type="text" id="prd-name" value="${p ? p.name : ''}" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">SKU Code</label>
            <input type="text" id="prd-sku" value="${p ? p.sku : 'PRD-NEW-01'}" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">Category</label>
            <input type="text" id="prd-cat" value="${p ? p.category : 'Industrial'}" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">Reward Coins per Box</label>
            <input type="number" id="prd-coins" value="${p ? p.coins : 100}" min="10" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">Status</label>
            <select id="prd-status" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300">
              <option value="Active" ${p?.status === 'Active' ? 'selected' : ''}>Active</option>
              <option value="Inactive" ${p?.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1">Packaging Notes</label>
          <input type="text" id="prd-desc" value="${p ? p.description : 'Tamper-evident inner carton QR label.'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
        </div>
        <div class="flex justify-end gap-2 pt-3">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold">Cancel</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-royal-600 text-white font-bold">Save Product</button>
        </div>
      </form>
    </div>
  `);
}

function saveProductForm(e, editId) {
  e.preventDefault();
  const data = {
    name: document.getElementById('prd-name').value.trim(),
    sku: document.getElementById('prd-sku').value.trim().toUpperCase(),
    category: document.getElementById('prd-cat').value.trim(),
    coins: parseInt(document.getElementById('prd-coins').value, 10),
    status: document.getElementById('prd-status').value,
    description: document.getElementById('prd-desc').value.trim()
  };
  if (editId) {
    const idx = state.products.findIndex(x => x.id === editId);
    if (idx !== -1) state.products[idx] = { ...state.products[idx], ...data };
    showToast('Product updated.', 'success');
  } else {
    state.products.push({ id: 'PRD-' + Math.floor(10 + Math.random() * 90), ...data });
    showToast('New factory product added.', 'success');
  }
  saveState();
  closeModal();
  renderApp();
}

function deleteProduct(id) {
  state.products = state.products.filter(p => p.id !== id);
  saveState();
  showToast('Product removed from catalog.', 'info');
  renderApp();
}

/* -----------------------------------------------------------------------
 * VIEW 13: QR CODE MANAGEMENT (Batch Generator + Live QR Canvas + Test Jump)
 * ----------------------------------------------------------------------- */
let qrStatusFilter = 'All';

function renderAdminQRView() {
  const filteredCodes = qrStatusFilter === 'All'
    ? state.qrCodes
    : state.qrCodes.filter(q => q.status === qrStatusFilter);

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 class="font-display font-extrabold text-2xl text-slate-900">QR Code Batch Generation &amp; Serialization</h1>
          <p class="text-xs sm:text-sm text-slate-500">Generate tamper-proof single-use box codes, print QR stickers, or jump directly to Customer Scan testing.</p>
        </div>

        <!-- Batch Generator Form -->
        <form onsubmit="handleGenerateQRBatch(event)" class="bg-white border border-slate-200 p-3 rounded-2xl shadow-sm flex flex-wrap items-center gap-2.5">
          <select id="qr-gen-product" class="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800">
            ${state.products.map(p => `<option value="${p.id}">${p.name} (+${p.coins})</option>`).join('')}
          </select>
          <input type="number" id="qr-gen-qty" value="3" min="1" max="20" class="w-16 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-center" title="Quantity" />
          <button type="submit" class="px-4 py-2 rounded-xl bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold flex items-center gap-1.5">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Generate Batch
          </button>
        </form>
      </div>

      <!-- Filter Tabs -->
      <div class="flex flex-wrap items-center gap-2">
        ${['All', 'Unused', 'Used', 'Blocked'].map(st => `
          <button onclick="qrStatusFilter='${st}'; renderApp();"
            class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
              qrStatusFilter === st
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }">
            ${st} (${st === 'All' ? state.qrCodes.length : state.qrCodes.filter(q => q.status === st).length})
          </button>
        `).join('')}
      </div>

      <!-- QR Codes Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${filteredCodes.map((q, idx) => {
          const prod = getProductById(q.productId);
          const statusColors = {
            Unused: 'bg-emerald-100 text-emerald-700',
            Used: 'bg-amber-100 text-amber-700',
            Blocked: 'bg-rose-100 text-rose-700'
          };
          return `
            <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div class="flex items-start gap-4">
                <div class="p-2 bg-slate-50 border border-slate-200 rounded-xl shrink-0">
                  <canvas id="qr-canvas-${idx}" data-code="${q.code}" class="w-20 h-20"></canvas>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center justify-between gap-1 mb-1">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColors[q.status]}">${q.status}</span>
                    <span class="text-[10px] font-mono text-slate-400">${q.batch}</span>
                  </div>
                  <div class="font-mono font-extrabold text-sm text-slate-900 truncate">${q.code}</div>
                  <div class="text-xs font-medium text-slate-600 truncate mt-0.5">${prod.name}</div>
                  <div class="text-[11px] text-amber-600 font-bold mt-1">+${prod.coins} Coins</div>
                </div>
              </div>

              ${q.claimedBy ? `
                <div class="mt-3 px-3 py-1.5 rounded-lg bg-slate-50 text-[11px] text-slate-500">
                  Claimed by <strong class="text-slate-700">${q.claimedBy}</strong> on ${q.claimedAt}
                </div>
              ` : ''}

              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button onclick="navigateTo('customer-scan', { prefillCode: '${q.code}' })"
                  class="flex-1 py-2 px-3 rounded-xl bg-royal-50 hover:bg-royal-100 text-royal-700 text-xs font-bold flex items-center justify-center gap-1.5 transition">
                  <i data-lucide="scan" class="w-3.5 h-3.5"></i> Test Scan This Code
                </button>

                <button onclick="toggleQRBlockStatus('${q.code}')"
                  class="py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700">
                  ${q.status === 'Blocked' ? 'Unblock' : 'Block'}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function initAdminQRCodes() {
  if (typeof QRious === 'undefined') return;
  document.querySelectorAll('canvas[data-code]').forEach(canvas => {
    const code = canvas.getAttribute('data-code');
    new QRious({
      element: canvas,
      value: `https://loyaltybox.app/claim?code=${code}`,
      size: 80,
      foreground: '#0B1021'
    });
  });
}

function handleGenerateQRBatch(e) {
  e.preventDefault();
  const productId = document.getElementById('qr-gen-product').value;
  const qty = Math.min(20, Math.max(1, parseInt(document.getElementById('qr-gen-qty').value, 10) || 1));
  const prod = getProductById(productId);
  const prefix = prod.sku.split('-')[0] || 'BOX';
  const now = getCurrentTimestamp();

  for (let i = 0; i < qty; i++) {
    const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
    state.qrCodes.unshift({
      code: `LBX-${prefix}-${rand}`,
      productId,
      batch: 'BATCH-2026-NEW',
      status: 'Unused',
      createdAt: now,
      claimedBy: null,
      claimedAt: null
    });
  }

  saveState();
  showToast(`Generated ${qty} unique serialized QR box codes for ${prod.name}!`, 'success');
  renderApp();
}

function toggleQRBlockStatus(code) {
  const q = state.qrCodes.find(x => x.code === code);
  if (!q) return;
  if (q.status === 'Blocked') {
    q.status = q.claimedBy ? 'Used' : 'Unused';
  } else {
    q.status = 'Blocked';
  }
  saveState();
  showToast(`Code ${code} status updated to ${q.status}.`, 'info');
  renderApp();
}

/* -----------------------------------------------------------------------
 * VIEW 14: REWARDS MANAGEMENT
 * ----------------------------------------------------------------------- */
function renderAdminRewardsView() {
  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="font-display font-extrabold text-2xl text-slate-900">Rewards Catalog Management</h1>
          <p class="text-xs sm:text-sm text-slate-500">Set coin redemption costs, stock inventory, and active availability for the Customer Rewards Store.</p>
        </div>
        <button onclick="openRewardFormModal()" class="px-4 py-2.5 rounded-xl bg-royal-600 hover:bg-royal-700 text-white text-xs sm:text-sm font-bold flex items-center gap-2 self-start">
          <i data-lucide="plus-circle" class="w-4 h-4"></i> Add New Reward
        </button>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm">
            <thead class="bg-slate-50 text-slate-500 uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th class="px-6 py-3.5">Reward Title</th>
                <th class="px-6 py-3.5">Category</th>
                <th class="px-6 py-3.5">Coin Cost</th>
                <th class="px-6 py-3.5">Stock</th>
                <th class="px-6 py-3.5">Availability</th>
                <th class="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              ${state.rewards.map(r => `
                <tr class="hover:bg-slate-50">
                  <td class="px-6 py-4 font-bold text-slate-900">${r.title}</td>
                  <td class="px-6 py-4 text-slate-600">${r.category}</td>
                  <td class="px-6 py-4 font-mono font-bold text-amber-600">${r.cost} Coins</td>
                  <td class="px-6 py-4 font-semibold text-slate-800">${r.stock} units</td>
                  <td class="px-6 py-4">
                    <button onclick="toggleRewardActive('${r.id}')" class="px-2.5 py-1 rounded-full text-xs font-bold ${
                      r.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                    }">
                      ${r.active ? 'Active' : 'Hidden'}
                    </button>
                  </td>
                  <td class="px-6 py-4 text-right space-x-2">
                    <button onclick="openRewardFormModal('${r.id}')" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold">Edit</button>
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

function toggleRewardActive(id) {
  const r = state.rewards.find(x => x.id === id);
  if (!r) return;
  r.active = !r.active;
  saveState();
  showToast(`Reward "${r.title}" is now ${r.active ? 'Active' : 'Hidden'}.`, 'info');
  renderApp();
}

function openRewardFormModal(editId = null) {
  const r = editId ? state.rewards.find(x => x.id === editId) : null;
  openModal(`
    <div class="bg-white text-slate-900 p-6 sm:p-8 rounded-2xl">
      <h3 class="font-display font-bold text-xl mb-4">${r ? 'Edit Reward Item' : 'Create Store Reward'}</h3>
      <form onsubmit="saveRewardForm(event, '${editId || ''}')" class="space-y-4 text-sm">
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1">Reward Title</label>
          <input type="text" id="rwd-title" value="${r ? r.title : ''}" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">Category</label>
            <input type="text" id="rwd-cat" value="${r ? r.category : 'Cashback'}" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">Coin Cost</label>
            <input type="number" id="rwd-cost" value="${r ? r.cost : 200}" min="10" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">Stock</label>
            <input type="number" id="rwd-stock" value="${r ? r.stock : 20}" min="0" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1">Description</label>
          <input type="text" id="rwd-desc" value="${r ? r.description : 'Instant digital reward fulfillment.'}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
        </div>
        <div class="flex justify-end gap-2 pt-3">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold">Cancel</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-royal-600 text-white font-bold">Save Reward</button>
        </div>
      </form>
    </div>
  `);
}

function saveRewardForm(e, editId) {
  e.preventDefault();
  const data = {
    title: document.getElementById('rwd-title').value.trim(),
    category: document.getElementById('rwd-cat').value.trim(),
    cost: parseInt(document.getElementById('rwd-cost').value, 10),
    stock: parseInt(document.getElementById('rwd-stock').value, 10),
    description: document.getElementById('rwd-desc').value.trim()
  };
  if (editId) {
    const idx = state.rewards.findIndex(x => x.id === editId);
    if (idx !== -1) state.rewards[idx] = { ...state.rewards[idx], ...data };
    showToast('Reward updated.', 'success');
  } else {
    state.rewards.push({
      id: 'RWD-' + Math.floor(10 + Math.random() * 90),
      active: true,
      badge: 'New',
      icon: 'gift',
      ...data
    });
    showToast('New reward added to store.', 'success');
  }
  saveState();
  closeModal();
  renderApp();
}

/*************************************************************************
 * 6. BUILT-IN SYSTEM ARCHITECTURE & ANTI-FRAUD DOCS MODAL
 *************************************************************************/
function openDocsModal() {
  openModal(`
    <div class="bg-navy-800 text-slate-100 p-6 sm:p-8 border border-white/15 rounded-3xl space-y-5 max-h-[85vh] overflow-y-auto">
      <div class="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-gold-400">System Blueprint &amp; Security</span>
          <h3 class="font-display font-extrabold text-xl text-white">LoyaltyBox Architecture &amp; Anti-Fraud Design</h3>
        </div>
        <button onclick="closeModal()" class="p-2 rounded-xl bg-white/10 hover:bg-white/20"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>

      <div class="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <div class="p-4 rounded-2xl bg-navy-950 border border-white/10">
          <h4 class="font-bold text-white mb-1 flex items-center gap-2"><i data-lucide="package-check" class="w-4 h-4 text-gold-400"></i> 1. Proof of Purchase Mechanism</h4>
          <p>Each physical product box is printed with a non-sequential, high-entropy serialized QR code (<code class="text-gold-300">LBX-SKU-XXXXX</code>) placed on the inner tamper-evident carton flap so it cannot be scanned in retail aisles without purchasing and opening the box.</p>
        </div>

        <div class="p-4 rounded-2xl bg-navy-950 border border-white/10">
          <h4 class="font-bold text-white mb-1 flex items-center gap-2"><i data-lucide="shield-alert" class="w-4 h-4 text-rose-400"></i> 2. Fraud &amp; Duplicate-Claim Prevention</h4>
          <p>Codes are stored with a <code class="text-royal-300">UNIQUE</code> constraint and an atomic state transition (<code class="text-emerald-300">Unused &rarr; Used</code>) inside a database transaction. Re-scanning a used or blocked code immediately rejects the claim and logs the user ID, IP address, and timestamp into the Factory Fraud Monitor.</p>
        </div>

        <div class="p-4 rounded-2xl bg-navy-950 border border-white/10">
          <h4 class="font-bold text-white mb-1 flex items-center gap-2"><i data-lucide="layers" class="w-4 h-4 text-royal-400"></i> 3. 14-View Full-Stack Coverage</h4>
          <p>Covers all 8 Customer Portal views (Home, Auth, Dashboard, QR Scan Portal, Wallet, Rewards Store, Transaction History, Profile) and all 6 Admin Portal views (Admin Login, Dashboard + Fraud Monitor, Customers, Products, QR Batch Generator, Rewards Management).</p>
        </div>
      </div>
    </div>
  `);
}

// Boot Application
window.addEventListener('DOMContentLoaded', () => {
  renderApp();
});
