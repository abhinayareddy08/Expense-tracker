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
            <p className="text-sm sm:text-base">
              No transactions yet. Add your first transaction to get started!
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3 sm:gap-4">
          {expenses.map((item, index) => (
            <Card key={index} className="flex justify-between">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full p-3 sm:p-4 gap-3">
                <div className="flex-1">
                  <p className="font-medium text-sm sm:text-base">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-gray-500">{item.category}</p>
                    <span className="text-gray-300">•</span>
                    <p className="text-xs text-gray-400">
                      {new Date(item.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center self-end sm:self-center">
                  <p
                    className={`text-base sm:text-lg font-semibold ${
                      item.type === "income"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {item.type === "income" ? "+" : "-"}₹ {item.amount}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
export default ExpensesDisplay;
