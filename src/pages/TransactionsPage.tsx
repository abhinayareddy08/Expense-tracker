import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Categories } from "@/types/categories";

interface TransactionsPageProps {
  expenses: Transaction[];
  onDeleteAll: () => void;
}

const TransactionsPage = ({ expenses, onDeleteAll }: TransactionsPageProps) => {
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  return (
    <div className="p-4 max-w-[1500px] mx-auto">
      <Card>
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">All Transactions</h1>

            {expenses.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button className="bg-red-500 hover:bg-red-600">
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
          </div>
          <div className="flex items-center gap-4">
            <Input
              type="text"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-sm"
            />

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Transactions</SelectItem>
                <SelectItem value="income">Income Only</SelectItem>
                <SelectItem value="expense">Expense Only</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {Categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>
      <div className="mt-4">
        {expenses.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No transactions yet. Add your first transaction!
          </p>
        ) : (
          <div className="space-y-2">
            {expenses
              .filter((expense) => {
                if (filterType !== "all" && expense.type !== filterType) {
                  return false;
                }
                if (
                  filterCategory !== "all" &&
                  expense.category !== filterCategory
                ) {
                  return false;
                }
                if (searchQuery) {
                  const query = searchQuery.toLowerCase();
                  return (
                    expense.description.toLowerCase().includes(query) ||
                    expense.category.toLowerCase().includes(query)
                  );
                }

                return true;
              })
              .map((expense, index) => (
                <Card key={index} className="p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{expense.description}</p>
                      <p className="text-xs text-gray-500">
                        {expense.category}
                      </p>
                      <p
                        className={`text-sm ${
                          expense.type === "income"
                            ? "text-green-500"
                            : "text-red-500"
                        }`}
                      >
                        {expense.type === "income" ? "Income" : "Expense"}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(expense.date).toLocaleDateString()}
                      </p>
                    </div>
                    <p
                      className={`text-lg font-semibold ${
                        expense.type === "income"
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      {expense.type === "income" ? "+" : "-"}₹{expense.amount}
                    </p>
                  </div>
                </Card>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionsPage;
