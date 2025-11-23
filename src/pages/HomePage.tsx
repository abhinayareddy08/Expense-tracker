import Dashboard from "@/components/Dashboard";
import { Card } from "../components/ui/card";
import ExpenseCard from "@/components/ExpenseCard";
import ExpensesDisplay from "@/components/ExpensesDisplay";
import type { Transaction } from "@/types/transaction";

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
  return (
    <Card className="p-2 sm:p-4">
      <Dashboard
        expenses={expenses}
        onDeleteAll={onDeleteAll}
        isLoading={isLoading}
      />
      <ExpenseCard onAdd={onAdd} />
      <ExpensesDisplay expenses={expenses} onDelete={onDelete} />
    </Card>
  );
};

export default HomePage;
