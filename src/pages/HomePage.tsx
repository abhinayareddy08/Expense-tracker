import Dashboard from "@/components/Dashboard";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../components/ui/card";
import ExpenseCard from "@/components/ExpenseCard";
import ExpensesDisplay from "@/components/ExpensesDisplay";
import type { Transaction } from "@/types/transaction";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface HomePageProps {
  expenses: Transaction[];
  onAdd: (
    description: string,
    amount: string,
    type: "income" | "expense",
    category: string,
    date: Date
  ) => void;
  onDelete: (index: number) => void;
  onDeleteAll: () => void;
  isLoading?: boolean;
}

const HomePage = ({
  expenses,
  onAdd,
  onDelete,
  onDeleteAll,
  isLoading = false,
}: HomePageProps) => {
  // Calculate this month's data
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyIncome = expenses
    .filter((e) => {
      const expenseDate = new Date(e.date);
      return (
        e.type === "income" &&
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      );
    })
    .reduce((sum, e) => sum + e.amount, 0);

  const monthlyExpense = expenses
    .filter((e) => {
      const expenseDate = new Date(e.date);
      return (
        e.type === "expense" &&
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      );
    })
    .reduce((sum, e) => sum + e.amount, 0);

  const monthlyBalance = monthlyIncome - monthlyExpense;

  return (
    <div className="p-4 max-w-[1500px] mx-auto space-y-4">
      {/* Stats Cards - Full Width */}
      <Dashboard
        expenses={expenses}
        onDeleteAll={onDeleteAll}
        isLoading={isLoading}
      />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column - Add Transaction Form */}
        <div className="lg:col-span-1">
          <ExpenseCard onAdd={onAdd} />
        </div>

        {/* Right Column - This Month + Recent Transactions */}
        <div className="lg:col-span-2 space-y-4">
          {/* This Month Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span>This Month</span>
                <span className="text-sm font-normal text-gray-500">
                  {
                    expenses.filter((e) => {
                      const expenseDate = new Date(e.date);
                      return (
                        expenseDate.getMonth() === currentMonth &&
                        expenseDate.getFullYear() === currentYear
                      );
                    }).length
                  }{" "}
                  transactions
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Monthly Income</p>
                  <p className="text-xl font-semibold text-green-600">
                    ₹{monthlyIncome}
                  </p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Monthly Expenses</p>
                  <p className="text-xl font-semibold text-red-600">
                    ₹{monthlyExpense}
                  </p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Monthly Balance</p>
                  <p className="text-xl font-semibold text-purple-600">
                    ₹{monthlyBalance}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Recent Transactions</CardTitle>
                {expenses.length > 0 && (
                  <Link to="/transactions">
                    <Button variant="ghost" size="sm" className="gap-1">
                      View All
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {expenses.length === 0 ? (
                <p className="text-center text-gray-500 py-4">
                  No transactions yet
                </p>
              ) : (
                <ExpensesDisplay
                  expenses={expenses.slice(0, 3)}
                  onDelete={onDelete}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
