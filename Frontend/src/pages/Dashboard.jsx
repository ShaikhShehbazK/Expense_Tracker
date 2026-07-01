import { Link } from "react-router-dom";
import {
  getTransactions,
  getBudget,
  getCategoryBudgets,
  getCurrentMonthKey,
} from "../utils/localStorage";
import {
  getTotalMonthExpenses,
  buildCategoryBudgetMap,
  getMonthExpensesByCategory,
  formatCurrency,
} from "../utils/budgetHelpers";
import { getWeeklySpendingInsight } from "../utils/weeklySpending";
import { getCategoryMeta } from "../utils/categories";
import PageHeader from "../Components/PageHeader";
import OverallBudgetSection from "../Components/OverallBudgetSection";
import CategoryBudgetSummary from "../Components/CategoryBudgetSummary";
import Card from "../Components/ui/Card";
import EmptyState from "../Components/ui/EmptyState";

const Dashboard = () => {
  const transactions = getTransactions();
  const currentMonth = getCurrentMonthKey();
  const overallBudget = Number(getBudget()) || 0;
  const monthExpense = getTotalMonthExpenses(transactions, currentMonth);
  const categoryBudgets = getCategoryBudgets(currentMonth);
  const budgetMap = buildCategoryBudgetMap(categoryBudgets);
  const spentByCategory = getMonthExpensesByCategory(transactions, currentMonth);

  const totalIncome = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpense;
  const recentTransactions = [...transactions].reverse().slice(0, 5);

  const expenseCategory = {};
  transactions.forEach((t) => {
    if (t.type === "Expense") {
      expenseCategory[t.category] = (expenseCategory[t.category] || 0) + t.amount;
    }
  });

  const topCategory =
    Object.keys(expenseCategory).length > 0
      ? Object.keys(expenseCategory).reduce((a, b) =>
          expenseCategory[a] > expenseCategory[b] ? a : b
        )
      : null;

  const weeklyInsight = getWeeklySpendingInsight(transactions);

  const insightStyles = {
    more: "border-l-red-500 bg-red-50/50 dark:bg-red-950/20",
    less: "border-l-green-500 bg-green-50/50 dark:bg-green-950/20",
    same: "border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20",
    insufficient: "border-l-gray-300 bg-gray-50 dark:bg-gray-900",
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your finances"
      />

      <Card>
        <p className="section-label">Total balance</p>
        <p className="stat-value mt-2">{formatCurrency(totalBalance)}</p>
        <p className="text-xs text-muted mt-2">
          {totalBalance >= 0 ? "Net positive" : "Net negative"} ·{" "}
          {totalIncome > 0
            ? `${((totalBalance / totalIncome) * 100).toFixed(1)}% of income retained`
            : "No income recorded yet"}
        </p>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card compact>
          <p className="section-label">Income</p>
          <p className="text-xl font-semibold text-green-600 dark:text-green-400 mt-2">
            {formatCurrency(totalIncome)}
          </p>
        </Card>
        <Card compact>
          <p className="section-label">Expenses</p>
          <p className="text-xl font-semibold text-red-600 dark:text-red-400 mt-2">
            {formatCurrency(totalExpense)}
          </p>
        </Card>
      </div>

      <OverallBudgetSection
        budgetAmount={overallBudget}
        monthExpense={monthExpense}
        monthKey={currentMonth}
      />

      <CategoryBudgetSummary
        budgetMap={budgetMap}
        spentByCategory={spentByCategory}
      />

      <Card>
        <h2 className="text-sm font-semibold text-heading mb-4">Insights</h2>
        <div className="space-y-3">
          {topCategory && (
            <div className="border-l-2 border-l-blue-500 pl-4 py-1">
              <p className="text-sm font-medium text-heading">
                {getCategoryMeta(topCategory).label} is your top expense
              </p>
              <p className="text-xs text-muted mt-1">
                {formatCurrency(expenseCategory[topCategory])} spent this period
              </p>
            </div>
          )}

          <div
            className={`border-l-2 pl-4 py-1 ${insightStyles[weeklyInsight.type]}`}
          >
            <p className="text-sm font-medium text-heading">
              {weeklyInsight.message}
            </p>
            {weeklyInsight.type !== "insufficient" && (
              <p className="text-xs text-muted mt-1">
                This week: {formatCurrency(weeklyInsight.currentWeekTotal)} · Last
                week: {formatCurrency(weeklyInsight.previousWeekTotal)}
              </p>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm font-semibold text-heading">
            Recent transactions
          </h2>
          <Link to="/transaction" className="link-accent text-xs">
            View all
          </Link>
        </div>

        {recentTransactions.length === 0 ? (
          <EmptyState
            title="No transactions yet"
            description="Add your first transaction to see activity here."
          />
        ) : (
          <div>
            {recentTransactions.map((item) => {
              const meta = getCategoryMeta(
                item.type === "Income" ? "Other" : item.category
              );
              return (
                <div key={item.id} className="list-row">
                  <div className="w-9 h-9 rounded-[10px] surface-muted flex items-center justify-center text-base shrink-0">
                    {meta.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-heading truncate">
                      {item.note || item.category}
                    </p>
                    <p className="text-xs text-muted truncate">{item.category}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className={`text-sm font-semibold ${
                        item.type === "Income"
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {item.type === "Income" ? "+" : "-"}
                      {formatCurrency(item.amount)}
                    </p>
                    <p className="text-xs text-muted">{item.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
