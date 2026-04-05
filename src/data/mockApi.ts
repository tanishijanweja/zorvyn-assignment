import type { Transaction } from '../types'

const initialTransactions: Transaction[] = [
  { id: 't1', date: '2024-01-05', amount: 4200, category: 'Salary', type: 'income' },
  { id: 't2', date: '2024-01-07', amount: 220, category: 'Groceries', type: 'expense' },
  { id: 't3', date: '2024-01-10', amount: 120, category: 'Utilities', type: 'expense' },
  { id: 't4', date: '2024-01-12', amount: 460, category: 'Freelance', type: 'income' },
  { id: 't5', date: '2024-01-15', amount: 320, category: 'Transport', type: 'expense' },
  { id: 't6', date: '2024-01-18', amount: 980, category: 'Investments', type: 'income' },
  { id: 't7', date: '2024-01-20', amount: 260, category: 'Dining', type: 'expense' },
  { id: 't8', date: '2024-01-24', amount: 140, category: 'Health', type: 'expense' },
  { id: 't9', date: '2024-02-02', amount: 4200, category: 'Salary', type: 'income' },
  { id: 't10', date: '2024-02-06', amount: 340, category: 'Groceries', type: 'expense' },
  { id: 't11', date: '2024-02-09', amount: 180, category: 'Subscriptions', type: 'expense' },
  { id: 't12', date: '2024-02-14', amount: 520, category: 'Freelance', type: 'income' },
  { id: 't13', date: '2024-02-19', amount: 290, category: 'Transport', type: 'expense' },
  { id: 't14', date: '2024-02-22', amount: 210, category: 'Dining', type: 'expense' },
  { id: 't15', date: '2024-03-01', amount: 4200, category: 'Salary', type: 'income' },
  { id: 't16', date: '2024-03-04', amount: 260, category: 'Groceries', type: 'expense' },
  { id: 't17', date: '2024-03-11', amount: 150, category: 'Utilities', type: 'expense' },
  { id: 't18', date: '2024-03-16', amount: 780, category: 'Investments', type: 'income' },
  { id: 't19', date: '2024-03-20', amount: 310, category: 'Dining', type: 'expense' },
  { id: 't20', date: '2024-03-24', amount: 200, category: 'Health', type: 'expense' },
]

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const fetchTransactions = async () => {
  await delay(400)
  return initialTransactions
}
