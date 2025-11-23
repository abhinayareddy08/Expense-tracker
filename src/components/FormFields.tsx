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

interface FormFieldsProps {
  onAdd: (
    description: string,
    amount: string,
    type: "income" | "expense",
    category: string,
    date: Date
  ) => void;
}
const FormFields = ({ onAdd }: FormFieldsProps) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState("Uncategorized");
  const [date, setDate] = useState<Date>(new Date());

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
    <FieldSet className="p-4">
      <FieldGroup>
        <Field>
          <FieldLabel>Transaction Type</FieldLabel>
          <RadioGroup
            value={type}
            onValueChange={(value) => setType(value as "income" | "expense")}
          >
            <div className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="expense" id="expense" />
                <Label htmlFor="expense">Expense</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="income" id="income" />
                <Label htmlFor="income">Income</Label>
              </div>
            </div>
          </RadioGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="name">Description</FieldLabel>
          <Input
            type="string"
            id="name"
            autoComplete="off"
            placeholder="e.g milk,Grocery shopping"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel>Category</FieldLabel>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {Categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel>Date</FieldLabel>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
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
          <FieldLabel htmlFor="name">Amount(/-)</FieldLabel>
          <Input
            type="number"
            id="name"
            autoComplete="off"
            placeholder="0/-"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Field>
      </FieldGroup>
      <Button
        onClick={handleAdd}
        className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
      >
        +Add Transaction
      </Button>
    </FieldSet>
  );
};
export default FormFields;
