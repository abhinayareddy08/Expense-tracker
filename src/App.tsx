import "./index.css";
import ExpenseCard from "./components/ExpenseCard";
import Dashboard from "./components/Dashboard";
import ExpensesDisplay from "./components/ExpensesDisplay";
function App() {
  return (
    <>
      <ExpenseCard />
      <Dashboard />
      <ExpensesDisplay />
    </>
  );
}

export default App;
