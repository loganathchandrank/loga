import useSWR from "swr"
import {
  getTransactions,
  addTransaction as addTx,
  updateTransaction as updateTx,
  deleteTransaction as deleteTx,
  calculateTotals,
  type Transaction,
} from "@/lib/transactions"

export function useTransactions() {
  const { data: transactions = [], mutate } = useSWR<Transaction[]>(
    "transactions",
    () => getTransactions(),
    {
      fallbackData: [],
      revalidateOnFocus: false,
    }
  )

  const addTransaction = async (transaction: Omit<Transaction, "id">) => {
    const newTx = addTx(transaction)
    await mutate()
    return newTx
  }

  const updateTransaction = async (id: string, updates: Partial<Omit<Transaction, "id">>) => {
    const updated = updateTx(id, updates)
    await mutate()
    return updated
  }

  const deleteTransaction = async (id: string) => {
    const deleted = deleteTx(id)
    await mutate()
    return deleted
  }

  const totals = calculateTotals(transactions)

  return {
    transactions,
    totals,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    refresh: mutate,
  }
}
