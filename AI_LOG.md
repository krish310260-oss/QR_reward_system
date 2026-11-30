AI Development & Debugging Log

This document logs the structured AI prompts used to architect and build LoyaltyBox (Factory Edition), along with the specific AI-generated bugs/oversights discovered during testing and how they were fixed in the final codebase.

💬 Key Prompts Used During Development

Prompt 1 — System Architecture & Seed Data (js/data.js)

"Build a single-page application in Vanilla JavaScript and Tailwind CSS called LoyaltyBox (Factory Edition) for a product box QR loyalty system. Create a localStorage state engine (loyaltybox_factory_state_v2) pre-seeded with 4 factory products, 3 customer accounts (one suspended), 12 serialized QR codes (Unused, Used, Blocked), 5 rewards, a transaction ledger, and fraud logs."

Prompt 2 — 3-Portal Navigation & Route Guards (index.html, js/core.js)

"Design a 14-view SPA router supporting three portal modes: Public/QR Portal, Customer Portal, and Factory Admin Portal. Enforce route guards so protected customer views redirect to login and protected admin views redirect to admin login, while keeping the QR Scan page publicly accessible."

Prompt 3 — QR Claim Verification & Anti-Fraud Engine (js/customer.js)

"Implement the Customer QR Scan Portal with an optical scanner simulation, manual code input, and 1-click test pills. Handle 4 outcomes atomically: (1) Valid Unused code -> mark Used, credit product coins, log Earned transaction; (2) Already Used code -> reject and log a High-severity alert in fraudLogs; (3) Blocked/Inactive code -> reject and log Medium-severity alert; (4) Invalid code -> reject."

Prompt 4 — Factory Admin Control Center & QR Batch Generator (js/admin.js)

"Build the Factory Admin Dashboard with 5 KPI cards, a Fraud & Duplicate-Claim Security Monitor table, Customer Management (search, wallet details modal, Active/Suspended toggle), Product CRUD, Rewards Inventory CRUD, and a QR Batch Generator using QRious that renders QR codes onto <canvas> elements with a 'Test Scan This Code' button."

Prompt 5 — Automated End-to-End Test Suite (tests/flow.test.js)

"Write a Node.js + JSDOM test suite (tests/flow.test.js) that boots index.html, loads all four JS files, and verifies default logged-out state, route guards, scan-to-login code preservation, customer navigation, admin authentication, account suspension lockout, and state reload security."

🐛 AI Mistakes Identified & How They Were Fixed

1. Portal Switcher Pills Bypassed Authentication (Auto-Login Bug)

AI Mistake: Initially, clicking the Customer Portal or Factory Admin switcher pills in the top navbar automatically set state.activeCustomerId = 'CUST-1001' or state.isAdminAuthenticated = true, bypassing the login screens completely.

Fix Applied (js/core.js): Updated DEFAULT_STATE so activeCustomerId starts as null and isAdminAuthenticated starts as false. Modified switchPortalMode() to route through navigateTo(), which enforces resolveView() guards (customer-auth for unauthenticated customers and admin-login for unauthenticated admins), while keeping explicit 1-click demo login buttons inside the login pages themselves.

2. Lost QR Code Input When Redirected from Scan Page to Login

AI Mistake: When a logged-out user typed a box code on the public QR Scan page (customer-scan) and clicked Verify & Claim or Login / Register, navigating to customer-auth wiped out the input field, forcing the user to re-type the code after logging in.

Fix Applied (js/core.js & js/customer.js): Added state.returnTo = { portal, view, code } and state.pendingScanCode. Created requireCustomerLogin('customer-scan') to capture #scan-code-input before redirecting to customer-auth, display a contextual banner on the login screen ("After login you will continue to QR Scan Portal with code..."), and restore the code via afterCustomerLogin().

3. Suspended Customers Could Stay Logged In & Stale localStorage Bypassed Admin Login

AI Mistake:

Toggling a customer to Suspended in the Admin panel only changed their badge color; if that customer was active in the session, they could still access customer-wallet and redeem rewards.

If localStorage saved currentView: 'admin-dashboard' with isAdminAuthenticated: false, reloading the page rendered the admin dashboard without authentication.

Fix Applied (js/core.js):

Updated getActiveCustomer() to check if (c && c.status === 'Suspended') return null;, immediately kicking suspended users to customer-auth.

Added const v = resolveView(state.currentView); directly inside renderApp() so any saved or reloaded view is re-validated against auth guards before rendering.

4. Unusable Sample QR Images When Offline (api.qrserver.com)

AI Mistake: The sample box QR card on index.html / renderHomeView() relied solely on an external api.qrserver.com image URL, which showed a broken image icon when tested offline or inside JSDOM.

Fix Applied (js/customer.js): Added an onerror fallback (this.src='https://placehold.co/110x110/ffffff/0B1021?text=QR+BOX') on the Home hero QR preview and used the local QRious <canvas> library for all admin-generated QR batches.