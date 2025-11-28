import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import ExpenseCard from "@/components/ExpenseCard";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { DollarSign, Tag, Calendar, Pencil } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface TransactionsPageProps {
  expenses: Transaction[];
  onDeleteAll: () => void;
  onDelete?: (index: number) => void;
  onEdit?: (id: string, updatedTransaction: Transaction) => void;
}

const TransactionsPage = ({
  expenses,
  onDeleteAll,
  onDelete,
  onEdit,
}: TransactionsPageProps) => {
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date-desc");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  const handleEdit = (
    description: string,
    amount: string,
    type: "income" | "expense",
    category: string,
    date: Date
  ) => {
    if (selectedTransaction && onEdit) {
      const updatedTransaction: Transaction = {
        ...selectedTransaction,
        description,
        amount: Number(amount),
        type,
        category,
        date: date.toISOString(),
      };
      onEdit(selectedTransaction.id, updatedTransaction);
      setIsEditOpen(false);
      setSelectedTransaction(null);
    }
  };

  return (
    <div className="p-2 sm:p-4 max-w-[1500px] mx-auto">
      <Card>
        <div className="p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3 sm:gap-0">
            <h1 className="text-xl sm:text-2xl font-bold">All Transactions</h1>

            {expenses.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button className="bg-red-500 hover:bg-red-600 w-full sm:w-auto text-sm">
                    <Trash2 className="h-4 w-4 mr-1" />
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
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-1 sm:gap-2">
            <Input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-sm"
            />

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="text-sm">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="text-sm">
                <SelectValue placeholder="Category" />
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
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="text-sm">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">Newest</SelectItem>
                <SelectItem value="date-asc">Oldest</SelectItem>
                <SelectItem value="amount-desc">High-Low</SelectItem>
                <SelectItem value="amount-asc">Low-High</SelectItem>
                <SelectItem value="description-asc">A-Z</SelectItem>
                <SelectItem value="description-desc">Z-A</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>
      <div className="mt-3 sm:mt-4">
        {expenses.length === 0 ? (
          <p className="text-center text-gray-500 py-8 text-sm sm:text-base">
            No transactions yet. Add your first transaction!
          </p>
        ) : (
          <Card className="p-2 sm:p-4">
            <ScrollArea className="w-full">
              <div className="rounded-md overflow-x-auto">
                <Table>
                  <TableHeader className="bg-gray-200">
                    <TableRow>
                      <TableHead className="text-xs sm:text-sm">Type</TableHead>
                      <TableHead className="text-xs sm:text-sm">
                        Description
                      </TableHead>
                      <TableHead className="hidden sm:table-cell text-xs sm:text-sm">
                        Category
                      </TableHead>
                      <TableHead className="hidden md:table-cell text-xs sm:text-sm">
                        Date
                      </TableHead>
                      <TableHead className="text-right text-xs sm:text-sm">
                        Amount
                      </TableHead>
                      <TableHead className="text-center text-xs sm:text-sm">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {expenses
                      .filter((expense) => {
                        if (
                          filterType !== "all" &&
                          expense.type !== filterType
                        ) {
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
                      .sort((a, b) => {
                        switch (sortBy) {
                          case "date-desc":
                            return (
                              new Date(b.date).getTime() -
                              new Date(a.date).getTime()
                            );
                          case "date-asc":
                            return (
                              new Date(a.date).getTime() -
                              new Date(b.date).getTime()
                            );
                          case "amount-desc":
                            return b.amount - a.amount;
                          case "amount-asc":
                            return a.amount - b.amount;
                          case "description-asc":
                            return a.description.localeCompare(b.description);
                          case "description-desc":
                            return b.description.localeCompare(a.description);
                          default:
                            return 0;
                        }
                      })
                      .map((expense, index) => (
                        <Popover key={index}>
                          <PopoverTrigger asChild>
                            <TableRow className="cursor-pointer hover:bg-gray-50 transition-colors duration-200">
                              <TableCell className="py-2 sm:py-4">
                                <Badge
                                  variant={
                                    expense.type === "income"
                                      ? "default"
                                      : "destructive"
                                  }
                                  className={`text-xs ${
                                    expense.type === "income"
                                      ? "bg-green-500"
                                      : "bg-red-500"
                                  }`}
                                >
                                  {expense.type === "income" ? "Inc" : "Exp"}
                                </Badge>
                              </TableCell>

                              <TableCell className="font-medium text-xs sm:text-sm py-2 sm:py-4">
                                <div className="max-w-[120px] sm:max-w-none truncate">
                                  {expense.description}
                                </div>
                              </TableCell>

                              <TableCell className="hidden sm:table-cell py-2 sm:py-4">
                                <Badge variant="outline" className="text-xs">
                                  {expense.category}
                                </Badge>
                              </TableCell>

                              <TableCell className="hidden md:table-cell text-xs text-gray-600 py-2 sm:py-4">
                                {new Date(expense.date).toLocaleDateString(
                                  "default",
                                  {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  }
                                )}
                              </TableCell>

                              <TableCell className="text-right py-2 sm:py-4">
                                <span
                                  className={`font-semibold text-xs sm:text-sm ${
                                    expense.type === "income"
                                      ? "text-green-600"
                                      : "text-red-600"
                                  }`}
                                >
                                  {expense.type === "income" ? "+" : "-"}₹
                                  {expense.amount.toFixed(2)}
                                </span>
                              </TableCell>

                              <TableCell className="text-center py-2 sm:py-4">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-50"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedTransaction(expense);
                                    setIsEditOpen(true);
                                  }}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogPortal>
                                    <AlertDialogOverlay />
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>
                                          Are you sure?
                                        </AlertDialogTitle>
                                        <AlertDialogDescription>
                                          This will permanently delete this
                                          transaction. This action cannot be
                                          undone.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>
                                          Cancel
                                        </AlertDialogCancel>
                                        <AlertDialogAction
                                          onClick={() =>
                                            onDelete && onDelete(index)
                                          }
                                          className="bg-red-500 hover:bg-red-600"
                                        >
                                          Delete
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialogPortal>
                                </AlertDialog>
                              </TableCell>
                            </TableRow>
                          </PopoverTrigger>

                          <PopoverContent className="w-80" align="end">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between border-b pb-2">
                                <h3 className="font-semibold text-lg">
                                  {expense.description}
                                </h3>
                                <Badge
                                  variant={
                                    expense.type === "income"
                                      ? "default"
                                      : "destructive"
                                  }
                                  className={
                                    expense.type === "income"
                                      ? "bg-green-500"
                                      : ""
                                  }
                                >
                                  {expense.type === "income"
                                    ? "Income"
                                    : "Expense"}
                                </Badge>
                              </div>

                              <div className="flex items-center gap-2">
                                <DollarSign className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600">
                                  Amount:
                                </span>
                                <span
                                  className={`text-xl font-bold ${
                                    expense.type === "income"
                                      ? "text-green-600"
                                      : "text-red-600"
                                  }`}
                                >
                                  {expense.type === "income" ? "+" : "-"}₹
                                  {expense.amount}
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <Tag className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600">
                                  Category:
                                </span>
                                <Badge variant="outline">
                                  {expense.category}
                                </Badge>
                              </div>

                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600">
                                  Date:
                                </span>
                                <span className="text-sm font-medium">
                                  {new Date(expense.date).toLocaleString(
                                    "default",
                                    {
                                      weekday: "short",
                                      year: "numeric",
                                      month: "short",
                                      day: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    }
                                  )}
                                </span>
                              </div>

                              <div className="pt-2 border-t">
                                <span className="text-xs text-gray-400">
                                  Transaction ID: {expense.id}
                                </span>
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      ))}
                  </TableBody>
                </Table>
              </div>
            </ScrollArea>
          </Card>
        )}
      </div>
      <Sheet open={isEditOpen} onOpenChange={setIsEditOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit Transaction</SheetTitle>
          </SheetHeader>
          {selectedTransaction && (
            <ExpenseCard onAdd={handleEdit} initialData={selectedTransaction} />
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default TransactionsPage;
