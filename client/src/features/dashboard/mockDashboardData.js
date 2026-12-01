/**
 * Mock dashboard payloads shaped like the future GET /api/dashboard/summary?month=YYYY-MM response
 * combined with recent transactions, category budgets, and featured AI insight.
 */
const DASHBOARD_MONTHS = {
  '2026-11': {
    month: '2026-11',
    userFirstName: 'Aarav',
    summary: {
      totalBalance: 3482450,
      balanceChangePct: 6.5,
      activeAccountsCount: 4,
      income: 345000,
      incomeDeltaAmount: 15000,
      expenses: 168420,
      expensesChangePct: -4.7,
      savingsRate: 51.2,
      savingsRateDeltaPct: 3.8,
      savingsBenchmarkPct: 50.0,
      averageMonthlySurplus: 151200,
      totalTransactionsCount: 48,
      sparklines: {
        balance: [21, 26, 25, 34, 31, 42, 48],
        income: [28, 30, 32, 36, 35, 44],
        expenses: [40, 36, 39, 28, 32, 24],
      },
    },
    cashflowSeries: [
      { month: '2026-06', label: 'Jun', income: 310000, expenses: 175000, surplus: 135000 },
      { month: '2026-07', label: 'Jul', income: 320000, expenses: 182000, surplus: 138000 },
      { month: '2026-08', label: 'Aug', income: 320000, expenses: 195000, surplus: 125000 },
      { month: '2026-09', label: 'Sep', income: 330000, expenses: 160000, surplus: 170000 },
      { month: '2026-10', label: 'Oct', income: 330000, expenses: 176800, surplus: 153200 },
      { month: '2026-11', label: 'Nov', income: 345000, expenses: 168420, surplus: 176580, isCurrent: true },
    ],
    categorySplit: [
      { category: 'Housing & Society', amount: 54000, pct: 32, color: '#4edea3' },
      { category: 'Food & Dining', amount: 40420, pct: 24, color: '#d0bcff' },
      { category: 'Investments & SIPs', amount: 30315, pct: 18, color: '#10b981' },
      { category: 'Shopping & Utilities', amount: 23580, pct: 14, color: '#ffb2b7' },
      { category: 'Transport & Commute', amount: 20105, pct: 12, color: '#64748B' },
    ],
    recentTransactions: [
      {
        _id: 'tx-nov-1',
        title: 'Swiggy Gourmet',
        category: 'Food',
        type: 'expense',
        amount: 1840,
        note: 'Dinner with team',
        paymentMethod: 'HDFC Regalia Credit Card',
        dateLabel: 'Today, 8:42 PM',
      },
      {
        _id: 'tx-nov-2',
        title: 'TechCorp Solutions',
        category: 'Salary',
        type: 'income',
        amount: 315000,
        note: 'Monthly Salary Credit',
        paymentMethod: 'ICICI Wealth A/c',
        dateLabel: 'Nov 01, 10:00 AM',
      },
      {
        _id: 'tx-nov-3',
        title: 'Uber India Premier',
        category: 'Transport',
        type: 'expense',
        amount: 920,
        note: 'Airport Terminal 2 ride',
        paymentMethod: 'UPI Auto',
        dateLabel: 'Nov 24, 03:15 PM',
      },
      {
        _id: 'tx-nov-4',
        title: 'Prestige Palms Society',
        category: 'Rent',
        type: 'expense',
        amount: 48000,
        note: 'Monthly Rent & Maintenance',
        paymentMethod: 'NEFT',
        dateLabel: 'Nov 05, 09:30 AM',
      },
      {
        _id: 'tx-nov-5',
        title: 'Jio Infocomm Ltd',
        category: 'Bills',
        type: 'expense',
        amount: 3599,
        note: 'Annual 1 Gbps Fiber Recharge',
        paymentMethod: 'HDFC CC',
        dateLabel: 'Nov 12, 11:20 AM',
      },
    ],
    budgets: {
      totalSpent: 168420,
      totalCeiling: 220000,
      items: [
        { category: 'Housing & Utilities', spent: 54000, limit: 60000 },
        { category: 'Food & Dining', spent: 40420, limit: 35000 },
        { category: 'Shopping & Lifestyle', spent: 14200, limit: 30000 },
        { category: 'Personal & Commute', spent: 18800, limit: 25000 },
      ],
    },
    aiInsight: {
      title: 'Spendora Autonomous AI',
      timestamp: 'Just now',
      highlightMerchant: 'Swiggy & Zomato',
      spikePct: 28,
      suggestedCap: 1200,
      targetSavingsPct: 50,
      ctaLabel: 'Apply Dining Cap',
      moreCount: 3,
    },
  },
  '2026-10': {
    month: '2026-10',
    userFirstName: 'Aarav',
    summary: {
      totalBalance: 3269800,
      balanceChangePct: 4.9,
      activeAccountsCount: 4,
      income: 330000,
      incomeDeltaAmount: 0,
      expenses: 176800,
      expensesChangePct: 10.5,
      savingsRate: 46.4,
      savingsRateDeltaPct: -5.1,
      savingsBenchmarkPct: 50.0,
      averageMonthlySurplus: 146500,
      totalTransactionsCount: 52,
      sparklines: {
        balance: [18, 22, 24, 29, 31, 35, 39],
        income: [28, 30, 32, 36, 36, 36],
        expenses: [35, 37, 40, 29, 36, 34],
      },
    },
    cashflowSeries: [
      { month: '2026-05', label: 'May', income: 305000, expenses: 171000, surplus: 134000 },
      { month: '2026-06', label: 'Jun', income: 310000, expenses: 175000, surplus: 135000 },
      { month: '2026-07', label: 'Jul', income: 320000, expenses: 182000, surplus: 138000 },
      { month: '2026-08', label: 'Aug', income: 320000, expenses: 195000, surplus: 125000 },
      { month: '2026-09', label: 'Sep', income: 330000, expenses: 160000, surplus: 170000 },
      { month: '2026-10', label: 'Oct', income: 330000, expenses: 176800, surplus: 153200, isCurrent: true },
    ],
    categorySplit: [
      { category: 'Housing & Society', amount: 54000, pct: 31, color: '#4edea3' },
      { category: 'Food & Dining', amount: 36800, pct: 21, color: '#d0bcff' },
      { category: 'Investments & SIPs', amount: 35000, pct: 20, color: '#10b981' },
      { category: 'Shopping & Utilities', amount: 33000, pct: 18, color: '#ffb2b7' },
      { category: 'Transport & Commute', amount: 18000, pct: 10, color: '#64748B' },
    ],
    recentTransactions: [
      {
        _id: 'tx-oct-1',
        title: 'Diwali Gifting & Sweets',
        category: 'Shopping',
        type: 'expense',
        amount: 8450,
        note: 'Festive hampers for family',
        paymentMethod: 'HDFC Regalia Credit Card',
        dateLabel: 'Oct 29, 6:15 PM',
      },
      {
        _id: 'tx-oct-2',
        title: 'TechCorp Solutions',
        category: 'Salary',
        type: 'income',
        amount: 315000,
        note: 'Monthly Salary Credit',
        paymentMethod: 'ICICI Wealth A/c',
        dateLabel: 'Oct 01, 10:00 AM',
      },
      {
        _id: 'tx-oct-3',
        title: 'IndiGo Airlines',
        category: 'Transport',
        type: 'expense',
        amount: 9800,
        note: 'BLR to BOM round trip',
        paymentMethod: 'UPI',
        dateLabel: 'Oct 22, 11:40 AM',
      },
      {
        _id: 'tx-oct-4',
        title: 'Prestige Palms Society',
        category: 'Rent',
        type: 'expense',
        amount: 48000,
        note: 'Monthly Rent & Maintenance',
        paymentMethod: 'NEFT',
        dateLabel: 'Oct 05, 09:30 AM',
      },
      {
        _id: 'tx-oct-5',
        title: 'BESCOM Electricity',
        category: 'Bills',
        type: 'expense',
        amount: 2490,
        note: 'Monthly power bill',
        paymentMethod: 'GPay UPI',
        dateLabel: 'Oct 10, 04:05 PM',
      },
    ],
    budgets: {
      totalSpent: 176800,
      totalCeiling: 220000,
      items: [
        { category: 'Housing & Utilities', spent: 52500, limit: 60000 },
        { category: 'Food & Dining', spent: 36800, limit: 35000 },
        { category: 'Shopping & Lifestyle', spent: 28500, limit: 30000 },
        { category: 'Personal & Commute', spent: 18000, limit: 25000 },
      ],
    },
    aiInsight: {
      title: 'Spendora Autonomous AI',
      timestamp: 'Oct 31',
      highlightMerchant: 'Festive Shopping',
      spikePct: 34,
      suggestedCap: 2500,
      targetSavingsPct: 50,
      ctaLabel: 'Review Festive Cap',
      moreCount: 2,
    },
  },
};

