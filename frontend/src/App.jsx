import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Goals from "./pages/Goals";
import Habits from "./pages/Habits";
import Insights from "./pages/Insights";
import Budget from "./pages/Budget";
import ReceiptScanner from "./pages/ReceiptScanner";
import AIChat from "./pages/AIChat";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/transactions" element={<Transactions />} />
      <Route path="/goals" element={<Goals />} />
      <Route path="/habits" element={<Habits />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/budget" element={<Budget />} />
      <Route path="/receipt" element={<ReceiptScanner />} />
      <Route path="/chat" element={<AIChat />} />
    </Routes>
  );
}

export default App;