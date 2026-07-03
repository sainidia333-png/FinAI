import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow p-4 flex gap-6">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/transactions">Transactions</Link>
      <Link to="/goals">Goals</Link>
      <Link to="/habits">Habits</Link>
      
    </nav>
  );
}

export default Navbar;