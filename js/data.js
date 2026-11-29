/*************************************************************************
 * 1. INITIAL SEED DATA & LOCALSTORAGE PERSISTENCE ENGINE
 *************************************************************************/
const STORAGE_KEY = 'loyaltybox_factory_state_v2';

const DEFAULT_STATE = {
  currentView: 'home',
  activeCustomerId: null,        // nobody logged in at start (use Login page or the 1-click demo login)
  isAdminAuthenticated: false,   // admin must pass Admin Login (View 9)
  returnTo: null,                // {portal, view, code} -> page to open right after login
  pendingScanCode: '',           // Used when clicking "Test Scan This Code" from Admin QR Management

  // Factory Products (4 realistic industrial/consumer packaged goods)
  products: [
    {
      id: 'PRD-01',
      name: 'ApexPro Synthetic Engine Oil (5L Box)',
      sku: 'APX-OIL-5L',
      category: 'Automotive',
      coins: 150,
      status: 'Active',
      description: 'Tamper-evident sealed 5L carton with inner flap QR code.'
    },
    {
      id: 'PRD-02',
      name: 'VoltMax Heavy Duty Lithium Battery Pack',
      sku: 'VLT-BAT-24V',
      category: 'Electronics',
      coins: 250,
      status: 'Active',
      description: 'Industrial power pack with serialized warranty & reward sticker.'
    },
    {
      id: 'PRD-03',
      name: 'PureBrew Organic Artisan Coffee Tin (500g)',
      sku: 'PBR-COF-500',
      category: 'FMCG & Beverages',
      coins: 75,
      status: 'Active',
      description: 'Sealed vacuum tin box with under-lid loyalty QR code.'
    },
    {
      id: 'PRD-04',
      name: 'ShieldGuard Ceramic Coating Kit',
      sku: 'SHD-CER-01',
      category: 'Auto Care',
      coins: 300,
      status: 'Inactive',
      description: 'Seasonal edition detailing box (Batch paused).'
    }
  ],

  // Customers (3 realistic customer profiles)
  customers: [
    {
      id: 'CUST-1001',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@example.com',
      phone: '+91 98250 41290',
      city: 'Ahmedabad, Gujarat',
      password: 'password123',
      coins: 425,
      lifetimeEarned: 675,
      totalRedeemed: 250,
      status: 'Active',
      joinedAt: '2026-08-14'
    },
    {
      id: 'CUST-1002',
      name: 'Priya Patel',
      email: 'priya.patel@example.com',
      phone: '+91 99099 77312',
      city: 'Surat, Gujarat',
      password: 'password123',
      coins: 300,
      lifetimeEarned: 300,
      totalRedeemed: 0,
      status: 'Active',
      joinedAt: '2026-09-02'
    },
    {
      id: 'CUST-1003',
      name: 'Vikram Desai',
      email: 'vikram.desai@example.com',
      phone: '+91 97120 88451',
      city: 'Vadodara, Gujarat',
      password: 'password123',
      coins: 50,
      lifetimeEarned: 200,
      totalRedeemed: 150,
      status: 'Suspended',
      joinedAt: '2026-07-21'
    }
  ],

  // Serialized Product Box QR Codes (12 codes across Unused, Used, Blocked)
  qrCodes: [
    // Unused Valid Codes ready for testing
    { code: 'LBX-APX-9041A', productId: 'PRD-01', batch: 'BATCH-2026-A1', status: 'Unused', createdAt: '2026-11-10 09:30', claimedBy: null, claimedAt: null },
    { code: 'LBX-VLT-7728B', productId: 'PRD-02', batch: 'BATCH-2026-B2', status: 'Unused', createdAt: '2026-11-12 11:15', claimedBy: null, claimedAt: null },
    { code: 'LBX-PBR-3319C', productId: 'PRD-03', batch: 'BATCH-2026-C1', status: 'Unused', createdAt: '2026-11-15 14:20', claimedBy: null, claimedAt: null },
    { code: 'LBX-APX-5582D', productId: 'PRD-01', batch: 'BATCH-2026-A1', status: 'Unused', createdAt: '2026-11-18 16:05', claimedBy: null, claimedAt: null },
    { code: 'LBX-VLT-6190E', productId: 'PRD-02', batch: 'BATCH-2026-B2', status: 'Unused', createdAt: '2026-11-20 10:45', claimedBy: null, claimedAt: null },
    { code: 'LBX-PBR-8842F', productId: 'PRD-03', batch: 'BATCH-2026-C1', status: 'Unused', createdAt: '2026-11-22 12:00', claimedBy: null, claimedAt: null },

    // Already Used Codes (for duplicate scan testing)
    { code: 'LBX-APX-1104U', productId: 'PRD-01', batch: 'BATCH-2026-A1', status: 'Used', createdAt: '2026-10-05 09:00', claimedBy: 'CUST-1001', claimedAt: '2026-11-21 18:14' },
    { code: 'LBX-VLT-2209U', productId: 'PRD-02', batch: 'BATCH-2026-B1', status: 'Used', createdAt: '2026-10-08 10:15', claimedBy: 'CUST-1001', claimedAt: '2026-11-23 11:42' },
    { code: 'LBX-PBR-3391U', productId: 'PRD-03', batch: 'BATCH-2026-C1', status: 'Used', createdAt: '2026-10-12 15:30', claimedBy: 'CUST-1001', claimedAt: '2026-11-24 09:10' },
    { code: 'LBX-VLT-4402U', productId: 'PRD-02', batch: 'BATCH-2026-B1', status: 'Used', createdAt: '2026-10-14 13:20', claimedBy: 'CUST-1002', claimedAt: '2026-11-25 16:50' },

    // Blocked / Inactive Codes (for fraud/recall testing)
    { code: 'LBX-SHD-9901X', productId: 'PRD-04', batch: 'BATCH-2026-X9', status: 'Blocked', createdAt: '2026-09-28 08:45', claimedBy: null, claimedAt: null },
    { code: 'LBX-APX-0013X', productId: 'PRD-01', batch: 'BATCH-2026-A0', status: 'Blocked', createdAt: '2026-09-30 17:10', claimedBy: null, claimedAt: null }
  ],

  // Rewards Store Catalog (5 items)
  rewards: [
    {
      id: 'RWD-01',
      title: '₹250 Instant UPI Cashback Voucher',
      category: 'Cashback',
      cost: 250,
      stock: 48,
      active: true,
      badge: 'Most Popular',
      icon: 'banknote',
      description: 'Direct UPI wallet voucher code delivered instantly to your registered mobile & email.'
    },
    {
      id: 'RWD-02',
      title: '₹500 Amazon Pay Digital Gift Card',
      category: 'Gift Cards',
      cost: 450,
      stock: 25,
      active: true,
      badge: 'Best Value',
      icon: 'gift',
      description: 'Redeemable across millions of products on Amazon India with 1-year validity.'
    },
    {
      id: 'RWD-03',
      title: 'Free PureBrew Artisan Coffee Tin (500g)',
      category: 'Free Product Box',
      cost: 300,
      stock: 15,
      active: true,
      badge: 'Factory Direct',
      icon: 'package',
      description: 'Complimentary factory-sealed box shipped free to your doorstep.'
    },
    {
      id: 'RWD-04',
      title: 'LoyaltyBox Insulated Steel Flask (750ml)',
      category: 'Merchandise',
      cost: 400,
      stock: 19,
      active: true,
      badge: 'Limited Edition',
      icon: 'cup-soda',
      description: 'Matte navy & gold double-wall vacuum flask with laser-engraved emblem.'
    },
    {
      id: 'RWD-05',
      title: '₹1,000 Flipkart E-Gift Voucher',
      category: 'Gift Cards',
      cost: 900,
      stock: 8,
      active: true,
      badge: 'Platinum Tier',
      icon: 'award',
      description: 'High-value shopping voucher for loyal repeat customers.'
    }
  ],

  // Transaction Ledger (Earned, Redeemed, Rejected/Fraud)
  transactions: [
    {
      id: 'TXN-8901',
      customerId: 'CUST-1001',
      type: 'Earned',
      title: 'ApexPro Synthetic Engine Oil (5L Box)',
      code: 'LBX-APX-1104U',
      coins: 150,
      status: 'Completed',
      timestamp: '2026-11-21 18:14'
    },
    {
      id: 'TXN-8902',
      customerId: 'CUST-1001',
      type: 'Earned',
      title: 'VoltMax Heavy Duty Lithium Battery Pack',
      code: 'LBX-VLT-2209U',
      coins: 250,
      status: 'Completed',
      timestamp: '2026-11-23 11:42'
    },
    {
      id: 'TXN-8903',
      customerId: 'CUST-1001',
      type: 'Redeemed',
      title: '₹250 Instant UPI Cashback Voucher',
      code: 'RWD-01',
      coins: -250,
      status: 'Redeemed',
      timestamp: '2026-11-23 14:05'
    },
    {
      id: 'TXN-8904',
      customerId: 'CUST-1001',
      type: 'Earned',
      title: 'PureBrew Organic Artisan Coffee Tin (500g)',
      code: 'LBX-PBR-3391U',
      coins: 75,
      status: 'Completed',
      timestamp: '2026-11-24 09:10'
    },
    {
      id: 'TXN-8905',
      customerId: 'CUST-1002',
      type: 'Earned',
      title: 'VoltMax Heavy Duty Lithium Battery Pack',
      code: 'LBX-VLT-4402U',
      coins: 250,
      status: 'Completed',
      timestamp: '2026-11-25 16:50'
    }
  ],

  // Fraud & Duplicate-Claim Security Logs
  fraudLogs: [
    {
      id: 'FRD-401',
      code: 'LBX-APX-1104U',
      reason: 'Duplicate Claim Attempt (Code already redeemed by CUST-1001)',
      attemptedBy: 'CUST-1003 (Vikram Desai)',
      severity: 'High',
      ipAddress: '103.240.168.42',
      timestamp: '2026-11-25 19:22',
      resolved: false
    },
    {
      id: 'FRD-402',
      code: 'LBX-SHD-9901X',
      reason: 'Blocked / Recalled Batch Scan Attempt',
      attemptedBy: 'CUST-1002 (Priya Patel)',
      severity: 'Medium',
      ipAddress: '49.36.88.119',
      timestamp: '2026-11-26 10:08',
      resolved: false
    }
  ]
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const parsed = JSON.parse(raw);
    return { ...JSON.parse(JSON.stringify(DEFAULT_STATE)), ...parsed };
  } catch (e) {
    console.error('State load error:', e);
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('State save error:', e);
  }
}
