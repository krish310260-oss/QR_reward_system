System Architecture & Database Design — LoyaltyBox1. High-Level ArchitectureLoyaltyBox (Factory Edition) follows a modular, client-side Single-Page Application (SPA) architecture built around a centralized state store (localStorage) and a role-guarded view router.flowchart TB
    subgraph Browser["Client Browser (SPA Runtime)"]
        direction TB
        UI["index.html + Tailwind CSS + css/styles.css<br/>(Global Navbar, Modals, Toasts, #app-root)"]

        subgraph Core["Routing & Security Layer (js/core.js)"]
            Router["navigateTo() & renderApp()<br/>(14-View Dispatcher)"]
            Guards["resolveView() & getActiveCustomer()<br/>(Route Guards & Suspension Lockout)"]
            ReturnFlow["state.returnTo & pendingScanCode<br/>(Post-Login Redirect State)"]
        end

        subgraph Portals["Feature Modules"]
            PublicCust["Customer & Public Module (js/customer.js)<br/>Views 1–8: Home, Auth, Scan/Claim Engine, Wallet, Rewards, History, Profile"]
            AdminMod["Factory Admin Module (js/admin.js)<br/>Views 9–14: Admin Login, Dashboard, Fraud Monitor, Customers, Products, QR Batch, Rewards"]
            QR_Lib["QRious Library (Canvas QR Generator)"]
        end

        subgraph Persistence["Data & Persistence Layer (js/data.js)"]
            StateMem["In-Memory State Object (state)"]
            LocalDB[("localStorage<br/>Key: loyaltybox_factory_state_v2")]
        end
    end

    UI <--> Router
    Router --> Guards
    Guards --> PublicCust
    Guards --> AdminMod
    AdminMod --> QR_Lib
    PublicCust <--> StateMem
    AdminMod <--> StateMem
    StateMem <--> LocalDB

2. Technology Selection RationaleComponentChosen TechnologyRationaleUI & StylingTailwind CSS + Custom CSS3Enables rapid, responsive dark-navy (Customer) and clean light-enterprise (Admin) themes within a single HTML shell without build overhead.Application LogicModular Vanilla JS (ES6+)Clean separation of concerns across data.js, core.js, customer.js, and admin.js with zero framework lock-in.QR Code EngineQRious (4.0.2)Lightweight client-side HTML5 <canvas> QR generator capable of rendering batch QR stickers dynamically in the Admin panel.Data PersistenceBrowser localStorageProvides synchronous, zero-latency CRUD operations and full state persistence across page reloads, paired with a 1-click factory reset.Automated TestingNode.js + jsdom (v26.0.0)Executes full DOM rendering, navigation, form submission, and auth-guard assertions in milliseconds via npm test.3. Database / Schema Design (localStorage)All data is persisted as a normalized JSON document under STORAGE_KEY = 'loyaltybox_factory_state_v2'.Entity-Relationship DiagramerDiagram
    STATE_ROOT ||--o{ PRODUCT : manages
    STATE_ROOT ||--o{ CUSTOMER : registers
    STATE_ROOT ||--o{ QR_CODE : serializes
    STATE_ROOT ||--o{ REWARD : offers
    STATE_ROOT ||--o{ TRANSACTION : records
    STATE_ROOT ||--o{ FRAUD_LOG : monitors

    PRODUCT ||--o{ QR_CODE : "assigned to"
    CUSTOMER ||--o{ QR_CODE : "claims (claimedBy)"
    CUSTOMER ||--o{ TRANSACTION : "owns (customerId)"

    PRODUCT {
        string id PK "PRD-01"
        string name "Product box title"
        string sku UK "APX-OIL-5L"
        string category "Automotive / Electronics / FMCG"
        number coins "Reward coins per box"
        string status "Active | Inactive"
        string description "Packaging details"
    }

    CUSTOMER {
        string id PK "CUST-1001"
        string name "Full name"
        string email UK "Login identifier"
        string phone "Contact number"
        string city "Location"
        string password "Account password"
        number coins "Current spendable balance"
        number lifetimeEarned "Cumulative coins earned"
        number totalRedeemed "Cumulative coins spent"
        string status "Active | Suspended"
        string joinedAt "YYYY-MM-DD"
    }

    QR_CODE {
        string code PK "LBX-APX-9041A"
        string productId FK "References PRODUCT.id"
        string batch "BATCH-2026-A1"
        string status "Unused | Used | Blocked"
        string createdAt "Timestamp"
        string claimedBy FK "Nullable CUSTOMER.id"
        string claimedAt "Nullable timestamp"
    }

    REWARD {
        string id PK "RWD-01"
        string title "Voucher or item name"
        string category "Cashback | Gift Cards | Merchandise"
        number cost "Coins required"
        number stock "Available inventory"
        boolean active "Store visibility flag"
    }

    TRANSACTION {
        string id PK "TXN-8901"
        string customerId FK "References CUSTOMER.id"
        string type "Earned | Redeemed | Rejected"
        string title "Product or reward description"
        string code "Box QR code or VCH-XXXXXX"
        number coins "Positive, negative, or 0"
        string status "Completed | Redeemed | Blocked"
        string timestamp "YYYY-MM-DD HH:MM"
    }

    FRAUD_LOG {
        string id PK "FRD-401"
        string code "Target QR code"
        string reason "Duplicate Claim | Blocked Batch"
        string attemptedBy "Customer ID & Name"
        string severity "High | Medium"
        string ipAddress "Client IP trace"
        string timestamp "YYYY-MM-DD HH:MM"
        boolean resolved "Admin review flag"
    }

4. End-to-End QR Verification & Anti-Fraud FlowsequenceDiagram
    actor Customer
    participant ScanUI as customer.js (Scan Portal)
    participant Core as core.js (Auth Guard)
    participant DB as localStorage State
    participant Admin as admin.js (Fraud Monitor)

    Customer->>ScanUI: Enter/Scan Box QR Code & Submit
    ScanUI->>Core: getActiveCustomer()
    alt Not Logged In
        Core-->>ScanUI: null
        ScanUI->>Core: requireCustomerLogin('customer-scan') (saves code)
        Core-->>Customer: Redirect to Login -> Return with code preserved
    else Active Customer
        ScanUI->>DB: Lookup qrObj by code
        alt Code Not Found
            DB-->>ScanUI: undefined
            ScanUI->>DB: Log 'Rejected (Invalid)' TXN (0 coins)
        else qrObj.status === 'Used'
            ScanUI->>DB: Log High-Severity Alert in fraudLogs + 'Blocked (Duplicate)' TXN
            DB-->>Admin: Surface alert in Fraud Security Monitor
        else qrObj.status === 'Blocked' or Product Inactive
            ScanUI->>DB: Log Medium-Severity Alert in fraudLogs + 'Rejected (Blocked)' TXN
        else qrObj.status === 'Unused' & Product Active
            ScanUI->>DB: Atomic Update: qrObj.status='Used', customer.coins += product.coins
            ScanUI->>DB: Insert 'Earned' TXN (+coins)
            ScanUI-->>Customer: Show Verified Banner & Updated Balance
        end
    end

