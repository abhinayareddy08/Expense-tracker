import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import FormFields from "./FormFields";

interface ExpenseCardProps {
  onAdd: (
    description: string,
    amount: string,
    type: "income" | "expense",
    category: string,
    date: Date
  ) => void;
}
const ExpenseCard = ({ onAdd }: ExpenseCardProps) => {
  return (
    <div className="p-4">
      <Card>
        <CardHeader className="border-b-2 p-4">
          <CardTitle>+ Add New Expense</CardTitle>
          <CardDescription>Enter Your Expense Details Below</CardDescription>
        </CardHeader>
        <CardContent>
          <FormFields onAdd={onAdd} />
        </CardContent>
      </Card>
    </div>
  );
};

export default ExpenseCard;