const ACCOUNT_MULTIPLIERS = {
  all: 1,
  salary: 0.72,
  sip: 0.28,
};

/**
 * Simulates the future GET /api/dashboard/summary?month=YYYY-MM response.
 */
export function getMockDashboardSummary(monthKey, accountScope = 'all') {
  const base = DASHBOARD_MONTHS[monthKey];
  if (!base) {
    return {
      success: true,
      data: null,
      message: 'No transactions recorded for this period',
    };
  }

  const mult = ACCOUNT_MULTIPLIERS[accountScope] || 1;
  if (mult === 1) {
    return {
      success: true,
      data: base,
      message: 'Dashboard summary loaded',
    };
  }

  const scaled = {
    ...base,
    summary: {
      ...base.summary,
      totalBalance: Math.round(base.summary.totalBalance * mult),
      income: Math.round(base.summary.income * mult),
      expenses: Math.round(base.summary.expenses * mult),
      averageMonthlySurplus: Math.round(base.summary.averageMonthlySurplus * mult),
    },
    cashflowSeries: base.cashflowSeries.map((pt) => ({
      ...pt,
      income: Math.round(pt.income * mult),
      expenses: Math.round(pt.expenses * mult),
      surplus: Math.round(pt.surplus * mult),
    })),
    categorySplit: base.categorySplit.map((cat) => ({
      ...cat,
      amount: Math.round(cat.amount * mult),
    })),
  };

  return {
    success: true,
    data: scaled,
    message: 'Dashboard summary loaded',
  };
}
