import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface FormFieldsProps {
  onAdd: (description: string, amount: string) => void;
}

const FormFields = ({ onAdd }: FormFieldsProps) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleAdd = () => {
    if (description.trim() !== "" && amount.trim() !== "") {
      onAdd(description, amount);
      setDescription("");
      setAmount("");
    }
  };

  return (
    <FieldSet className="p-4">
      <FieldGroup>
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
        +Add Expense
      </Button>
    </FieldSet>
  );
};
export default FormFields;
