import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Transaction } from "@/types/transaction";
interface DashboardProps {
  expenses: Transaction[];
  onDeleteAll: () => void;
}
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  TrendingUp,
  Trash2,
} from "lucide-react";

const Dashboard = ({ expenses, onDeleteAll }: DashboardProps) => {
  const totalIncome = expenses
    .filter((expense) => expense.type === "income")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const totalExpense = expenses
    .filter((expense) => expense.type === "expense")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const balance = totalIncome - totalExpense;

  const count = expenses.length;

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
          <CardHeader className="flex items-center">
            <Wallet className="h-5 w-5 opacity-80" />
            <CardTitle className="text-sm font-medium">Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold">₹{balance}</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="flex items-center">
            <ArrowUpRight className="h-5 w-5 opacity-80 text-green-500" />
            <CardTitle className="text-sm font-medium">Income</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold text-green-500">
              ₹{totalIncome}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="flex items-center">
            <ArrowDownRight className="h-5 w-5 opacity-80 text-red-400" />
            <CardTitle className="text-sm font-medium">Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold text-red-400">
              ₹{totalExpense}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="flex items-center">
            <TrendingUp className="h-5 w-5 opacity-80 text-purple-400" />
            <CardTitle className="text-sm font-medium">Savings Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold text-purple-400">
              {totalIncome > 0 ? (balance / totalIncome) * 100 : 0}%
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
export default Dashboard;
