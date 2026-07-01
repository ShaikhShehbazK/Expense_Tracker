import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaExchangeAlt,
  FaPlus,
  FaWallet,
  FaCog,
} from "react-icons/fa";
import BrandMark from "./ui/BrandMark";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors ${
      isActive
        ? "text-blue-600 dark:text-blue-400"
        : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
    }`;

  const items = [
    { to: "/", end: true, icon: FaHome, label: "Home" },
    { to: "/transaction", icon: FaExchangeAlt, label: "Transactions" },
    { to: "/add-transaction", icon: FaPlus, label: "Add" },
    { to: "/budget", icon: FaWallet, label: "Budget" },
    { to: "/setting", icon: FaCog, label: "Settings" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
          <BrandMark size="sm" />
          <div>
            <h1 className="text-sm font-semibold text-heading leading-none">
              Expense Tracker
            </h1>
            <p className="text-xs text-muted mt-0.5 hidden sm:block">
              Manage your finances
            </p>
          </div>
        </div>
      </header>

      <nav className="fixed bottom-0 inset-x-0 z-50 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-2xl mx-auto px-2">
          <div className="grid grid-cols-5 h-16">
            {items.map(({ to, end, icon: Icon, label }) => (
              <NavLink key={to} to={to} end={end} className={linkClass}>
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
