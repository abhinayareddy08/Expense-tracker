import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Categories } from "@/types/categories";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import type { Transaction } from "@/types/transaction";

interface FormFieldsProps {
  onAdd: (
    description: string,
    amount: string,
    type: "income" | "expense",
    category: string,
    date: Date
  ) => void;
  initialData?: Transaction;
}
const FormFields = ({ onAdd, initialData }: FormFieldsProps) => {
  const [description, setDescription] = useState(initialData?.description || "");
  const [amount, setAmount] = useState(initialData?.amount.toString() || "");
  const [type, setType] = useState<"income" | "expense">(initialData?.type || "expense");
  const [category, setCategory] = useState(initialData?.category || "Uncategorized");
  const [date, setDate] = useState<Date>(initialData ? new Date(initialData.date) : new Date());

  const handleAdd = () => {
    if (description.trim() !== "" && amount.trim() !== "") {
      onAdd(description, amount, type, category, date);
      setDescription("");
      setAmount("");
      setType("expense");
      setCategory("Uncategorized");
      setDate(new Date());
    }
  };

  return (
    <FieldSet className="p-2 sm:p-4">
      <FieldGroup className="space-y-3 sm:space-y-4">
        <Field>
          <FieldLabel className="text-sm sm:text-base">
            Transaction Type
          </FieldLabel>
          <RadioGroup
            value={type}
            onValueChange={(value) => setType(value as "income" | "expense")}
          >
            <div className="flex gap-3 sm:gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="expense" id="expense" />
                <Label htmlFor="expense" className="text-sm sm:text-base">
                  Expense
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="income" id="income" />
                <Label htmlFor="income" className="text-sm sm:text-base">
                  Income
                </Label>
              </div>
            </div>
          </RadioGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="name" className="text-sm sm:text-base">
            Description
          </FieldLabel>
          <Input
            type="string"
            id="name"
            autoComplete="off"
            placeholder="e.g milk, Grocery shopping"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="text-sm sm:text-base"
          />
        </Field>
        <Field>
          <FieldLabel className="text-sm sm:text-base">Category</FieldLabel>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="text-sm sm:text-base">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {Categories.map((cat) => (
                <SelectItem
                  key={cat}
                  value={cat}
                  className="text-sm sm:text-base"
                >
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel className="text-sm sm:text-base">Date</FieldLabel>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal text-sm sm:text-base"
              >
                <CalendarIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                {format(date, "PPP")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(d) => d && setDate(d)}
              />
            </PopoverContent>
          </Popover>
        </Field>
        <Field>
          <FieldLabel htmlFor="name" className="text-sm sm:text-base">
            Amount(/-)
          </FieldLabel>
          <Input
            type="number"
            id="name"
            autoComplete="off"
            placeholder="0/-"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="text-sm sm:text-base"
          />
        </Field>
      </FieldGroup>
      <Button
        onClick={handleAdd}
        className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mt-4 text-sm sm:text-base py-2 sm:py-3"
      >
        +Add Transaction
      </Button>
    </FieldSet>
  );
};
export default FormFields;
