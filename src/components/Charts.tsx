import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

type ChartsProps = {
  balanceTrend: Array<{ month: string; balance: number }>
  spendingByCategory: Array<{ category: string; value: number }>
  totalExpenses: number
}

const chartColors = ['#6366f1', '#22c55e', '#f97316', '#0ea5e9', '#ef4444', '#a855f7']

const Charts = ({ balanceTrend, spendingByCategory, totalExpenses }: ChartsProps) => {
  const hasBalanceTrend = balanceTrend.length > 0
  const hasSpendingData = spendingByCategory.length > 0
  return (
    <div className="flex h-full flex-col gap-6">
      <div className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.18)] dark:border-slate-800/60 dark:bg-slate-900/80 dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Balance trend
            </p>
            <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
              Net worth growth
            </h2>
          </div>
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200">
            +12.4% MoM
          </span>
        </div>
        <div className="mt-6 h-60">
          {hasBalanceTrend ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={balanceTrend}>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Balance']}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 30px rgba(15, 23, 42, 0.15)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
           ) : (
            <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-600 dark:border-slate-700/70 dark:bg-slate-800/50 dark:text-slate-300">
              No balance trend data yet.
            </div>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.18)] dark:border-slate-800/60 dark:bg-slate-900/80 dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Spending split
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">Top categories</h2>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          ${totalExpenses.toLocaleString()} spent this quarter
        </p>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center">
          {hasSpendingData ? (
            <>
              <div className="h-56 w-full md:w-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={spendingByCategory}
                      dataKey="value"
                      nameKey="category"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                    >
                      {spendingByCategory.map((entry, index) => (
                        <Cell key={entry.category} fill={chartColors[index % chartColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Spend']}
                      contentStyle={{
                        borderRadius: 12,
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 10px 30px rgba(15, 23, 42, 0.15)',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-3 text-sm">
                {spendingByCategory.map((entry, index) => (
                  <div key={entry.category} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ background: chartColors[index % chartColors.length] }}
                      />
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {entry.category}
                      </span>
                    </div>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      ${entry.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex h-40 w-full items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-600 dark:border-slate-700/70 dark:bg-slate-800/50 dark:text-slate-300">
              No spending data to show.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Charts
