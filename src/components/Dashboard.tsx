import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Transaction } from "@/types/transaction";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
interface DashboardProps {
  expenses: Transaction[];
  onDeleteAll: () => void;
  isLoading?: boolean;
}
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  TrendingUp,
  Trash2,
} from "lucide-react";

const DashboardSkeleton = () => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-10 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mb-4">
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="text-center p-4">
                <Skeleton className="h-4 w-32 mx-auto mb-2" />
                <Skeleton className="h-8 w-24 mx-auto" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const Dashboard = ({
  expenses,
  onDeleteAll,
  isLoading = false,
}: DashboardProps) => {
  const totalIncome = expenses
    .filter((expense) => expense.type === "income")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const totalExpense = expenses
    .filter((expense) => expense.type === "expense")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const balance = totalIncome - totalExpense;

  const count = expenses.length;

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <TooltipProvider>
      <div className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
            <CardHeader className="flex items-center">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Wallet className="h-5 w-5 opacity-80 cursor-help" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Total balance (Income - Expenses)</p>
                </TooltipContent>
              </Tooltip>
              <CardTitle className="text-sm font-medium">Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-semibold">₹{balance}</p>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardHeader className="flex items-center">
              <Tooltip>
                <TooltipTrigger asChild>
                  <ArrowUpRight className="h-5 w-5 opacity-80 cursor-help text-green-500" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Total income received</p>
                </TooltipContent>
              </Tooltip>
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
              <Tooltip>
                <TooltipTrigger asChild>
                  <ArrowDownRight className="h-5 w-5 opacity-80 cursor-help text-red-400" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Total money spent</p>
                </TooltipContent>
              </Tooltip>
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
              <Tooltip>
                <TooltipTrigger asChild>
                  <TrendingUp className="h-5 w-5 opacity-80 cursor-help text-purple-400" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Percentage of income saved</p>
                </TooltipContent>
              </Tooltip>
              <CardTitle className="text-sm font-medium">
                Savings Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-semibold text-purple-400">
                {totalIncome > 0 ? (balance / totalIncome) * 100 : 0}%
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  );
};
export default Dashboard;
