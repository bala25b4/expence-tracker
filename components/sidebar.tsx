"use client"

import { cn } from "@/lib/utils"
import { BarChart3, CreditCard, Home, Plus } from "lucide-react"

interface SidebarProps {
  activeView: "dashboard" | "expenses" | "add"
  onViewChange: (view: "dashboard" | "expenses" | "add") => void
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const menuItems = [
    {
      id: "dashboard" as const,
      label: "Dashboard",
      icon: Home,
    },
    {
      id: "expenses" as const,
      label: "All Expenses",
      icon: CreditCard,
    },
    {
      id: "add" as const,
      label: "Add Expense",
      icon: Plus,
    },
  ]

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-primary-foreground" />
          </div>
          <h2 className="text-xl font-bold text-sidebar-foreground">ExpenseTracker</h2>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors",
                  activeView === item.id
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
