"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getMonthlyReport, type Transaction } from "@/lib/transactions"
import { cn } from "@/lib/utils"
import { useMemo } from "react"

interface MonthlySummaryProps {
  transactions: Transaction[]
}

export function MonthlySummary({ transactions }: MonthlySummaryProps) {
  const monthlyReport = useMemo(() => getMonthlyReport(transactions), [transactions])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatMonth = (monthStr: string) => {
    return new Date(monthStr + "-01").toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    })
  }

  if (monthlyReport.length === 0) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Monthly Summary</CardTitle>
          <CardDescription>Profit and loss breakdown by month</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            No data available. Add transactions to see the summary.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Monthly Summary</CardTitle>
        <CardDescription>Profit and loss breakdown by month</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Month</TableHead>
                <TableHead className="text-right">Income</TableHead>
                <TableHead className="text-right">Expenses</TableHead>
                <TableHead className="text-right">Profit/Loss</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {monthlyReport.map((item) => (
                <TableRow key={item.month}>
                  <TableCell className="font-medium">
                    {formatMonth(item.month)}
                  </TableCell>
                  <TableCell className="text-right text-success">
                    {formatCurrency(item.income)}
                  </TableCell>
                  <TableCell className="text-right text-destructive">
                    {formatCurrency(item.expenses)}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right font-semibold",
                      item.profitLoss >= 0 ? "text-success" : "text-destructive"
                    )}
                  >
                    {item.profitLoss >= 0 ? "+" : ""}
                    {formatCurrency(item.profitLoss)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={item.profitLoss >= 0 ? "default" : "destructive"}
                      className={cn(
                        item.profitLoss >= 0
                          ? "bg-success/10 text-success hover:bg-success/20"
                          : "bg-destructive/10 text-destructive hover:bg-destructive/20"
                      )}
                    >
                      {item.profitLoss >= 0 ? "Profit" : "Loss"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
