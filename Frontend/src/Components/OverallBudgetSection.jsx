import {
  formatCurrency,
  getBudgetStatus,
  getCategoryBudgetPercent,
  getStatusConfig,
  getMonthLabel,
} from "../utils/budgetHelpers";
import Input from "./ui/Input";
import Button from "./ui/Button";
import Card from "./ui/Card";

const OverallBudgetSection = ({
  budgetAmount,
  monthExpense,
  monthKey,
  editable = false,
  budgetInput = "",
  onBudgetInputChange,
  onSave,
}) => {
  const remaining = budgetAmount - monthExpense;
  const percentUsed = getCategoryBudgetPercent(monthExpense, budgetAmount);
  const status = budgetAmount > 0 ? getBudgetStatus(percentUsed) : "unset";
  const statusConfig = getStatusConfig(status);
  const barWidth = budgetAmount > 0 ? Math.min(percentUsed, 100) : 0;

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="section-label">Overall monthly budget</p>
          <p className="text-sm font-medium text-heading mt-1">
            {getMonthLabel(monthKey)}
          </p>
        </div>
        {budgetAmount > 0 && (
          <span className={`badge ${statusConfig.badge}`}>
            {statusConfig.label}
          </span>
        )}
      </div>

      {editable && (
        <div className="space-y-4 mb-5">
          <Input
            id="overall-budget"
            label="Set monthly limit"
            type="number"
            inputMode="decimal"
            placeholder={budgetAmount > 0 ? String(budgetAmount) : "0"}
            value={budgetInput}
            onChange={(e) => onBudgetInputChange(e.target.value)}
          />
          <Button type="button" onClick={onSave}>
            Save overall budget
          </Button>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
        <div className="surface-muted p-3">
          <p className="text-xs text-muted">Budget</p>
          <p className="text-base font-semibold text-heading mt-1">
            {formatCurrency(budgetAmount)}
          </p>
        </div>
        <div className="surface-muted p-3">
          <p className="text-xs text-muted">Spent</p>
          <p className="text-base font-semibold text-red-600 dark:text-red-400 mt-1">
            {formatCurrency(monthExpense)}
          </p>
        </div>
        <div className="surface-muted p-3 col-span-2 sm:col-span-1">
          <p className="text-xs text-muted">Remaining</p>
          <p
            className={`text-base font-semibold mt-1 ${
              remaining < 0
                ? "text-red-600 dark:text-red-400"
                : "text-heading"
            }`}
          >
            {formatCurrency(remaining)}
          </p>
        </div>
      </div>

      <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            budgetAmount > 0 ? statusConfig.bar : "bg-gray-300 dark:bg-gray-700"
          }`}
          style={{ width: `${barWidth}%` }}
        />
      </div>
      <p className="text-xs text-muted mt-2">
        {budgetAmount > 0
          ? `${percentUsed.toFixed(0)}% of your monthly limit used`
          : "Set your overall budget to start tracking"}
      </p>
    </Card>
  );
};

export default OverallBudgetSection;
