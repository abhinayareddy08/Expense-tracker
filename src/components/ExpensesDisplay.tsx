import { Trash2, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription } from "@/components/ui/card";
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
import type { Transaction } from "@/types/transaction";
interface ExpensesDisplayProps {
  expenses: Transaction[];
  onDelete: (index: number) => void;
}
const ExpensesDisplay = ({ expenses, onDelete }: ExpensesDisplayProps) => {
  return (
    <div className="p-4">
      {expenses.length === 0 ? (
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
      ) : (
        <div className="flex flex-col gap-4">
          {expenses.map((item, index) => (
            <Card key={index} className="flex justify-between">
              <div className="flex items-center justify-between w-full p-4">
                <div>
                  <p
                    className={`text-sm ${
                      item.type === "income" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {item.type === "income" ? "Income" : "Expense"}
                  </p>
                  <p className="font-medium">{item.description}</p>
                  <p className="text-xs text-gray-500">{item.category}</p>
                  <p
                    className={`text-sm ${
                      item.type === "income" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {item.type === "income" ? "Income" : "Expense"}
                  </p>
                  <p
                    className={`text-sm text-gray-600 ${
                      item.type === "income" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {item.type === "income" ? "+" : "-"}₹ {item.amount}
                  </p>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      className="bg-red-50 border border-red-100 text-red-400"
                      variant="outline"
                    >
                      <Trash2 className="text-red-500" />
                      Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogPortal>
                    <AlertDialogOverlay />
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will permanently delete "{item.description}"
                          expense. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => onDelete(index)}
                          className="bg-red-500 hover:bg-red-600"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialogPortal>
                </AlertDialog>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
export default ExpensesDisplay;
