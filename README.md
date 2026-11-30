LoyaltyBox — Smart Product Box Loyalty & QR Rewards Platform

LoyaltyBox (Factory Edition) is a full-featured, client-side QR-based Product Box Loyalty & Anti-Counterfeit Rewards Platform. Designed for manufacturers and consumer brands, it enables customers to verify genuine factory-sealed product boxes via serialized inner-flap QR codes, earn instant loyalty coins, and redeem vouchers or merchandise—while giving factory administrators real-time batch generation and fraud monitoring controls.

✨ Key Features

🌐 1. Public & QR Scan Portal

Product Box Verification: Public landing page and interactive QR Scan Portal (LBX-SKU-XXXXX format) with simulated live optical camera scanning and 1-click sample code testing.

Smart Login Redirect (returnTo): Unauthenticated users can enter or test-scan a QR code on the public portal and are seamlessly returned to the scan screen with their typed code preserved right after logging in.

👤 2. Customer Loyalty Portal (6 Protected Views)

Authentication & Welcome Bonus: Customer sign-in and account registration (+50 instant welcome coins) plus 1-click demo login (Rahul Sharma).

Customer Dashboard: Displays available coin balance, lifetime earned coins, redeemed coins, loyalty tier (Silver, Gold, Platinum), and recent activity feed.

My Loyalty Wallet: Digital membership card with visual tier progress bar, estimated INR cashback value (1 Coin = ₹1), and verified box count.

Rewards Store: Catalog of UPI cashback vouchers, Amazon/Flipkart e-gift cards, free product boxes, and merchandise with atomic coin deduction, stock tracking, and instant digital voucher code generation (VCH-XXXXXX).

Transaction History & Profile: Filterable ledger (All, Earned, Redeemed, Rejected) and editable customer profile details.

🛡️ 3. Factory Owner Admin Portal (6 Views + Fraud Monitor)

Admin Authentication: Passcode-protected Factory Admin Login (admin@loyaltybox-factory.com) with route guards preventing unauthorized URL/state tampering.

Operations Dashboard & Fraud Monitor: 5 real-time KPI summary cards and a dedicated Fraud & Duplicate-Claim Security Monitor tracking duplicate scans, blocked/recalled batch attempts, user IDs, IP addresses, and one-click code locking.

Customer Management: Searchable customer directory with wallet inspection modals and instant Active / Suspended toggle (which immediately locks suspended users out of protected views).

Product Catalog Management: Full CRUD operations for factory product lines, SKUs, statuses, and coin reward values per box.

QR Batch Serialization (QRious): Generate batches of serialized single-use QR codes rendered onto HTML5 <canvas> elements, filter by status (Unused, Used, Blocked), block/unblock codes, or jump straight to Test Scan This Code.

Rewards Inventory Management: Create, edit, toggle visibility, and manage stock quantities for store rewards.

🛠️ Technologies Used

Frontend Structure: HTML5 (index.html) — Single-Page Application (SPA) with 14 dynamically rendered views across 3 portal modes.

Styling & UI: Tailwind CSS (CDN), Custom CSS (css/styles.css with laser scanner & pulse animations), Google Fonts (Plus Jakarta Sans, Inter, JetBrains Mono).

Icons & QR Rendering: Lucide Icons (lucide@latest) & QRious (4.0.2) for canvas-based QR code generation.

Application Logic & State: Modular Vanilla JavaScript (js/data.js, js/core.js, js/customer.js, js/admin.js) backed by browser localStorage (loyaltybox_factory_state_v2).

Automated Testing: Node.js + jsdom (v26.0.0) integration test suite (tests/flow.test.js).

📂 Project Structure

QR_reward_system/
├── css/
│   └── styles.css          # Custom keyframe animations (scanLaser, pulseGlow) & scrollbars
├── js/
│   ├── data.js             # localStorage persistence engine & default factory seed data
│   ├── core.js             # 14-view router, 3-portal mode switcher, auth guards, modals & toasts
│   ├── customer.js         # Public Home, Auth, QR Scan & Claim Engine, Wallet, Rewards & Profile
│   └── admin.js            # Admin Login, Dashboard, Fraud Monitor, CRUD & QR Batch Generator
├── tests/
│   └── flow.test.js        # Automated JSDOM end-to-end & route-guard test suite
├── index.html              # Main SPA shell & global navigation bar
└── package.json            # Node.js test runner configuration (npm test)


🚀 Installation & Running Instructions

1. Extract or Clone the Repository

git clone <repository-url>
cd QR_reward_system


2. Running the Web Application

Since the frontend uses pure HTML, CSS, and Vanilla JavaScript with CDN dependencies, no build step is required:

Option A — Python HTTP Server (Recommended):

python -m http.server 8000


Open http://localhost:8000 in your browser.

Option B — VS Code Live Server:
Right-click index.html and select "Open with Live Server".

3. Running the Automated Test Suite

To execute the JSDOM integration tests (tests/flow.test.js):

npm install
npm test


4. Demo Credentials & Test Codes

Demo Customer: rahul.sharma@example.com / password123 (or click 1-Click Demo Login)

Demo Factory Admin: admin@loyaltybox-factory.com / factoryAdmin@2026 (or click 1-Click Login as Factory Admin)

Sample QR Codes:

Valid Unused: LBX-APX-9041A, LBX-VLT-7728B

Already Used (Duplicate Test): LBX-APX-1104U

Blocked Batch: LBX-SHD-9901X

Invalid / Counterfeit: FAKE-9999-XYZ