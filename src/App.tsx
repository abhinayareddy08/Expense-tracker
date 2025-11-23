import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/NavBar";
import HomePage from "./pages/HomePage";
import TransactionsPage from "./pages/TransactionsPage";
import type { Transaction } from "./types/transaction";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [expenses, setExpenses] = useLocalStorage<Transaction[]>(
    "expenses",
    []
  );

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
    category: string
  ) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: type,
      description: description,
      category: category,
      amount: Number(amount),
      date: new Date().toISOString(),
    };

    setExpenses([...expenses, newTransaction]);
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
              />
            }
          />
          <Route
            path="transactions"
            element={
              <TransactionsPage
                expenses={expenses}
                onDeleteAll={handleDeleteAll}
              />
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
