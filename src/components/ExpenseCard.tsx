import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import FormFields from "./FormFields";
import { Button } from "@/components/ui/button";

const ExpenseCard = () => {
  return (
    <div className="p-4">
      <Card>
        <CardHeader className="border-b-2 p-4">
          <CardTitle>+ Add New Expense</CardTitle>
          <CardDescription>Enter Your Expense Details Below</CardDescription>
        </CardHeader>
        <CardContent>
          <FormFields />
        </CardContent>
        <CardFooter className="w-full">
          <Button className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
            +Add Expense
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ExpenseCard;
