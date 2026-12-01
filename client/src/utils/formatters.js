const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 2,
});

/**
 * Format a numeric value in Indian Rupee grouping (e.g. ₹1,24,500).
 */
export function formatINR(amount = 0, { decimals = 0, signed = false } = {}) {
  const numeric = Number(amount) || 0;
  const formatter =
    decimals > 0
      ? new Intl.NumberFormat('en-IN', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : inrFormatter;
  const formatted = formatter.format(Math.abs(numeric));
  if (signed) {
    return `${numeric >= 0 ? '+' : '-'}₹${formatted}`;
  }
  return `${numeric < 0 ? '-' : ''}₹${formatted}`;
}

/**
 * Format large INR amounts compactly using Lakhs / Crores (e.g. ₹1.68L, ₹34.8L).
 */
export function formatCompactINR(amount = 0) {
  const abs = Math.abs(Number(amount) || 0);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_00_00_000) {
    return `${sign}₹${(abs / 1_00_00_000).toFixed(2)}Cr`;
  }
  if (abs >= 1_00_000) {
    return `${sign}₹${(abs / 1_00_000).toFixed(2)}L`;
  }
  if (abs >= 1_000) {
    return `${sign}₹${(abs / 1_000).toFixed(1)}K`;
  }
  return `${sign}₹${abs}`;
}

/**
 * Convert YYYY-MM into "November 2026".
 */
export function formatMonthLabel(monthKey) {
  if (!monthKey || !/^\d{4}-\d{2}$/.test(monthKey)) return 'November 2026';
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Convert YYYY-MM into "Nov 2026".
 */
export function formatMonthShort(monthKey) {
  if (!monthKey || !/^\d{4}-\d{2}$/.test(monthKey)) return 'Nov 2026';
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  });
}
