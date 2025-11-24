import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Transaction } from "@/types/transaction";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  PieChart as PieChartIcon,
  DollarSign,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

interface AnalyticsPageProps {
  expenses: Transaction[];
}

const AnalyticsPage = ({ expenses }: AnalyticsPageProps) => {
  const totalIncome = expenses
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpense = expenses
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + e.amount, 0);

  const incomeCount = expenses.filter((e) => e.type === "income").length;
  const expenseCount = expenses.filter((e) => e.type === "expense").length;

  const avgIncome = incomeCount > 0 ? totalIncome / incomeCount : 0;
  const avgExpense = expenseCount > 0 ? totalExpense / expenseCount : 0;

  const expensesByCategory = expenses
    .filter((e) => e.type === "expense")
    .reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {} as Record<string, number>);

  const incomeByCategory = expenses
    .filter((e) => e.type === "income")
    .reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {} as Record<string, number>);

  const topExpenseCategory = Object.entries(expensesByCategory).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const topIncomeSource = Object.entries(incomeByCategory).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const pieChartData = Object.entries(expensesByCategory).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  const barChartData = Object.entries(expensesByCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, value]) => ({ name, value }));

  const getMonthlyData = () => {
    const monthlyData: Record<string, { income: number; expenses: number }> =
      {};

    expenses.forEach((e) => {
      const date = new Date(e.date);
      const monthYear = date.toLocaleDateString("default", {
        month: "short",
        year: "numeric",
      });

      if (!monthlyData[monthYear]) {
        monthlyData[monthYear] = { income: 0, expenses: 0 };
      }

      if (e.type === "income") {
        monthlyData[monthYear].income += e.amount;
      } else {
        monthlyData[monthYear].expenses += e.amount;
      }
    });

    return Object.entries(monthlyData).map(([month, data]) => ({
      month,
      Income: data.income,
      Expenses: data.expenses,
    }));
  };

  const lineChartData = getMonthlyData();

  const COLORS = [
    "#8B5CF6",
    "#EC4899",
    "#10B981",
    "#F59E0B",
    "#3B82F6",
    "#EF4444",
  ];

  return (
    <div className="p-4 max-w-[1500px] mx-auto space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Financial Analytics
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-gray-600">
              <DollarSign className="h-4 w-4" />
              Avg. Expense
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold text-red-500">
              ₹{avgExpense.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500">per transaction</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-gray-600">
              <DollarSign className="h-4 w-4" />
              Avg. Income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold text-green-500">
              ₹{avgIncome.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500">per transaction</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-gray-600">
              <TrendingDown className="h-4 w-4" />
              Top Expense Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-md">
              {topExpenseCategory ? topExpenseCategory[0] : "No data"}
            </p>
            {topExpenseCategory && (
              <p className="text-sm text-red-500">
                ₹{topExpenseCategory[1].toFixed(2)}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-gray-600">
              <TrendingUp className="h-4 w-4" />
              Top Income Source
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-md">
              {topIncomeSource ? topIncomeSource[0] : "No data"}
            </p>
            {topIncomeSource && (
              <p className="text-sm text-green-500">
                ₹{topIncomeSource[1].toFixed(2)}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Income vs Expenses Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          {lineChartData.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No data available for trend analysis
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="Expenses"
                  stroke="#EF4444"
                  strokeWidth={2}
                  dot={{ fill: "#EF4444" }}
                />
                <Line
                  type="monotone"
                  dataKey="Income"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ fill: "#10B981" }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5" />
              Expense Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            {pieChartData.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No expense data available
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name}: ${((percent || 0) * 100).toFixed(0)}%`
                    }
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Top Spending Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            {barChartData.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No expense data available
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barChartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={100} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;
