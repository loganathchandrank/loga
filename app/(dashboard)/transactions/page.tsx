"use client"

import { useState, useMemo } from "react"
import { TransactionsTable } from "@/components/transactions-table"
import { TransactionFilters, applyFilters } from "@/components/transaction-filters"
import { useTransactions } from "@/hooks/use-transactions"
import { type TransactionType, type Category } from "@/lib/transactions"

interface Filters {
  startDate: string
  endDate: string
  category: Category | "all"
  type: TransactionType | "all"
}

export default function TransactionsPage() {
  const { transactions } = useTransactions()
  const [filters, setFilters] = useState<Filters>({
    startDate: "",
    endDate: "",
    category: "all",
    type: "all",
  })

  const filteredTransactions = useMemo(() => {
    const filtered = applyFilters(transactions, filters)
    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [transactions, filters])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-balance">Transactions</h1>
        <p className="text-muted-foreground">
          View and manage all your transactions
        </p>
      </div>

      <TransactionFilters filters={filters} onFiltersChange={setFilters} />
      
      <TransactionsTable transactions={filteredTransactions} />
    </div>
  )
}
