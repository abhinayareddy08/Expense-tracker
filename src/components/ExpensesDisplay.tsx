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
    <div className="p-2 sm:p-4">
      {expenses.length === 0 ? (
        <Card className="border-1 border-dashed border-[#AC47FF] flex flex-col sm:flex-row items-center p-3 sm:p-0">
          <CardDescription className="p-2">
            <Button
              className="bg-blue-50 border border-purple-300"
              variant="outline"
              size="icon"
            >
              <Wallet className="text-[#AC47FF]" />
            </Button>
          </CardDescription>
          <CardContent className="text-center sm:text-left">
            <p className="text-sm sm:text-base">No transactions yet. Add your first transaction to get started!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3 sm:gap-4">
          {expenses.map((item, index) => (
            <Card key={index} className="flex justify-between">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full p-3 sm:p-4 gap-3 sm:gap-0">
                <div className="w-full sm:w-auto">
                  <p
                    className={`text-xs sm:text-sm font-medium ${
                      item.type === "income" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {item.type === "income" ? "Income" : "Expense"}
                  </p>
                  <p className="font-medium text-sm sm:text-base">{item.description}</p>
                  <p className="text-xs text-gray-500">{item.category}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(item.date).toLocaleDateString()}
                  </p>
                  <p
                    className={`text-sm sm:text-base font-semibold mt-1 ${
                      item.type === "income" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {item.type === "income" ? "+" : "-"}₹ {item.amount}
                  </p>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      className="bg-red-50 border border-red-100 text-red-400 w-full sm:w-auto text-sm"
                      variant="outline"
                      size="sm"
                    >
                      <Trash2 className="text-red-500 h-4 w-4 sm:mr-1" />
                      <span className="hidden sm:inline">Delete</span>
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
