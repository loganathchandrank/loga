export type TransactionType = "income" | "expense"

export type Category = "salary" | "food" | "transport" | "bills" | "shopping" | "other"

export interface Transaction {
  id: string
  date: string
  type: TransactionType
  category: Category
  amount: number
  notes: string
}

const STORAGE_KEY = "finance-transactions"

export function getTransactions(): Transaction[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function saveTransactions(transactions: Transaction[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
}

export function addTransaction(transaction: Omit<Transaction, "id">): Transaction {
  const transactions = getTransactions()
  const newTransaction: Transaction = {
    ...transaction,
    id: crypto.randomUUID(),
  }
  transactions.push(newTransaction)
  saveTransactions(transactions)
  return newTransaction
}

export function updateTransaction(id: string, updates: Partial<Omit<Transaction, "id">>): Transaction | null {
  const transactions = getTransactions()
  const index = transactions.findIndex((t) => t.id === id)
  if (index === -1) return null
  transactions[index] = { ...transactions[index], ...updates }
  saveTransactions(transactions)
  return transactions[index]
}

export function deleteTransaction(id: string): boolean {
  const transactions = getTransactions()
  const filtered = transactions.filter((t) => t.id !== id)
  if (filtered.length === transactions.length) return false
  saveTransactions(filtered)
  return true
}

export function calculateTotals(transactions: Transaction[]) {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)
  
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)
  
  const profitLoss = totalIncome - totalExpenses
  const balance = totalIncome - totalExpenses

  return { totalIncome, totalExpenses, profitLoss, balance }
}

export function getMonthlyReport(transactions: Transaction[]) {
  const monthlyData: Record<string, { income: number; expenses: number }> = {}

  transactions.forEach((t) => {
    const month = t.date.substring(0, 7)
    if (!monthlyData[month]) {
      monthlyData[month] = { income: 0, expenses: 0 }
    }
    if (t.type === "income") {
      monthlyData[month].income += t.amount
    } else {
      monthlyData[month].expenses += t.amount
    }
  })

  return Object.entries(monthlyData)
    .map(([month, data]) => ({
      month,
      ...data,
      profitLoss: data.income - data.expenses,
    }))
    .sort((a, b) => b.month.localeCompare(a.month))
}

export const categoryLabels: Record<Category, string> = {
  salary: "Salary",
  food: "Food",
  transport: "Transport",
  bills: "Bills",
  shopping: "Shopping",
  other: "Other",
}
