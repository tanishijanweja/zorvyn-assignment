import { useMemo } from 'react'
import type { Transaction, TransactionType } from '../types'

type SortOption = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'

export const useDashboardData = ({
  transactions,
  search,
  typeFilter,
  sort,
}: {
  transactions: Transaction[]
  search: string
  typeFilter: 'all' | TransactionType
  sort: SortOption
}) => {
  const totalIncome = useMemo(
    () =>
      transactions
        .filter((item) => item.type === 'income')
        .reduce((sum, item) => sum + item.amount, 0),
    [transactions],
  )

  const totalExpenses = useMemo(
    () =>
      transactions
        .filter((item) => item.type === 'expense')
        .reduce((sum, item) => sum + item.amount, 0),
    [transactions],
  )

  const totalBalance = totalIncome - totalExpenses

  const spendingByCategory = useMemo(() => {
    const summary = transactions
      .filter((item) => item.type === 'expense')
      .reduce<Record<string, number>>((acc, item) => {
        acc[item.category] = (acc[item.category] ?? 0) + item.amount
        return acc
      }, {})

    return Object.entries(summary).map(([category, value]) => ({
      category,
      value,
    }))
  }, [transactions])

  const highestSpending = useMemo(() => {
    if (spendingByCategory.length === 0) {
      return { category: 'No spending yet', value: 0 }
    }

    return spendingByCategory.reduce((max, item) => (item.value > max.value ? item : max))
  }, [spendingByCategory])

  const monthlyComparison = useMemo(() => {
    const totals = transactions.reduce<Record<string, number>>((acc, item) => {
      if (item.type === 'expense') {
        const month = item.date.slice(0, 7)
        acc[month] = (acc[month] ?? 0) + item.amount
      }
      return acc
    }, {})

    const months = Object.keys(totals).sort()
    const current = months[months.length - 1]
    const previous = months[months.length - 2]
    const currentValue = current ? totals[current] : 0
    const previousValue = previous ? totals[previous] : 0
    const diff = previousValue === 0 ? 0 : ((currentValue - previousValue) / previousValue) * 100

    return {
      current: currentValue,
      previous: previousValue,
      diff,
    }
  }, [transactions])

  const filteredTransactions = useMemo(() => {
    const searchValue = search.toLowerCase()
    const matches = transactions.filter((item) => {
      const matchesSearch =
        item.category.toLowerCase().includes(searchValue) ||
        item.date.toLowerCase().includes(searchValue)

      const matchesType = typeFilter === 'all' || item.type === typeFilter

      return matchesSearch && matchesType
    })
    const sorted = [...matches]
    sorted.sort((a, b) => {
      if (sort === 'date-asc') return a.date.localeCompare(b.date)
      if (sort === 'date-desc') return b.date.localeCompare(a.date)
      if (sort === 'amount-asc') return a.amount - b.amount
      return b.amount - a.amount
    })
    return sorted
  }, [transactions, search, typeFilter, sort])

  return {
    totalIncome,
    totalExpenses,
    totalBalance,
    spendingByCategory,
    highestSpending,
    monthlyComparison,
    filteredTransactions,
  }
}
