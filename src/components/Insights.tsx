import { ArrowDown, ArrowUp, Sparkles } from 'lucide-react'

type InsightsProps = {
  highestSpending: { category: string; value: number }
  monthlyComparison: { current: number; previous: number; diff: number }
  monthlyBudget: number
}

const Insights = ({ highestSpending, monthlyComparison, monthlyBudget }: InsightsProps) => {
  const trendUp = monthlyComparison.diff >= 0
  const diffLabel = `${Math.abs(monthlyComparison.diff).toFixed(1)}%`
  const budgetRemaining = monthlyBudget - monthlyComparison.current
  const budgetProgress = Math.min((monthlyComparison.current / monthlyBudget) * 100, 100)
  const hasSpending = highestSpending.value > 0
  const hasMonthlyData = monthlyComparison.current > 0 || monthlyComparison.previous > 0

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.18)] dark:border-slate-800/60 dark:bg-slate-900/80 dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          Insights
        </p>
        <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">What stands out</h2>
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 dark:border-indigo-500/20 dark:bg-indigo-500/10">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 dark:text-indigo-200">
              Highest spend
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
              {hasSpending ? highestSpending.category : 'No spending yet'}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {hasSpending ? `$${highestSpending.value.toLocaleString()} this quarter` : 'Add expenses to unlock insights.'}
            </p>
          </div>
          <Sparkles className="h-6 w-6 text-indigo-500 dark:text-indigo-200" />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/60 bg-slate-50/80 p-4 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/60">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Monthly comparison
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
              ${monthlyComparison.current.toLocaleString()}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Prev month: ${monthlyComparison.previous.toLocaleString()}
            </p>
          </div>
          {hasMonthlyData ? (
            <span
              className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                trendUp
                  ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-200'
                  : 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-200'
              }`}
            >
              {trendUp ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
              {diffLabel}
            </span>
          ) : (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
              No data yet
            </span>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/60 bg-slate-50/80 p-4 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/60">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          Budget usage
        </p>
        <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
          ${budgetRemaining.toLocaleString()} remaining
        </p>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-full rounded-full bg-indigo-500"
            style={{ width: `${budgetProgress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
          ${monthlyBudget.toLocaleString()} budget
        </p>
      </div>
    </div>
  )
}

export default Insights
