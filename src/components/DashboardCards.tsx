import type { ReactNode } from 'react'
import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react'

type DashboardCardsProps = {
  totalBalance: number
  totalIncome: number
  totalExpenses: number
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)

const Card = ({
  title,
  value,
  icon,
  accent,
}: {
  title: string
  value: string
  icon: ReactNode
  accent: string
}) => (
  <div className="group flex flex-1 flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-[0_8px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.18)] dark:border-slate-800/60 dark:bg-slate-900/80 dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
    <div className="flex items-center justify-between">
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
        {title}
      </span>
      <span className={`rounded-full p-2 transition group-hover:scale-105 ${accent}`}>{icon}</span>
    </div>
    <div>
      <p className="text-2xl font-semibold text-slate-900 dark:text-white md:text-3xl">{value}</p>
      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">Updated just now</p>
    </div>
  </div>
)

const DashboardCards = ({ totalBalance, totalIncome, totalExpenses }: DashboardCardsProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card
        title="Total Balance"
        value={formatCurrency(totalBalance)}
        icon={<Wallet className="h-5 w-5 text-white" />}
        accent="bg-indigo-500 dark:bg-indigo-600"
      />
      <Card
        title="Total Income"
        value={formatCurrency(totalIncome)}
        icon={<ArrowUpRight className="h-5 w-5 text-white" />}
        accent="bg-emerald-500 dark:bg-emerald-600"
      />
      <Card
        title="Total Expenses"
        value={formatCurrency(totalExpenses)}
        icon={<ArrowDownRight className="h-5 w-5 text-white" />}
        accent="bg-rose-500 dark:bg-rose-600"
      />
    </div>
  )
}

export default DashboardCards
