export const BUDGET_CATEGORIES = [
  'Food',
  'Rent',
  'Shopping',
  'Transport',
  'Health',
  'Bills',
  'Education',
  'Entertainment',
  'Other',
];

export const INITIAL_MOCK_BUDGETS = [
  {
    _id: 'b-food',
    category: 'Food',
    title: 'Food & Dining',
    subtitle: 'Swiggy, Zomato, Cafes & Groceries',
    spent: 40420,
    limit: 35000,
    insight: 'Swiggy & Zomato elevated (+28% vs Oct)',
    footerNote: 'Burn velocity: ₹1,347/day',
  },
  {
    _id: 'b-rent',
    category: 'Rent',
    title: 'Housing & Society',
    subtitle: 'Maintenance, Rent & Cleaning',
    spent: 54000,
    limit: 60000,
    insight: 'Society maintenance settled on Nov 5',
    footerNote: 'Predictable recurring',
  },
  {
    _id: 'b-shopping',
    category: 'Shopping',
    title: 'Shopping & Lifestyle',
    subtitle: 'Apparel, Gadgets & Books',
    spent: 14200,
    limit: 30000,
    insight: 'Discretionary headroom available',
    footerNote: 'Pacing: Relaxed',
  },
  {
    _id: 'b-transport',
    category: 'Transport',
    title: 'Transport & Commute',
    subtitle: 'Fuel, FASTag & Uber Rides',
    spent: 18800,
    limit: 25000,
    insight: 'HPCL auto-refuel & 14 Uber trips',
    footerNote: 'Commute frequency steady',
  },
  {
    _id: 'b-health',
    category: 'Health',
    title: 'Personal Health',
    subtitle: 'Cult.fit, Pharmacy & Nutrition',
    spent: 9500,
    limit: 15000,
    insight: 'Cult pass renewed • Apollo sync',
    footerNote: 'Optimal wellness pace',
  },
  {
    _id: 'b-bills',
    category: 'Bills',
    title: 'Utilities & Bills',
    subtitle: 'Tata Power, Jio Fiber & Gas',
    spent: 31500,
    limit: 35000,
    insight: 'Airtel Xstream & BESCOM cleared',
    footerNote: 'All major bills debited',
  },
];

export const INITIAL_MOCK_GOALS = [
  {
    _id: 'g-emergency',
    title: 'Emergency Reserve (6 Mo)',
    subtitle: 'Automated Liquid Fund & Arbitrage Pool',
    tag: 'Priority 1',
    savedAmount: 960000,
    targetAmount: 1200000,
    deadline: '2027-03-31',
    monthlySip: 40000,
    accent: 'emerald',
    footerNote: 'Auto-debit active (HDFC Direct)',
  },
  {
    _id: 'g-kyoto',
    title: 'Kyoto & Tokyo Autumn Trip',
    subtitle: 'International Forex Stash & Flights',
    tag: '11 Mo Left',
    savedAmount: 285000,
    targetAmount: 400000,
    deadline: '2027-10-15',
    monthlySip: 10500,
    accent: 'violet',
    footerNote: '₹10,500/mo pacing required',
  },
  {
    _id: 'g-ev',
    title: 'EV Sedan Downpayment',
    subtitle: 'Short-Term Debt & Hybrid Fund',
    tag: 'Priority 2',
    savedAmount: 1450000,
    targetAmount: 2000000,
    deadline: '2027-12-20',
    monthlySip: 55000,
    accent: 'emerald',
    footerNote: 'Expected maturity: Dec 2027',
  },
  {
    _id: 'g-laptop',
    title: 'Workstation & Studio Upgrade',
    subtitle: 'MacBook Pro M4 & Calibrated Display',
    tag: 'Creator Gear',
    savedAmount: 160000,
    targetAmount: 200000,
    deadline: '2027-02-28',
    monthlySip: 15000,
    accent: 'violet',
    footerNote: '1 milestone left to reach target',
  },
];

/**
 * Shared budget threshold status calculator:
 * - >= 100% -> Over
 * - >= 80%  -> Near limit
 * - < 80%   -> On track
 */
export function getBudgetHealth(spent, limit) {
  const safeLimit = Number(limit) || 0;
  const safeSpent = Number(spent) || 0;
  const pct = safeLimit > 0 ? (safeSpent / safeLimit) * 100 : 0;

  if (pct >= 100) {
    return {
      key: 'over',
      label: 'Over',
      pct,
      diff: safeSpent - safeLimit,
    };
  }
  if (pct >= 80) {
    return {
      key: 'near',
      label: 'Near limit',
      pct,
      diff: safeLimit - safeSpent,
    };
  }
  return {
    key: 'ok',
    label: 'On track',
    pct,
    diff: safeLimit - safeSpent,
  };
}
