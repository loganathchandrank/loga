"use client"

import { TransactionForm } from "@/components/transaction-form"

export default function AddTransactionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-balance">Add Transaction</h1>
        <p className="text-muted-foreground">
          Record a new income or expense
        </p>
      </div>

      <div className="max-w-2xl">
        <TransactionForm />
      </div>
    </div>
  )
}
