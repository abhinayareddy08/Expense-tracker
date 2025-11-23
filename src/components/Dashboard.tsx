import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Button } from "./ui/button";
import type { Transaction } from "@/types/transaction";
interface DashboardProps {
  expenses: Transaction[];
  onDeleteAll: () => void;
}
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
      <Card className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-1">
            <ArrowUpRight size={24} />
            Balance
          </CardTitle>
          <CardDescription></CardDescription>
          <CardAction>
            {expenses.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button className="bg-[#9c55ff] border border-red-100 text-white-400">
                    <Trash2 />
                    Clear All
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogPortal>
                  <AlertDialogOverlay />
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will permanently delete "All" expenses. This action
                        cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => onDeleteAll()}
                        className="bg-red-500 hover:bg-red-600"
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialogPortal>
              </AlertDialog>
            )}
          </CardAction>
        </CardHeader>
        <div className="space-2">
          <CardContent>
            <p> ₹{balance}</p>
          </CardContent>
          <CardFooter className="text-sm">
            <p>
              {count} {count === 1 ? "transaction" : "transactions"}
            </p>
          </CardFooter>
        </div>
      </Card>
    </div>
  );
};
export default Dashboard;
