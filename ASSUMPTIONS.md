System Assumptions & Design Rationale

Where explicit functional or infrastructure specifications were omitted from the initial project requirements, the following architectural, business-logic, and security assumptions were made based on the domain of Factory Product Box Loyalty & Anti-Counterfeit Systems:

1. Client-Side Persistence (localStorage) in Place of a Remote Backend

Assumption: All application state—products, customers, serialized QR codes, rewards inventory, transaction ledger, and fraud logs—is stored locally in localStorage (loyaltybox_factory_state_v2) with an instant Reset Demo capability.

Why: Enables immediate standalone evaluation, zero-setup browser execution, and deterministic JSDOM automated testing without requiring external database servers or API deployment.

2. Coin-to-Currency Valuation & Tier Thresholds

Assumption: 1 LoyaltyBox Coin is valued at ₹1 in estimated cashback (My Wallet), and customer loyalty tiers automatically scale by lifetime earned coins: Silver (< 500), Gold (500–999), and Platinum (>= 1000).

Why: Provides transparent reward progression and immediate financial clarity to customers without adding complex multi-currency conversion rules.

3. Single-Use Inner-Flap QR Serialization Format (LBX-SKU-XXXXX)

Assumption: Every physical product box carries a non-sequential alphanumeric QR code (LBX-<SKU_PREFIX>-<RANDOM_5_CHARS>) printed inside a tamper-evident carton flap, transitioning atomically through Unused -> Used (or Blocked).

Why: Sequential codes (0001, 0002) can be easily guessed and redeemed by bad actors without buying the product. High-entropy randomized codes prevent brute-force guessing, and inner-flap placement prevents in-store retail scanning before purchase.

4. Public Verification vs. Authenticated Claiming

Assumption: Any visitor can open the QR Scan Portal (customer-scan) and type/scan a box code without logging in first, but actual coin crediting requires an active customer session—preserving their typed code across the login redirect (state.returnTo).

Why: Reduces friction for buyers scanning a box for the first time with their phone camera while ensuring reward coins are always tied to a verified customer account.

5. Automated Fraud & Duplicate-Claim Logging

Assumption: Any attempt to scan an Used code, a Blocked code, or an Inactive product's QR code is treated as a security anomaly, automatically logging the code, reason, customer identity, simulated IP address, and timestamp into state.fraudLogs and recording a 0-coin Rejected entry in the customer's transaction history.

Why: Gives factory owners actionable audit trails to detect counterfeit batch printing, retail staff tampering, or repeat-scan abuse.

6. Admin Suspension Immediately Revokes Active Sessions

Assumption: When a Factory Admin toggles a customer's status to Suspended, getActiveCustomer() immediately treats that user as unauthenticated (null), locking them out of all protected customer views on the next render/action.

Why: Ensures administrative account suspension takes effect instantaneously rather than allowing a suspended user to continue redeeming rewards in an existing session.

7. Instant Digital Voucher Fulfillment on Redemption

Assumption: Redeeming a reward deducts coins immediately, decrements reward stock by 1, and generates a unique VCH-XXXXXX claim voucher code without requiring manual admin approval.

Why: Delivers instant gratification for digital rewards (UPI cashback, gift cards) while keeping inventory counts synchronized in real time.

8. Pre-Seeded Factory Dataset & Demo Credentials

Assumption: The system initializes with 4 realistic factory products (ApexPro, VoltMax, PureBrew, ShieldGuard), 3 customer profiles (including 1 Suspended account), 12 serialized QR codes across all states (Unused, Used, Blocked), 5 store rewards, and 2 active fraud alerts.

Why: Allows evaluators to test every happy path and edge case (valid claim, duplicate fraud alert, blocked recall, insufficient coins, suspended login) immediately upon opening index.html.