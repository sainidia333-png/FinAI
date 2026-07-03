import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaWallet,
  FaBullseye,
  FaFire,
  FaRobot,
  FaSignOutAlt,
  FaMoneyBillWave,
   FaFileInvoice,
   FaUserCircle,
} from "react-icons/fa";


function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: <FaHome /> },
    { name: "Transactions", path: "/transactions", icon: <FaWallet /> },
    { name: "Goals", path: "/goals", icon: <FaBullseye /> },
    { name: "Habits", path: "/habits", icon: <FaFire /> },
     { name: "Budget", path: "/budget", icon: <FaMoneyBillWave /> },
    { name: "AI Insights", path: "/insights", icon: <FaRobot /> },
    {
  name: "Receipt Scanner",
  path: "/receipt",
  icon: <FaFileInvoice />,
},
{
  name: "AI Advisor",
  path: "/chat",
  icon: <FaRobot />,
},
  ];

  return (
    <div className="w-72 min-h-screen bg-slate-900 text-white flex flex-col shadow-2xl">

      <div className="px-8 py-8 border-b border-slate-700">

  <h1 className="text-3xl font-extrabold text-white">
    💰 FinAI
  </h1>

  <p className="text-slate-400 text-sm mt-2">
    Smart Finance Tracker
  </p>

</div>
<div className="p-6">

  <div className="bg-slate-800 rounded-2xl p-5 flex items-center gap-4">

    <FaUserCircle
      size={50}
      className="text-blue-400"
    />

    <div>

      <h2 className="font-bold text-lg">
        Dia
      </h2>

      <p className="text-slate-400 text-sm">
        Premium User
      </p>

    </div>

  </div>

</div>

      <div className="flex-1">

        {menu.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 p-4 mx-4 rounded-xl mb-2 transition-all duration-300

${
location.pathname === item.path
? "bg-gradient-to-r from-blue-500 to-indigo-600 shadow-xl"
: "hover:bg-slate-800 hover:translate-x-2 "
}`}
          >

            <div className="text-xl">
  {item.icon}
</div>

            <span className="font-medium">
  {item.name}
</span>

          </Link>

        ))}

      </div>

      <button
  className="mx-5 mb-3 bg-slate-800 hover:bg-slate-700 rounded-xl py-3 transition"
>
  ⚙ Settings
</button>

    <button
  className="
  mx-5
  mb-6
  bg-gradient-to-r
  from-red-500
  to-red-700
  hover:scale-105
  transition-all
  duration-300
  rounded-xl
  py-3
  font-semibold
  flex
  items-center
  justify-center
  gap-2
  "
>
  <FaSignOutAlt />
  Logout
</button>

    </div>
  );
}

export default Sidebar;