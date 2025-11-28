import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/NavBar";
import HomePage from "./pages/HomePage";
import TransactionsPage from "./pages/TransactionsPage";
import type { Transaction } from "./types/transaction";
import useLocalStorage from "./hooks/useLocalStorage";
import { useState, useEffect } from "react";
import AnalyticsPage from "./pages/Analytics";

function App() {
  const [expenses, setExpenses] = useLocalStorage<Transaction[]>(
    "expenses",
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (index: number) => {
    const newExpenses = expenses.filter((_, i) => i !== index);
    setExpenses(newExpenses);
  };

  const handleDeleteAll = () => {
    setExpenses([]);
  };

  const handleAdd = (
    description: string,
    amount: string,
    type: "income" | "expense",
    category: string,
    date: Date
  ) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: type,
      description: description,
      category: category,
      amount: Number(amount),
      date: date.toISOString(),
    };

    setExpenses([...expenses, newTransaction]);
  };

  const handleEdit = (id: string, updatedTransaction: Transaction) => {
    const newExpenses = expenses.map((exp) =>
      exp.id === id ? updatedTransaction : exp
    );
    setExpenses(newExpenses);
  };
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={
              <HomePage
                expenses={expenses}
                onAdd={handleAdd}
                onDelete={handleDelete}
                onDeleteAll={handleDeleteAll}
                isLoading={isLoading}
              />
            }
          />
          <Route
            path="transactions"
            element={
              <TransactionsPage
                expenses={expenses}
                onDeleteAll={handleDeleteAll}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            }
          />

          <Route
            path="analytics"
            element={<AnalyticsPage expenses={expenses} />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
