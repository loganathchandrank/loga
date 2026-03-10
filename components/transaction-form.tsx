"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useTransactions } from "@/hooks/use-transactions"
import { type Transaction, type TransactionType, type Category, categoryLabels } from "@/lib/transactions"
import { Spinner } from "@/components/ui/spinner"

interface TransactionFormProps {
  editTransaction?: Transaction | null
  onCancel?: () => void
}

export function TransactionForm({ editTransaction, onCancel }: TransactionFormProps) {
  const router = useRouter()
  const { addTransaction, updateTransaction } = useTransactions()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [type, setType] = useState<TransactionType>("expense")
  const [category, setCategory] = useState<Category>("other")
  const [amount, setAmount] = useState("")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    if (editTransaction) {
      setDate(editTransaction.date)
      setType(editTransaction.type)
      setCategory(editTransaction.category)
      setAmount(editTransaction.amount.toString())
      setNotes(editTransaction.notes)
    }
  }, [editTransaction])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || isNaN(Number(amount))) return

    setIsSubmitting(true)

    const transactionData = {
      date,
      type,
      category,
      amount: Number(amount),
      notes,
    }

    if (editTransaction) {
      await updateTransaction(editTransaction.id, transactionData)
      onCancel?.()
    } else {
      await addTransaction(transactionData)
      // Reset form
      setDate(new Date().toISOString().split("T")[0])
      setType("expense")
      setCategory("other")
      setAmount("")
      setNotes("")
      router.push("/transactions")
    }

    setIsSubmitting(false)
  }

  const categories: Category[] = ["salary", "food", "transport", "bills", "shopping", "other"]

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>{editTransaction ? "Edit Transaction" : "Add New Transaction"}</CardTitle>
        <CardDescription>
          {editTransaction
            ? "Update the transaction details below"
            : "Enter the details of your income or expense"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Transaction Type</Label>
              <Select value={type} onValueChange={(v) => setType(v as TransactionType)}>
                <SelectTrigger id="type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {categoryLabels[cat]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Add any additional notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex gap-3">
            <Button type="submit" disabled={isSubmitting} className="flex-1 sm:flex-none">
              {isSubmitting && <Spinner className="mr-2 h-4 w-4" />}
              {editTransaction ? "Update Transaction" : "Add Transaction"}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
