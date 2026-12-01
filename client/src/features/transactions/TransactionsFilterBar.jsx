import {
  Search,
  X,
  Download,
  Tag,
  CreditCard,
  CalendarRange,
  ArrowUpDown,
  RotateCcw,
} from 'lucide-react';
import { DEFAULT_CATEGORIES, PAYMENT_METHODS } from './mockTransactionsData';

export default function TransactionsFilterBar({
  searchInput,
  onSearchInputChange,
  typeFilter,
  onTypeFilterChange,
  counts,
  categoryFilter,
  onCategoryFilterChange,
  paymentFilter,
  onPaymentFilterChange,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  sortBy,
  onCycleSort,
  onExportCsv,
  hasActiveFilters,
  onResetFilters,
}) {
  const sortLabel =
    sortBy === 'newest'
      ? 'Newest First'
      : sortBy === 'oldest'
      ? 'Oldest First'
      : 'Highest Amount';

  return (
    <section className="p-4 lg:p-5 rounded-xl bg-surface-container-low border border-white/[0.06] shadow-card flex flex-col gap-3.5">
      {/* Row 1: Search, Type Chips, Export CSV */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-0">
          <label htmlFor="tx-search" className="sr-only">
            Search merchant, note, or category
          </label>
          <Search className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="tx-search"
            type="text"
            value={searchInput}
            onChange={(e) => onSearchInputChange(e.target.value)}
            placeholder="Search merchant, note, payment method..."
            className="w-full h-11 pl-10 pr-9 rounded-xl bg-surface-container-lowest border border-white/[0.07] text-on-surface font-body text-body-md placeholder:text-outline focus:outline-none focus:border-emerald focus:ring-2 focus:ring-emerald/20 transition-colors"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => onSearchInputChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-outline hover:text-on-surface"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div
            role="tablist"
            aria-label="Filter by transaction type"
            className="flex items-center p-1 rounded-xl bg-surface-container-lowest border border-white/[0.06]"
          >
            {[
              { id: 'all', label: `All (${counts.all})` },
              { id: 'income', label: `Income (${counts.income})` },
              { id: 'expense', label: `Expenses (${counts.expense})` },
            ].map((tab) => {
              const active = typeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onTypeFilterChange(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-heading text-label-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald/50 ${
                    active
                      ? 'bg-surface-container text-on-surface shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onExportCsv}
            className="h-11 px-3.5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-white/[0.07] text-on-surface font-heading text-label-md flex items-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/50"
          >
            <Download className="w-4 h-4 text-primary" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Row 2: Category, Payment Method, Date Range, Sort */}
      <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Category Filter */}
          <div className="relative flex items-center">
            <Tag className="w-3.5 h-3.5 text-primary absolute left-3 pointer-events-none" />
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => onCategoryFilterChange(e.target.value)}
              className="h-9 pl-8 pr-7 rounded-full bg-surface-container hover:bg-surface-container-high border border-white/[0.07] text-on-surface font-heading text-label-sm focus:outline-none focus:ring-2 focus:ring-emerald/50 cursor-pointer"
            >
              <option value="all">All Categories</option>
              {DEFAULT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Method Filter */}
          <div className="relative flex items-center">
            <CreditCard className="w-3.5 h-3.5 text-secondary absolute left-3 pointer-events-none" />
            <select
              aria-label="Filter by payment method"
              value={paymentFilter}
              onChange={(e) => onPaymentFilterChange(e.target.value)}
              className="h-9 pl-8 pr-7 rounded-full bg-surface-container hover:bg-surface-container-high border border-white/[0.07] text-on-surface font-heading text-label-sm focus:outline-none focus:ring-2 focus:ring-emerald/50 cursor-pointer"
            >
              <option value="all">All Accounts &amp; Cards</option>
              {PAYMENT_METHODS.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Filter */}
          <div className="flex items-center gap-1.5 px-3 h-9 rounded-full bg-surface-container border border-white/[0.07] text-label-sm font-heading">
            <CalendarRange className="w-3.5 h-3.5 text-outline shrink-0" />
            <input
              type="date"
              aria-label="From date"
              value={dateFrom}
              onChange={(e) => onDateFromChange(e.target.value)}
              className="bg-transparent text-on-surface text-xs focus:outline-none [color-scheme:dark]"
            />
            <span className="text-outline">–</span>
            <input
              type="date"
              aria-label="To date"
              value={dateTo}
              onChange={(e) => onDateToChange(e.target.value)}
              className="bg-transparent text-on-surface text-xs focus:outline-none [color-scheme:dark]"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="h-9 px-3 rounded-full bg-tertiary/10 hover:bg-tertiary/20 text-tertiary font-heading text-label-sm inline-flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onCycleSort}
          className="flex items-center gap-1.5 text-label-sm font-heading text-outline hover:text-on-surface transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/50 rounded-lg px-2 py-1"
        >
          <span>Sorted by:</span>
          <span className="text-primary inline-flex items-center gap-1 font-semibold">
            {sortLabel}
            <ArrowUpDown className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>
    </section>
  );
}
