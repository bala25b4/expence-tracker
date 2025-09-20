"use client"

import { useState } from "react"
import { ExpenseDashboard } from "@/components/expense-dashboard"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export interface Expense {
  id: string
  amount: number
  description: string
  category: string
  date: string
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: "1",
      amount: 45.99,
      description: "Grocery shopping",
      category: "Food",
      date: "2024-01-15",
    },
    {
      id: "2",
      amount: 12.5,
      description: "Coffee",
      category: "Food",
      date: "2024-01-14",
    },
    {
      id: "3",
      amount: 89.0,
      description: "Gas bill",
      category: "Utilities",
      date: "2024-01-13",
    },
    {
      id: "4",
      amount: 25.0,
      description: "Movie tickets",
      category: "Entertainment",
      date: "2024-01-12",
    },
  ])

  const [activeView, setActiveView] = useState<"dashboard" | "expenses" | "add">("dashboard")
  const [showAddForm, setShowAddForm] = useState(false)

  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
    }
    setExpenses((prev) => [newExpense, ...prev])
    setShowAddForm(false)
    setActiveView("dashboard")
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                {activeView === "dashboard" && "Dashboard"}
                {activeView === "expenses" && "All Expenses"}
                {activeView === "add" && "Add Expense"}
              </h1>
              <p className="text-muted-foreground mt-1">
                {activeView === "dashboard" && "Track your spending and manage your budget"}
                {activeView === "expenses" && "View and manage all your expenses"}
                {activeView === "add" && "Add a new expense to your tracker"}
              </p>
            </div>

            {activeView !== "add" && (
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Expense
              </Button>
            )}
          </div>

          {showAddForm && (
            <div className="mb-8">
              <ExpenseForm onSubmit={addExpense} onCancel={() => setShowAddForm(false)} />
            </div>
          )}

          {activeView === "dashboard" && !showAddForm && <ExpenseDashboard expenses={expenses} />}

          {activeView === "expenses" && !showAddForm && <ExpenseList expenses={expenses} onDelete={deleteExpense} />}

          {activeView === "add" && <ExpenseForm onSubmit={addExpense} onCancel={() => setActiveView("dashboard")} />}
        </div>
      </main>
    </div>
  )
}
