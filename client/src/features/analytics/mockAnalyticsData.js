const FULL_TREND_SERIES = [
  { month: '2026-01', label: 'Jan 2026', income: 295000, expenses: 158000 },
  { month: '2026-02', label: 'Feb 2026', income: 295000, expenses: 149000 },
  { month: '2026-03', label: 'Mar 2026', income: 300000, expenses: 162000 },
  { month: '2026-04', label: 'Apr 2026', income: 305000, expenses: 155000 },
  { month: '2026-05', label: 'May 2026', income: 305000, expenses: 171000 },
  { month: '2026-06', label: 'Jun 2026', income: 310000, expenses: 152000 },
  { month: '2026-07', label: 'Jul 2026', income: 318000, expenses: 164000 },
  { month: '2026-08', label: 'Aug 2026', income: 315000, expenses: 148000 },
  { month: '2026-09', label: 'Sep 2026', income: 332000, expenses: 171000 },
  { month: '2026-10', label: 'Oct 2026', income: 330000, expenses: 161500 },
  { month: '2026-11', label: 'Nov 2026', income: 345000, expenses: 168420, isCurrent: true },
];

export const ANALYTICS_DATA = {
  kpis: {
    avgDailyBurn: 5614,
    avgDailyDeltaPct: -4.2,
    dailyTarget: 6000,
    peakDayAmount: 48920,
    peakDayDate: 'Nov 05, 2026',
    peakDayLabel: 'Rent & Society',
    peakSharePct: 29.0,
    lowestDayAmount: 420,
    lowestDayDate: 'Nov 19, 2026',
    lowestDayLabel: 'Zero Discretionary',
    recurringTotal: 88900,
    recurringSharePct: 52.8,
    recurringMandates: 8,
  },
  categoryRanking: [
    { category: 'Rent', label: 'Housing & Society', amount: 54000, pct: 32.1, capBreached: false, barClass: 'bg-primary' },
    { category: 'Food', label: 'Food & Dining', amount: 40420, pct: 24.0, capBreached: true, barClass: 'bg-tertiary-container' },
    { category: 'Other', label: 'Investments & SIPs', amount: 30315, pct: 18.0, capBreached: false, barClass: 'bg-secondary' },
    { category: 'Bills', label: 'Utilities & Telecom', amount: 18400, pct: 10.9, capBreached: false, barClass: 'bg-outline' },
    { category: 'Transport', label: 'Personal Transport', amount: 15285, pct: 9.1, capBreached: false, barClass: 'bg-primary/65' },
    { category: 'Shopping', label: 'Shopping & Lifestyle', amount: 10000, pct: 5.9, capBreached: false, barClass: 'bg-surface-container-highest' },
  ],
  momComparison: [
    { category: 'Food & Dining', deltaPct: 14.2, note: 'Burn escalated • ₹4,980 excess', tone: 'rose' },
    { category: 'Transport & Fuel', deltaPct: -8.4, note: 'Optimised via remote work', tone: 'emerald' },
    { category: 'Utilities & Bills', deltaPct: 2.1, note: 'Seasonal winter tariff adjustment', tone: 'neutral' },
    { category: 'Shopping & Gadgets', deltaPct: -22.5, note: 'Disciplined impulse delay', tone: 'emerald' },
    { category: 'Health & Fitness', deltaPct: 0.0, note: 'Scheduled policy renewal unchanged', tone: 'neutral' },
  ],
  topExpenses: [
    {
      _id: 'top-1',
      title: 'Prestige Palms Rent & Maint.',
      meta: 'Nov 05, 2026 • Verified Receipt',
      category: 'Rent',
      channel: 'NEFT Direct',
      amount: 48000,
      sharePct: 28.5,
    },
    {
      _id: 'top-2',
      title: 'Swiggy Gourmet & Dining Batch',
      meta: 'Cumulative 18 orders • Over budget',
      category: 'Food',
      channel: 'HDFC Regalia CC',
      amount: 24800,
      sharePct: 14.7,
    },
    {
      _id: 'top-3',
      title: 'Zerodha Long-term Bluechip SIP',
      meta: 'Nov 02, 2026 • Automatic mandate',
      category: 'Other',
      channel: 'NACH Debit',
      amount: 20000,
      sharePct: 11.9,
    },
    {
      _id: 'top-4',
      title: 'Apollo Health Family Floater',
      meta: 'Nov 14, 2026 • Annual Shield',
      category: 'Health',
      channel: 'UPI AutoPay',
      amount: 12500,
      sharePct: 7.4,
    },
    {
      _id: 'top-5',
      title: 'Apple Workstation Setup & Acc.',
      meta: 'Nov 21, 2026 • Studio Display Mount',
      category: 'Shopping',
      channel: 'ICICI Amazon Pay CC',
      amount: 11200,
      sharePct: 6.6,
    },
  ],
  // Nov 2026 starts on Sunday -> 6 leading offset slots for Monday-first calendar grid
  leadingEmptyDays: 6,
  dailyHeatmap: [
    { day: 1, amount: 1200, txCount: 2, note: 'Morning coffee & Metro pass' },
    { day: 2, amount: 20000, txCount: 1, note: 'Zerodha Bluechip SIP debit' },
    { day: 3, amount: 850, txCount: 1, note: 'Lunch bowl & groceries' },
    { day: 4, amount: 1420, txCount: 2, note: 'Pharmacy & cab ride' },
    { day: 5, amount: 48920, txCount: 2, note: 'Prestige Palms Rent + Maintenance', isSpike: true },
    { day: 6, amount: 3100, txCount: 3, note: 'Dinner & Blinkit pantry' },
    { day: 7, amount: 4800, txCount: 2, note: 'Weekend dining & fuel' },
    { day: 8, amount: 2150, txCount: 2, note: 'Sunday brunch & groceries' },
    { day: 9, amount: 0, txCount: 0, note: 'Zero-spend day' },
    { day: 10, amount: 1100, txCount: 1, note: 'Cafe & stationery' },
    { day: 11, amount: 2800, txCount: 2, note: 'Cab + Swiggy dinner' },
    { day: 12, amount: 950, txCount: 1, note: 'Quick snacks' },
    { day: 13, amount: 3400, txCount: 3, note: 'Groceries & utilities' },
    { day: 14, amount: 12500, txCount: 1, note: 'Health insurance floater premium' },
    { day: 15, amount: 4200, txCount: 2, note: 'Weekend cinema & dining' },
    { day: 16, amount: 1800, txCount: 2, note: 'Books & coffee' },
    { day: 17, amount: 740, txCount: 1, note: 'Uber commute' },
    { day: 18, amount: 3100, txCount: 2, note: 'Blinkit restock' },
    { day: 19, amount: 420, txCount: 1, note: 'Zero discretionary • Metro only', isLowest: true },
    { day: 20, amount: 1600, txCount: 2, note: 'Team lunch' },
    { day: 21, amount: 11200, txCount: 1, note: 'Apple Workstation accessory' },
    { day: 22, amount: 3900, txCount: 3, note: 'Weekend market & dining' },
    { day: 23, amount: 1300, txCount: 1, note: 'Fuel refill' },
    { day: 24, amount: 890, txCount: 1, note: 'Airport transfer' },
    { day: 25, amount: 1900, txCount: 2, note: 'Coffee & dinner' },
    { day: 26, amount: 2600, txCount: 2, note: 'Groceries & pharmacy' },
    { day: 27, amount: 1400, txCount: 1, note: 'Streaming & cloud renewals' },
    { day: 28, amount: 2760, txCount: 2, note: 'Swiggy + Starbucks Reserve', isToday: true },
    { day: 29, amount: 3200, txCount: 2, note: 'Weekend outing' },
    { day: 30, amount: 2100, txCount: 2, note: 'Month-end provisions' },
  ],
};

export function getTrendSeriesByRange(rangeKey) {
  if (rangeKey === '30d') {
    return [
      { label: 'Wk 1', income: 315000, expenses: 68500 },
      { label: 'Wk 2', income: 12450, expenses: 31200 },
      { label: 'Wk 3', income: 17550, expenses: 38400 },
      { label: 'Wk 4', income: 0, expenses: 30320, isCurrent: true },
    ];
  }
  if (rangeKey === '3m') {
    return FULL_TREND_SERIES.slice(-3);
  }
  if (rangeKey === 'ytd') {
    return FULL_TREND_SERIES;
  }
  return FULL_TREND_SERIES.slice(-6);
}
