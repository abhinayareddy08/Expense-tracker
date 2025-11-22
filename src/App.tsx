import "./index.css";
// import ExpenseCard from "./components/ExpenseCard";
// import Dashboard from "./components/Dashboard";
// import ExpensesDisplay from "./components/ExpensesDisplay";
// import { Card, CardDescription, CardTitle } from "./components/ui/card";
// import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/NavBar";

function App() {
  // const [expenses, setExpenses] = useState<
  //   { description: string; amount: string }[]
  // >(() => {
  //   const saved = localStorage.getItem("expenses");
  //   if (saved) {
  //     return JSON.parse(saved);
  //   }
  //   return [];
  // });

  // useEffect(() => {
  //   localStorage.setItem("expenses", JSON.stringify(expenses));
  // }, [expenses]);

  // const handleDelete = (index: number) => {
  //   const newExpenses = expenses.filter((_, i) => i !== index);
  //   setExpenses(newExpenses);
  // };

  // const handleDeleteAll = () => {
  //   setExpenses([]);
  // };

  // const handleAdd = (description: string, amount: string) => {
  //   setExpenses([...expenses, { description, amount }]);
  // };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={
              <div className="p-4 text-center text-gray-500">
                Dashboard Page - Coming in Step 30
              </div>
            }
          />
          <Route
            path="transactions"
            element={
              <div className="p-4 text-center text-gray-500">
                Transactions Page - Coming in Step 31
              </div>
            }
          />
        </Route>
        {/* <div className="p-4">
          <Card>
            <div className="space-y-1">
              <CardTitle className="text-center text-2xl mb-4">
                Expense Tracker
              </CardTitle>
              <CardDescription className="text-center">
                Manage your daily expenses with this expense tracker
              </CardDescription>
            </div>
            <ExpenseCard onAdd={handleAdd} />
            <Dashboard expenses={expenses} onDeleteAll={handleDeleteAll} />
            <ExpensesDisplay expenses={expenses} onDelete={handleDelete} />
          </Card>
        </div> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
