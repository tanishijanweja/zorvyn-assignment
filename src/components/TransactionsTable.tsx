import { useMemo, useState } from 'react'
import { Plus, Search } from 'lucide-react'
import type { Transaction } from '../types'

type TransactionsTableProps = {
  transactions: Transaction[]
  role: 'admin' | 'viewer'
  search: string
  typeFilter: 'all' | 'income' | 'expense'
  sort: 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'
  loading: boolean
  onSearchChange: (value: string) => void
  onTypeChange: (value: 'all' | 'income' | 'expense') => void
  onSortChange: (value: 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc') => void
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void
  onUpdateTransaction: (id: string, transaction: Omit<Transaction, 'id'>) => void
  onExport: (format: 'csv' | 'json') => void
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)

const TransactionsTable = ({
  transactions,
  role,
  search,
  typeFilter,
  sort,
  loading,
  onSearchChange,
  onTypeChange,
  onSortChange,
  onAddTransaction,
  onUpdateTransaction,
  onExport,
}: TransactionsTableProps) => {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formState, setFormState] = useState({
    date: '',
    amount: '',
    category: '',
    type: 'expense' as Transaction['type'],
  })

  const canSubmit = useMemo(() => {
    return (
      formState.date.trim().length > 0 &&
      formState.amount.trim().length > 0 &&
      formState.category.trim().length > 0
    )
  }, [formState])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSubmit) return

    const payload = {
      date: formState.date,
      amount: Number(formState.amount),
      category: formState.category,
      type: formState.type,
    }

    if (editingId) {
      onUpdateTransaction(editingId, payload)
      setEditingId(null)
    } else {
      onAddTransaction(payload)
    }

    setFormState({ date: '', amount: '', category: '', type: 'expense' })
    setShowForm(false)
  }

  const handleEdit = (transaction: Transaction) => {
    setEditingId(transaction.id)
    setFormState({
      date: transaction.date,
      amount: String(transaction.amount),
      category: transaction.category,
      type: transaction.type,
    })
    setShowForm(true)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setFormState({ date: '', amount: '', category: '', type: 'expense' })
    setShowForm(false)
  }

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.18)] dark:border-slate-800/60 dark:bg-slate-900/80 dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Transactions
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">Latest activity</h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onExport('csv')}
            className="rounded-full border border-slate-300 bg-slate-50/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700 transition hover:-translate-y-0.5 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-300"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => onExport('json')}
            className="rounded-full border border-slate-300 bg-slate-50/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700 transition hover:-translate-y-0.5 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-300"
          >
            Export JSON
          </button>
          {role === 'admin' && (
            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev)
                if (showForm) handleCancelEdit()
              }}
              className="flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:scale-[1.01] hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              <Plus className="h-4 w-4" />
              {editingId ? 'Edit transaction' : 'Add transaction'}
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative flex w-full items-center sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by category or date"
            className="w-full rounded-2xl border border-slate-200/80 bg-white/90 py-2 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-200"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value as TransactionsTableProps['sort'])}
            className="rounded-2xl border border-slate-200/80 bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 backdrop-blur-sm sm:px-4 dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-300"
          >
            <option value="date-desc">Newest</option>
            <option value="date-asc">Oldest</option>
            <option value="amount-desc">Amount high-low</option>
            <option value="amount-asc">Amount low-high</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 sm:gap-3">
        <button
          type="button"
          onClick={() => onTypeChange('all')}
          className={`rounded-full px-3 py-1.5 text-xs sm:px-4 sm:py-2 ${
            typeFilter === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:border-slate-700/70 dark:text-slate-300 dark:hover:border-slate-500'
          }`}
        >
          All
        </button>
        <button
          type="button"
          onClick={() => onTypeChange('income')}
          className={`rounded-full px-3 py-1.5 text-xs sm:px-4 sm:py-2 ${
            typeFilter === 'income'
              ? 'bg-emerald-600 text-white'
              : 'border border-slate-200 text-slate-500 hover:border-emerald-200 hover:text-emerald-600 dark:border-slate-700/70 dark:text-slate-300'
          }`}
        >
          Income
        </button>
        <button
          type="button"
          onClick={() => onTypeChange('expense')}
          className={`rounded-full px-3 py-1.5 text-xs sm:px-4 sm:py-2 ${
            typeFilter === 'expense'
              ? 'bg-rose-600 text-white'
              : 'border border-slate-200 text-slate-500 hover:border-rose-200 hover:text-rose-600 dark:border-slate-700/70 dark:text-slate-300'
          }`}
        >
          Expense
        </button>
      </div>

      {showForm && role === 'admin' && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 backdrop-blur-sm md:grid-cols-[1fr_1fr_1fr_1fr_auto] dark:border-slate-700/70 dark:bg-slate-800/80"
        >
            <input
              type="date"
              value={formState.date}
              onChange={(event) => setFormState((prev) => ({ ...prev, date: event.target.value }))}
              className="rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2 text-sm text-slate-700 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-200"
            />
            <input
              type="number"
              value={formState.amount}
              onChange={(event) => setFormState((prev) => ({ ...prev, amount: event.target.value }))}
              placeholder="Amount"
              className="rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2 text-sm text-slate-700 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-200"
            />
            <input
              type="text"
              value={formState.category}
              onChange={(event) => setFormState((prev) => ({ ...prev, category: event.target.value }))}
              placeholder="Category"
              className="rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2 text-sm text-slate-700 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-200"
            />
            <select
              value={formState.type}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  type: event.target.value as Transaction['type'],
                }))
              }
              className="rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2 text-sm text-slate-700 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-200"
            >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={!canSubmit}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:scale-[1.01] hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400 dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              {editingId ? 'Update' : 'Save'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="rounded-xl border border-slate-300 bg-slate-50/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-600 transition hover:text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-300"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[600px] overflow-hidden rounded-2xl border border-slate-200/80 backdrop-blur-sm dark:border-slate-700/70">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100/80 text-xs uppercase tracking-[0.2em] text-slate-500 backdrop-blur-sm dark:bg-slate-800/80 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr className="bg-white/95 backdrop-blur-sm dark:bg-slate-900/80">
                <td colSpan={4} className="px-4 py-6 text-center text-sm text-slate-600 dark:text-slate-300">
                  Loading transactions...
                </td>
              </tr>
            ) : transactions.length === 0 ? (
              <tr className="bg-white/95 backdrop-blur-sm dark:bg-slate-900/80">
                <td colSpan={4} className="px-4 py-6 text-center text-sm text-slate-600 dark:text-slate-300">
                  No transactions match your filters.
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="bg-white/95 backdrop-blur-sm transition hover:bg-indigo-50/60 dark:bg-slate-900/80 dark:hover:bg-slate-800/80"
                >
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {transaction.date}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                    {transaction.category}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                        transaction.type === 'income'
                          ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-200'
                          : 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-200'
                      }`}
                    >
                      {transaction.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900 dark:text-white">
                    <div className="flex items-center justify-end gap-3">
                      <span>{formatCurrency(transaction.amount)}</span>
                      {role === 'admin' && (
                        <button
                          type="button"
                          onClick={() => handleEdit(transaction)}
                          className="rounded-full border border-slate-300 bg-slate-50/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-300"
                        >
                          Edit
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default TransactionsTable
