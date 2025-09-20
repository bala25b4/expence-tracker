import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Expense } from "@/app/page"

interface RecentExpensesProps {
  expenses: Expense[]
}

const categoryColors: Record<string, string> = {
  Food: "bg-emerald-100 text-emerald-800",
  Transportation: "bg-blue-100 text-blue-800",
  Entertainment: "bg-purple-100 text-purple-800",
  Utilities: "bg-orange-100 text-orange-800",
  Healthcare: "bg-red-100 text-red-800",
  Shopping: "bg-pink-100 text-pink-800",
  Education: "bg-indigo-100 text-indigo-800",
  Travel: "bg-teal-100 text-teal-800",
  Other: "bg-gray-100 text-gray-800",
}

export function RecentExpenses({ expenses }: RecentExpensesProps) {
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">Recent Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedExpenses.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">No recent expenses</p>
          ) : (
            sortedExpenses.map((expense) => (
              <div key={expense.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">{expense.description}</h4>
                    <Badge variant="secondary" className={categoryColors[expense.category] || categoryColors.Other}>
                      {expense.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{new Date(expense.date).toLocaleDateString()}</p>
                </div>
                <span className="font-semibold text-foreground">${expense.amount.toFixed(2)}</span>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
