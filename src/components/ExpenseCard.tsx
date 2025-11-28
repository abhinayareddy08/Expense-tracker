import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import FormFields from "./FormFields";
import type { Transaction } from "@/types/transaction";

interface ExpenseCardProps {
  onAdd: (
    description: string,
    amount: string,
    type: "income" | "expense",
    category: string,
    date: Date
  ) => void;
  initialData?: Transaction;
}
const ExpenseCard = ({ onAdd, initialData }: ExpenseCardProps) => {
  return (
    <div className="p-2 sm:p-4">
      <Card>
        <CardHeader className="border-b-2 p-3 sm:p-4">
          <CardTitle className="text-lg sm:text-xl">+ Add New Transaction</CardTitle>
          <CardDescription className="text-sm">Enter Your Transaction Details Below</CardDescription>
        </CardHeader>
        <CardContent className="p-2 sm:p-6">
          <FormFields onAdd={onAdd} initialData={initialData} />
        </CardContent>
      </Card>
    </div>
  );
};

export default ExpenseCard;
