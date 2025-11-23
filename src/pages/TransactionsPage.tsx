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
import { DollarSign, Tag, Calendar } from "lucide-react";

interface TransactionsPageProps {
  expenses: Transaction[];
  onDeleteAll: () => void;
}

const TransactionsPage = ({ expenses, onDeleteAll }: TransactionsPageProps) => {
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date-desc");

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
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">Date (Newest First)</SelectItem>
                <SelectItem value="date-asc">Date (Oldest First)</SelectItem>
                <SelectItem value="amount-desc">
                  Amount (High to Low)
                </SelectItem>
                <SelectItem value="amount-asc">Amount (Low to High)</SelectItem>
                <SelectItem value="description-asc">Name (A to Z)</SelectItem>
                <SelectItem value="description-desc">Name (Z to A)</SelectItem>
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
          <Card className="p-4">
            <div className="rounded-md">
              <Table>
                <TableHeader className="bg-gray-200">
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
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
                          <TableRow className="cursor-pointer hover:bg-gray-50">
                            <TableCell>
                              <Badge
                                variant={
                                  expense.type === "income"
                                    ? "default"
                                    : "destructive"
                                }
                                className={
                                  expense.type === "income"
                                    ? "bg-green-500"
                                    : "bg-red-500"
                                }
                              >
                                {expense.type === "income"
                                  ? "Income"
                                  : "Expense"}
                              </Badge>
                            </TableCell>

                            {/* Description Column */}
                            <TableCell className="font-medium">
                              {expense.description}
                            </TableCell>

                            {/* Category Column */}
                            <TableCell>
                              <Badge variant="outline">
                                {expense.category}
                              </Badge>
                            </TableCell>

                            <TableCell className="text-sm text-gray-600">
                              {new Date(expense.date).toLocaleDateString(
                                "default",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                }
                              )}
                            </TableCell>

                            <TableCell className="text-right">
                              <span
                                className={`font-semibold ${
                                  expense.type === "income"
                                    ? "text-green-600"
                                    : "text-red-600"
                                }`}
                              >
                                {expense.type === "income" ? "+" : "-"}₹
                                {expense.amount.toFixed(2)}
                              </span>
                            </TableCell>
                          </TableRow>
                        </PopoverTrigger>

                        <PopoverContent className="w-80" align="end">
                          <div className="space-y-3">
                            {/* Header */}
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
                                {expense.amount.toFixed(2)}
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
          </Card>
        )}
      </div>
    </div>
  );
};

export default TransactionsPage;
