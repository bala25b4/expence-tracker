"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2 } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseListProps {
  expenses: Expense[]
  onDelete: (id: string) => void
}

const categoryColors: Record<string, string> = {
  Food: "bg-emerald-100 text-emerald-800 hover:bg-emerald-200",
  Transportation: "bg-blue-100 text-blue-800 hover:bg-blue-200",
  Entertainment: "bg-purple-100 text-purple-800 hover:bg-purple-200",
  Utilities: "bg-orange-100 text-orange-800 hover:bg-orange-200",
  Healthcare: "bg-red-100 text-red-800 hover:bg-red-200",
  Shopping: "bg-pink-100 text-pink-800 hover:bg-pink-200",
  Education: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200",
  Travel: "bg-teal-100 text-teal-800 hover:bg-teal-200",
  Other: "bg-gray-100 text-gray-800 hover:bg-gray-200",
}

export function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">All Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedExpenses.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No expenses recorded yet.</p>
            </div>
          ) : (
            sortedExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium text-foreground">{expense.description}</h3>
                    <Badge variant="secondary" className={categoryColors[expense.category] || categoryColors.Other}>
                      {expense.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {new Date(expense.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-lg font-semibold text-foreground">${expense.amount.toFixed(2)}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(expense.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
