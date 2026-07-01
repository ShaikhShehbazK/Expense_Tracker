import { FaPen, FaTrash } from "react-icons/fa";
import { getCategoryMeta } from "../utils/categories";
import { formatCurrency } from "../utils/budgetHelpers";

const TransactionCard = ({ transaction, onDelete, onEdit }) => {
  const meta = getCategoryMeta(transaction.category);
  const isIncome = transaction.type === "Income";

  const formattedDate = transaction.date
    ? new Date(transaction.date + "T00:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <div className="flex items-center gap-3 py-3 px-1">
      <div className="w-9 h-9 rounded-[10px] surface-muted flex items-center justify-center text-base shrink-0">
        {meta.icon}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-heading truncate">
          {transaction.note || transaction.category}
        </p>
        <p className="text-xs text-muted mt-0.5">{formattedDate}</p>
      </div>

      <p
        className={`text-sm font-semibold shrink-0 ${
          isIncome
            ? "text-green-600 dark:text-green-400"
            : "text-red-600 dark:text-red-400"
        }`}
      >
        {isIncome ? "+" : "-"}
        {formatCurrency(transaction.amount)}
      </p>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={() => onEdit(transaction)}
          aria-label="Edit transaction"
          className="w-8 h-8 flex items-center justify-center rounded-[8px] text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
        >
          <FaPen size={12} />
        </button>
        <button
          type="button"
          onClick={() => onDelete(transaction.id)}
          aria-label="Delete transaction"
          className="w-8 h-8 flex items-center justify-center rounded-[8px] text-gray-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600 transition-colors"
        >
          <FaTrash size={12} />
        </button>
      </div>
    </div>
  );
};

export default TransactionCard;
