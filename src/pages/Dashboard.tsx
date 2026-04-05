import { useEffect, useMemo, useState } from 'react'
import DashboardCards from '../components/DashboardCards'
import Charts from '../components/Charts'
import TransactionsTable from '../components/TransactionsTable'
import RoleToggle from '../components/RoleToggle'
import Insights from '../components/Insights'
import type { Transaction, TransactionType } from '../types'
import { fetchTransactions } from '../data/mockApi'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useDashboardData } from '../hooks/useDashboardData'

const balanceTrend = [
  { month: 'Jan', balance: 9200 },
  { month: 'Feb', balance: 10250 },
  { month: 'Mar', balance: 11720 },
  { month: 'Apr', balance: 12480 },
  { month: 'May', balance: 13140 },
  { month: 'Jun', balance: 13950 },
]

const monthlyBudget = 5200

const Dashboard = () => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('finora-transactions', [])
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all')
  const [role, setRole] = useLocalStorage<'admin' | 'viewer'>('finora-role', 'admin')
  const [sort, setSort] = useState<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>(
    'date-desc',
  )
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('finora-theme', 'dark')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  useEffect(() => {
    if (transactions.length > 0) return
    setLoading(true)
    fetchTransactions()
      .then((data) => setTransactions(data))
      .finally(() => setLoading(false))
  }, [transactions.length, setTransactions])

  const {
    totalIncome,
    totalExpenses,
    totalBalance,
    spendingByCategory,
    highestSpending,
    monthlyComparison,
    filteredTransactions,
  } = useDashboardData({
    transactions,
    search,
    typeFilter,
    sort,
  })
  const currentMonthLabel = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    [],
  )


  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => [
      {
        ...transaction,
        id: `t${prev.length + 1}`,
      },
      ...prev,
    ])
  }

  const handleUpdateTransaction = (id: string, updates: Omit<Transaction, 'id'>) => {
    setTransactions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    )
  }

  const escapeCsvValue = (value: string | number) => {
    const stringValue = String(value)
    if (/[",\n]/.test(stringValue)) {
      return `"${stringValue.replace(/"/g, '""')}"`
    }
    return stringValue
  }

  const handleExport = (format: 'csv' | 'json') => {
    const payload =
      format === 'json'
        ? JSON.stringify(transactions, null, 2)
        : [
            'id,date,amount,category,type',
            ...transactions.map((item) =>
              [
                escapeCsvValue(item.id),
                escapeCsvValue(item.date),
                escapeCsvValue(item.amount),
                escapeCsvValue(item.category),
                escapeCsvValue(item.type),
              ].join(','),
            ),
          ].join('\n')

    const blob = new Blob([payload], {
      type: format === 'json' ? 'application/json' : 'text/csv',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `transactions.${format}`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen px-2 py-6 text-slate-900 dark:text-slate-100 sm:px-4 sm:py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:gap-8">
        <div className="fade-in flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-700 dark:text-indigo-300">
              Finora dashboard
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
              {currentMonthLabel}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className="rounded-full border border-slate-300 bg-white/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-800 shadow-sm transition hover:-translate-y-0.5 sm:px-4 sm:py-2 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-300"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <span className="rounded-full border border-emerald-500 bg-emerald-200 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-900 shadow-sm sm:px-4 sm:py-2 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
              On track
            </span>
            <span className="hidden rounded-full border border-slate-300 bg-white/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-800 sm:inline-block sm:px-4 sm:py-2 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-300">
              Updated moments ago
            </span>
          </div>
        </div>

        <header className="fade-in rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-[0_8px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm sm:rounded-3xl sm:p-6 dark:border-slate-800/60 dark:bg-slate-900/80 dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                Finance overview
              </p>
              <h1 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl md:text-4xl dark:text-white">
                Cashflow command center
              </h1>
              <p className="mt-3 max-w-xl text-sm text-slate-600 dark:text-slate-300">
                Track your cash flow, monitor spending categories, and keep every
                transaction aligned with your monthly goals.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <div className="flex flex-wrap items-center justify-start gap-3 sm:justify-end">
                <RoleToggle role={role} onChange={setRole} />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3 py-1.5 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 backdrop-blur-sm sm:px-4 sm:py-2 sm:text-right dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-300">
                Status: {role === 'admin' ? 'Full access' : 'Read only'}
              </div>
            </div>
          </div>
          <DashboardCards
            totalBalance={totalBalance}
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
          />
        </header>

        <div className="fade-in-2 grid gap-6 lg:grid-cols-[1.35fr_0.95fr]">
          <Charts
            balanceTrend={balanceTrend}
            spendingByCategory={spendingByCategory}
            totalExpenses={totalExpenses}
          />
          <div className="flex flex-col gap-6">
            <Insights
              highestSpending={highestSpending}
              monthlyComparison={monthlyComparison}
              monthlyBudget={monthlyBudget}
            />
            <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-[0_8px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.18)] sm:rounded-3xl sm:p-6 dark:border-slate-800/60 dark:bg-slate-900/80 dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                Quick goals
              </p>
              <div className="mt-4 space-y-4 text-sm text-slate-700 dark:text-slate-300">
                <div>
                  <div className="flex items-center justify-between">
                    <span>Emergency fund</span>
                    <span className="font-semibold text-slate-900 dark:text-white">72%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-full w-[72%] rounded-full bg-emerald-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span>Investments</span>
                    <span className="font-semibold text-slate-900 dark:text-white">58%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-full w-[58%] rounded-full bg-indigo-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="fade-in-3">
          <TransactionsTable
            transactions={filteredTransactions}
            role={role}
            search={search}
            typeFilter={typeFilter}
            sort={sort}
            loading={loading}
            onSearchChange={setSearch}
            onTypeChange={setTypeFilter}
            onSortChange={setSort}
            onAddTransaction={handleAddTransaction}
            onUpdateTransaction={handleUpdateTransaction}
            onExport={handleExport}
          />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
