import Dashboard from "@/components/Dashboard";
import { Card } from "../components/ui/card";
import ExpenseCard from "@/components/ExpenseCard";
import ExpensesDisplay from "@/components/ExpensesDisplay";

interface HomePageProps {
  expenses: { description: string; amount: string }[];
  onAdd: (description: string, amount: string) => void;
  onDelete: (index: number) => void;
  onDeleteAll: () => void;
}

const HomePage = ({
  expenses,
  onAdd,
  onDelete,
  onDeleteAll,
}: HomePageProps) => {
  return (
    <Card className="p-4">
      <Dashboard expenses={expenses} onDeleteAll={onDeleteAll} />
      <ExpenseCard onAdd={onAdd} />
      <ExpensesDisplay expenses={expenses} onDelete={onDelete} />
    </Card>
  );
};

export default HomePage;
