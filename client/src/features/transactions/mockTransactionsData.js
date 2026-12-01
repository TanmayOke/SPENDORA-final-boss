export const DEFAULT_CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Rent',
  'Health',
  'Education',
  'Entertainment',
  'Salary',
  'Other',
];

export const PAYMENT_METHODS = [
  'UPI (Google Pay)',
  'HDFC Regalia CC',
  'ICICI Wealth A/c',
  'UPI Auto-pay',
  'NEFT NetBanking',
  'ICICI Amazon Pay CC',
  'Cash',
];

export const INITIAL_MOCK_TRANSACTIONS = [
  {
    _id: 'tx-101',
    type: 'expense',
    amount: 1840,
    category: 'Food',
    title: 'Swiggy Gourmet',
    note: 'Order #SW-99841 • Artisanal Pizza & Pasta',
    paymentMethod: 'HDFC Regalia CC',
    paymentMeta: '•••• 4092',
    date: '2026-11-28T20:45',
  },
  {
    _id: 'tx-102',
    type: 'expense',
    amount: 920,
    category: 'Food',
    title: 'Starbucks Reserve',
    note: 'Indiranagar Bangalore • Nitro Cold Brew & Croissant',
    paymentMethod: 'UPI (Google Pay)',
    paymentMeta: 'aarav@okaxis',
    date: '2026-11-28T15:15',
  },
  {
    _id: 'tx-103',
    type: 'expense',
    amount: 920,
    category: 'Transport',
    title: 'Uber India Premier',
    note: 'Kempegowda Int. Airport Transfer',
    paymentMethod: 'UPI Auto-pay',
    paymentMeta: 'Linked to ICICI',
    date: '2026-11-24T23:10',
  },
  {
    _id: 'tx-104',
    type: 'expense',
    amount: 4490,
    category: 'Shopping',
    title: 'Blinkit Quick Commerce',
    note: 'Weekly Organic Pantry & Espresso Beans',
    paymentMethod: 'ICICI Amazon Pay CC',
    paymentMeta: '•••• 8821',
    date: '2026-11-24T19:22',
  },
  {
    _id: 'tx-105',
    type: 'expense',
    amount: 1499,
    category: 'Entertainment',
    title: 'PVR IMAX & BookMyShow',
    note: 'Weekend IMAX tickets + snacks',
    paymentMethod: 'UPI (Google Pay)',
    paymentMeta: 'aarav@okaxis',
    date: '2026-11-21T19:40',
  },
  {
    _id: 'tx-106',
    type: 'expense',
    amount: 2850,
    category: 'Health',
    title: 'Apollo Pharmacy & Cult.fit',
    note: 'Monthly supplements and fitness pass',
    paymentMethod: 'HDFC Regalia CC',
    paymentMeta: '•••• 4092',
    date: '2026-11-19T11:15',
  },
  {
    _id: 'tx-107',
    type: 'expense',
    amount: 3200,
    category: 'Education',
    title: 'Frontend Masters & Books',
    note: 'System Design handbook & monthly subscription',
    paymentMethod: 'HDFC Regalia CC',
    paymentMeta: '•••• 4092',
    date: '2026-11-16T14:05',
  },
  {
    _id: 'tx-108',
    type: 'expense',
    amount: 3599,
    category: 'Bills',
    title: 'Jio Infocomm Fiber 1Gbps',
    note: 'Quarterly Home Office Subscription',
    paymentMethod: 'HDFC Regalia CC',
    paymentMeta: '•••• 4092',
    date: '2026-11-12T10:40',
  },
  {
    _id: 'tx-109',
    type: 'expense',
    amount: 1650,
    category: 'Food',
    title: 'Third Wave Coffee Roasters',
    note: 'Work session lunch & pour-over',
    paymentMethod: 'UPI (Google Pay)',
    paymentMeta: 'aarav@okaxis',
    date: '2026-11-12T13:20',
  },
  {
    _id: 'tx-110',
    type: 'expense',
    amount: 6890,
    category: 'Shopping',
    title: 'Uniqlo & Nykaa Man',
    note: 'Winter fleece & daily essentials',
    paymentMethod: 'ICICI Amazon Pay CC',
    paymentMeta: '•••• 8821',
    date: '2026-11-09T17:50',
  },
  {
    _id: 'tx-111',
    type: 'expense',
    amount: 48000,
    category: 'Rent',
    title: 'Prestige Palms Society Rent',
    note: 'Apartment Tower B-1402 • Nov 2026 Lease',
    paymentMethod: 'NEFT NetBanking',
    paymentMeta: 'HDFC Salary A/c',
    date: '2026-11-05T09:00',
  },
  {
    _id: 'tx-112',
    type: 'expense',
    amount: 2140,
    category: 'Bills',
    title: 'BESCOM Electricity Board',
    note: 'November power utility auto-bill',
    paymentMethod: 'UPI Auto-pay',
    paymentMeta: 'Linked to ICICI',
    date: '2026-11-05T10:15',
  },
  {
    _id: 'tx-113',
    type: 'income',
    amount: 315000,
    category: 'Salary',
    title: 'TechCorp Solutions India Pvt Ltd',
    note: 'Monthly Executive Remuneration • Ref #TC-202611-98',
    paymentMethod: 'ICICI Wealth A/c',
    paymentMeta: '•••• 5509',
    date: '2026-11-01T06:00',
  },
  {
    _id: 'tx-114',
    type: 'income',
    amount: 12450,
    category: 'Other',
    title: 'Zerodha Broking Dividend Yield',
    note: 'TCS & ITC Q2 Cumulative Corporate Payout',
    paymentMethod: 'ICICI Wealth A/c',
    paymentMeta: '•••• 3190',
    date: '2026-11-01T13:45',
  },
  {
    _id: 'tx-115',
    type: 'income',
    amount: 17550,
    category: 'Other',
    title: 'Freelance UI Advisory',
    note: 'Design system review retainer • Invoice #204',
    paymentMethod: 'NEFT NetBanking',
    paymentMeta: 'HDFC Salary A/c',
    date: '2026-11-01T18:10',
  },
];

/**
 * Simple local heuristic placeholder for the AI sparkle button (replaced by /api/ai/categorize in Phase 12).
 */
export function guessCategoryFromNote(text = '', type = 'expense') {
  if (type === 'income') return 'Salary';
  const lower = text.toLowerCase();
  if (/swiggy|zomato|coffee|blue tokai|starbucks|dinner|lunch|pizza|biryani|cafe/.test(lower)) {
    return 'Food';
  }
  if (/uber|ola|rapido|metro|flight|indigo|fuel|petrol|cab|airport/.test(lower)) {
    return 'Transport';
  }
  if (/rent|lease|society|maintenance|pg|hostel/.test(lower)) {
    return 'Rent';
  }
  if (/jio|airtel|wifi|fiber|electricity|bescom|water|gas|recharge|bill/.test(lower)) {
    return 'Bills';
  }
  if (/amazon|flipkart|blinkit|zepto|myntra|uniqlo|mall|grocery/.test(lower)) {
    return 'Shopping';
  }
  if (/apollo|pharma|doctor|gym|cult|clinic|hospital|medicine/.test(lower)) {
    return 'Health';
  }
  if (/udemy|coursera|book|tuition|course|exam|college/.test(lower)) {
    return 'Education';
  }
  if (/netflix|spotify|pvr|imax|movie|bookmyshow|concert|game/.test(lower)) {
    return 'Entertainment';
  }
  return 'Other';
}
