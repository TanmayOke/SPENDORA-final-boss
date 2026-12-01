export const INITIAL_AI_INSIGHTS = [
  {
    _id: 'ins-1',
    filterType: 'leakage',
    tone: 'rose',
    eyebrow: 'Leakage Alert',
    subEyebrow: 'Food & Dining Velocity',
    title: 'Swiggy & Zomato dining burn is 115.5% of cap (₹40,420 spent vs ₹35,000 limit)',
    detail:
      'Weekend late-night deliveries spiked by 28% compared to October. Your average order size escalated to ₹1,120 across 16 orders, primarily billed between 11:30 PM and 1:45 AM.',
    impactBadge: '+₹5,400 potential save',
    progress: {
      label: 'Cap Consumption: ₹40,420 / ₹35,000',
      statusText: '115.5% (Over Limit)',
      basePct: 86.6,
      overPct: 13.4,
    },
    actionLabel: 'Apply ₹1,200 Weekend Dining Cap',
    appliedLabel: 'Weekend Dining Cap Applied',
    secondaryLabel: 'View Food Transactions',
    secondaryTo: '/transactions',
  },
  {
    _id: 'ins-2',
    filterType: 'wealth',
    tone: 'violet',
    eyebrow: 'Wealth Optimization',
    subEyebrow: 'Idle Liquidity Sweep',
    title: 'Autonomous Liquidity Surplus: ₹18,000 unallocated surplus detected',
    detail:
      'Your ICICI Wealth salary account maintains an excess liquidity cushion comfortably above your 3-month emergency threshold (₹3,00,000 backed in liquid instruments).',
    impactBadge: '+7.8% annualized net yield',
    actionLabel: 'Sweep ₹18,000 to Kyoto Autumn Trip SIP',
    appliedLabel: '₹18,000 Sweep Scheduled',
    secondaryLabel: 'Open Savings Goals',
    secondaryTo: '/budgets',
  },
  {
    _id: 'ins-3',
    filterType: 'subscription',
    tone: 'neutral',
    eyebrow: 'Recurring Audit',
    subEyebrow: 'Zero-Usage Subscription',
    title: 'Duplicate Fitness Pass detected (₹2,198/mo recurring leakage)',
    detail:
      'You maintain both an annual Cult.fit elite pass and a recurring Mindhouse yoga debit simultaneously. Ledger check shows 0 Mindhouse check-ins in 42 days.',
    impactBadge: 'Saves ₹14,400/year',
    actionLabel: 'Pause Mindhouse Subscription',
    appliedLabel: 'Pause Reminder Added',
    secondaryLabel: 'Review Recurring Bills',
    secondaryTo: '/transactions',
  },
  {
    _id: 'ins-4',
    filterType: 'leakage',
    tone: 'emerald',
    eyebrow: 'Tax Compliance & 80C',
    subEyebrow: 'Business Deductions',
    title: '₹18,400 in client dining & workspace expenses eligible for write-off',
    detail:
      'Transactions at Blue Tokai and Swiggy Gourmet match scheduled weekday client meetings during active business hours. Missing GST invoices can be exported cleanly.',
    impactBadge: 'Est. Tax Benefit: ₹5,520',
    actionLabel: 'Tag as Tax Deductible (3 items)',
    appliedLabel: 'Tagged 3 Deductible Items',
    secondaryLabel: 'View Analytics Breakdown',
    secondaryTo: '/analytics',
  },
];

export const PROMPT_CHIPS = [
  'Where did I overspend?',
  'Afford ₹65k MacBook?',
  '₹50L by Dec 2027?',
  'Subscriptions audit',
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: 'msg-1',
    role: 'user',
    text: 'Can I afford to purchase a ₹65,000 gadget this week without hurting my Kyoto travel goal?',
    time: '08:34 PM',
  },
  {
    id: 'msg-2',
    role: 'ai',
    text: 'Yes, with one pacing guardrail. You have ₹51,580 in projected November discretionary buffer, so an upfront ₹65,000 swipe creates a temporary ₹13,420 liquidity dip.',
    callout:
      'Recommended Strategy: Split into a 3-month no-cost EMI at ₹21,666/mo so your net savings rate stays at 44.8% and your Kyoto Trip SIP stays on schedule.',
    bullets: [
      '3-month zero-cost EMI keeps ₹43,334 liquid in November',
      'Net savings remains comfortably above your 40% target floor',
      'Kyoto Autumn Trip SIP stays 100% funded',
    ],
    time: '08:35 PM',
  },
];

export function generateMockAiReply(prompt = '') {
  const lower = prompt.toLowerCase();
  if (/overspend|leak|food|swiggy|zomato/.test(lower)) {
    return {
      text: 'Your primary overspend this month is Food & Dining at ₹40,420 against a ₹35,000 ceiling (+15.5% over). Late-night weekend delivery orders accounted for ₹17,920 across 16 orders.',
      callout: 'Capping weekend food delivery at ₹1,200 saves roughly ₹5,400/month.',
      bullets: [
        'Food & Dining: ₹40,420 / ₹35,000 (Over by ₹5,420)',
        'Utilities & Bills: ₹31,500 / ₹35,000 (Near Limit at 90%)',
        'Shopping & Lifestyle: ₹14,200 / ₹30,000 (On Track)',
      ],
    };
  }
  if (/sub|recurring|fitness|mindhouse/.test(lower)) {
    return {
      text: 'I spotted ₹2,198/mo in overlapping wellness subscriptions and ₹3,599 quarterly broadband renewals.',
      callout: 'Pausing the unused Mindhouse pass alone recovers ₹14,400 per year.',
      bullets: [
        'Cult.fit Elite + Mindhouse overlap: ₹2,198/mo',
        'Jio Fiber 1Gbps plan: ₹3,599/quarter (active)',
      ],
    };
  }
  if (/50l|goal|2027|kyoto|save|sip/.test(lower)) {
    return {
      text: 'At your current average monthly surplus of ₹1,51,200 plus existing ₹34,82,450 liquid net worth, you are pacing to cross ₹50,00,000 within 10–11 months.',
      callout: 'Sweeping ₹18,000 idle cash this month accelerates your Kyoto & Emergency goals.',
      bullets: [
        'Current monthly savings rate: 51.2% (₹1,76,580 surplus)',
        'Emergency Reserve: 80% funded (₹9.6L / ₹12L)',
        'Kyoto Autumn Trip: 71% funded (₹2.85L / ₹4L)',
      ],
    };
  }
  return {
    text: 'Based on your November summary (₹3,45,000 income vs ₹1,68,420 expenses), your 51.2% savings rate puts you ahead of your 50% benchmark.',
    callout: 'Top focus: trim ₹5,420 from Food & Dining and route ₹18,000 surplus into your Kyoto Trip goal.',
    bullets: [
      'Monthly surplus: ₹1,76,580',
      '4 categories On Track, 2 Near Limit, 1 Over',
    ],
  };
}
