import { Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ExpensesDisplay = () => {
  return (
    <div className="p-4">
      <Card className="border-1 border-dashed border-[#AC47FF] flex items-center">
        <CardDescription>
          <Button
            className="bg-blue-50 border border-purple-300"
            variant="outline"
            size="icon"
          >
            <Wallet className="text-[#AC47FF]" />
          </Button>
        </CardDescription>
        <CardContent>
          <p>No expenses yet. Add your first expense to get started!</p>
        </CardContent>
      </Card>
    </div>
  );
};
export default ExpensesDisplay;
