"use client"

import { SummaryCards } from "@/components/summary-cards"
import { RecentTransactions } from "@/components/recent-transactions"
import { useTransactions } from "@/hooks/use-transactions"

export default function DashboardPage() {
  const { transactions, totals } = useTransactions()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-balance">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your financial activity
        </p>
      </div>

      <SummaryCards
        totalIncome={totals.totalIncome}
        totalExpenses={totals.totalExpenses}
        profitLoss={totals.profitLoss}
        balance={totals.balance}
      />

      <RecentTransactions transactions={transactions} />
    </div>
  )
}
