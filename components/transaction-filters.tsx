"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { type TransactionType, type Category, categoryLabels } from "@/lib/transactions"
import { X } from "lucide-react"

interface Filters {
  startDate: string
  endDate: string
  category: Category | "all"
  type: TransactionType | "all"
}

interface TransactionFiltersProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
}

export function TransactionFilters({ filters, onFiltersChange }: TransactionFiltersProps) {
  const categories: (Category | "all")[] = ["all", "salary", "food", "transport", "bills", "shopping", "other"]

  const clearFilters = () => {
    onFiltersChange({
      startDate: "",
      endDate: "",
      category: "all",
      type: "all",
    })
  }

  const hasActiveFilters = filters.startDate || filters.endDate || filters.category !== "all" || filters.type !== "all"

  return (
    <Card className="border-border/50">
      <CardContent className="pt-6">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-[150px] space-y-2">
            <Label htmlFor="startDate" className="text-sm">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              value={filters.startDate}
              onChange={(e) => onFiltersChange({ ...filters, startDate: e.target.value })}
            />
          </div>

          <div className="flex-1 min-w-[150px] space-y-2">
            <Label htmlFor="endDate" className="text-sm">End Date</Label>
            <Input
              id="endDate"
              type="date"
              value={filters.endDate}
              onChange={(e) => onFiltersChange({ ...filters, endDate: e.target.value })}
            />
          </div>

          <div className="flex-1 min-w-[150px] space-y-2">
            <Label htmlFor="category" className="text-sm">Category</Label>
            <Select
              value={filters.category}
              onValueChange={(v) => onFiltersChange({ ...filters, category: v as Category | "all" })}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : categoryLabels[cat]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 min-w-[150px] space-y-2">
            <Label htmlFor="type" className="text-sm">Type</Label>
            <Select
              value={filters.type}
              onValueChange={(v) => onFiltersChange({ ...filters, type: v as TransactionType | "all" })}
            >
              <SelectTrigger id="type">
                <SelectValue placeholder="All types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {hasActiveFilters && (
            <Button variant="outline" size="icon" onClick={clearFilters}>
              <X className="h-4 w-4" />
              <span className="sr-only">Clear filters</span>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export function applyFilters(transactions: any[], filters: Filters) {
  return transactions.filter((t) => {
    if (filters.startDate && t.date < filters.startDate) return false
    if (filters.endDate && t.date > filters.endDate) return false
    if (filters.category !== "all" && t.category !== filters.category) return false
    if (filters.type !== "all" && t.type !== filters.type) return false
    return true
  })
}
