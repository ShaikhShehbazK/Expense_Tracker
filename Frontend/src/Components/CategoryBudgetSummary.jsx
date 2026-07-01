import { Link } from "react-router-dom";
import {
  formatCurrency,
  getBudgetStatus,
  getCategoryBudgetPercent,
  getStatusConfig,
} from "../utils/budgetHelpers";
import { EXPENSE_CATEGORIES, getCategoryMeta } from "../utils/categories";
import Card from "./ui/Card";

const CategoryBudgetSummary = ({ budgetMap, spentByCategory }) => {
  const categoriesWithBudget = EXPENSE_CATEGORIES.filter(
    (cat) => (budgetMap[cat] || 0) > 0
  );

  if (categoriesWithBudget.length === 0) {
    return (
      <Card>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-heading">
            Category breakdown
          </h2>
          <Link to="/budget" className="link-accent text-xs">
            Set up
          </Link>
        </div>
        <p className="text-sm text-muted">
          Optional per-category budgets. Set them on the Budget page.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-heading">
          Category breakdown
        </h2>
        <Link to="/budget" className="link-accent text-xs">
          Manage
        </Link>
      </div>

      <div className="space-y-3">
        {categoriesWithBudget.map((category) => {
          const meta = getCategoryMeta(category);
          const budget = budgetMap[category];
          const spent = spentByCategory[category] || 0;
          const percent = getCategoryBudgetPercent(spent, budget);
          const status = getBudgetStatus(percent);
          const config = getStatusConfig(status);

          return (
            <div key={category} className="surface-muted px-3 py-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-sm shrink-0">{meta.icon}</span>
                  <span className="text-sm font-medium text-heading truncate">
                    {meta.label}
                  </span>
                </div>
                <span className={`badge ${config.badge}`}>{config.label}</span>
              </div>
              <div className="flex justify-between text-xs text-muted mb-2">
                <span>
                  {formatCurrency(spent)} / {formatCurrency(budget)}
                </span>
                <span>{percent.toFixed(0)}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${config.bar}`}
                  style={{ width: `${Math.min(percent, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default CategoryBudgetSummary;
