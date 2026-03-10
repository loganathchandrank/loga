"use client"

import { MonthlyChart } from "@/components/monthly-chart"
import { MonthlySummary } from "@/components/monthly-summary"
import { SummaryCards } from "@/components/summary-cards"
import { useTransactions } from "@/hooks/use-transactions"

export default function ReportsPage() {
  const { transactions, totals } = useTransactions()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-balance">Reports</h1>
        <p className="text-muted-foreground">
          Financial reports and analysis
        </p>
      </div>

      <SummaryCards
        totalIncome={totals.totalIncome}
        totalExpenses={totals.totalExpenses}
        profitLoss={totals.profitLoss}
        balance={totals.balance}
      />

      <MonthlyChart transactions={transactions} />
      
      <MonthlySummary transactions={transactions} />
    </div>
  )
}
