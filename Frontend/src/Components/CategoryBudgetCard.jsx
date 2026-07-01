import {
  formatCurrency,
  getBudgetStatus,
  getCategoryBudgetPercent,
  getStatusConfig,
} from "../utils/budgetHelpers";
import { getCategoryMeta } from "../utils/categories";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Card from "./ui/Card";

const CategoryBudgetCard = ({
  category,
  budgetAmount,
  spent,
  draftAmount,
  onDraftChange,
  onSave,
  onSuggest,
  suggestAmount,
}) => {
  const meta = getCategoryMeta(category);
  const hasBudget = budgetAmount > 0;
  const percentUsed = getCategoryBudgetPercent(spent, budgetAmount);
  const status = hasBudget ? getBudgetStatus(percentUsed) : "unset";
  const statusConfig = getStatusConfig(status);
  const remaining = budgetAmount - spent;
  const barWidth = hasBudget ? Math.min(percentUsed, 100) : 0;

  return (
    <Card compact className={statusConfig.border}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base shrink-0">{meta.icon}</span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-heading truncate">
              {meta.label}
            </p>
            <span className={`badge mt-1.5 ${statusConfig.badge}`}>
              {statusConfig.label}
            </span>
          </div>
        </div>
        {hasBudget && (
          <p className="text-xs font-medium text-muted shrink-0">
            {percentUsed.toFixed(0)}% used
          </p>
        )}
      </div>

      {hasBudget ? (
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="surface-muted p-2 text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">Budget</p>
            <p className="text-xs font-semibold text-heading mt-1">
              {formatCurrency(budgetAmount)}
            </p>
          </div>
          <div className="surface-muted p-2 text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">Spent</p>
            <p className="text-xs font-semibold text-red-600 dark:text-red-400 mt-1">
              {formatCurrency(spent)}
            </p>
          </div>
          <div className="surface-muted p-2 text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">Left</p>
            <p
              className={`text-xs font-semibold mt-1 ${
                remaining < 0
                  ? "text-red-600 dark:text-red-400"
                  : "text-green-600 dark:text-green-400"
              }`}
            >
              {formatCurrency(remaining)}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-xs text-muted mb-3">
          Spent this month:{" "}
          <span className="font-medium text-heading">{formatCurrency(spent)}</span>
        </p>
      )}

      <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mb-4">
        <div
          className={`h-full rounded-full transition-all duration-300 ${statusConfig.bar}`}
          style={{ width: `${barWidth}%` }}
        />
      </div>

      <div className="flex gap-2">
        <Input
          id={`budget-${category}`}
          type="number"
          inputMode="decimal"
          min="0"
          placeholder={hasBudget ? String(budgetAmount) : "Set budget"}
          value={draftAmount}
          onChange={(e) => onDraftChange(category, e.target.value)}
          containerClassName="flex-1"
          className="!h-9"
        />
        {suggestAmount > 0 && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="!w-auto shrink-0"
            onClick={() => onSuggest(category, suggestAmount)}
            title={`Suggest based on last month: ${formatCurrency(suggestAmount)}`}
          >
            Auto
          </Button>
        )}
        <Button
          type="button"
          size="sm"
          className="!w-auto shrink-0"
          onClick={() => onSave(category)}
        >
          Save
        </Button>
      </div>
    </Card>
  );
};

export default CategoryBudgetCard;
