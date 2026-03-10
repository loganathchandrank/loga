"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from "lucide-react"
import { cn } from "@/lib/utils"

interface SummaryCardsProps {
  totalIncome: number
  totalExpenses: number
  profitLoss: number
  balance: number
}

export function SummaryCards({ totalIncome, totalExpenses, profitLoss, balance }: SummaryCardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const cards = [
    {
      title: "Total Income",
      value: totalIncome,
      icon: TrendingUp,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Total Expenses",
      value: totalExpenses,
      icon: TrendingDown,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Net Profit/Loss",
      value: profitLoss,
      icon: PiggyBank,
      color: profitLoss >= 0 ? "text-success" : "text-destructive",
      bgColor: profitLoss >= 0 ? "bg-success/10" : "bg-destructive/10",
    },
    {
      title: "Current Balance",
      value: balance,
      icon: Wallet,
      color: balance >= 0 ? "text-success" : "text-destructive",
      bgColor: balance >= 0 ? "bg-success/10" : "bg-destructive/10",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title} className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={cn("rounded-lg p-2", card.bgColor)}>
              <card.icon className={cn("h-4 w-4", card.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <p className={cn("text-2xl font-bold", card.color)}>
              {formatCurrency(card.value)}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
