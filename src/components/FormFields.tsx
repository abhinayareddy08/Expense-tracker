import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const FormFields = () => {
  return (
    <FieldSet className="p-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Description</FieldLabel>
          <Input
            id="name"
            autoComplete="off"
            placeholder="e.g milk,Grocery shopping"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="name">Amount(/-)</FieldLabel>
          <Input id="name" autoComplete="off" placeholder="0/-" />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
};
export default FormFields;
