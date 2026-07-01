import { useState } from "react";
import toast from "react-hot-toast";
import {
  getTheme,
  saveTheme,
  getTransactions,
  saveTransactions,
} from "../utils/localStorage";
import { applyTheme } from "../utils/theme";
import PageHeader from "../Components/PageHeader";
import Card from "../Components/ui/Card";
import { FaChevronRight, FaMoon } from "react-icons/fa";

const Setting = () => {
  const [theme, setTheme] = useState(getTheme() || "light");
  const isDark = theme === "dark";

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark";
    setTheme(newTheme);
    saveTheme(newTheme);
    applyTheme(newTheme);
    toast.success(`${newTheme === "dark" ? "Dark" : "Light"} mode enabled`);
  };

  const exportJSON = () => {
    const transactions = getTransactions();
    const blob = new Blob([JSON.stringify(transactions, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Transactions exported");
  };

  const importJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        saveTransactions(data);
        toast.success("Transactions imported");
        window.location.reload();
      } catch {
        toast.error("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

  const Toggle = ({ on, onToggle }) => (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={on}
      className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${
        on ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-700"
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
          on ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );

  const SettingRow = ({
    icon: Icon,
    label,
    subtitle,
    onClick,
    right,
    isLabel = false,
    htmlFor,
  }) => {
    const content = (
      <div
        onClick={onClick}
        className={`flex items-center gap-3 py-3.5 ${
          onClick || isLabel ? "cursor-pointer" : ""
        }`}
      >
        <div className="w-9 h-9 rounded-[10px] surface-muted flex items-center justify-center shrink-0 text-gray-600 dark:text-gray-300">
          <Icon size={14} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-heading">{label}</p>
          {subtitle && <p className="text-xs text-muted mt-0.5">{subtitle}</p>}
        </div>
        {right}
      </div>
    );

    if (isLabel) {
      return <label htmlFor={htmlFor} className="block">{content}</label>;
    }
    return content;
  };

  return (
    <div className="page-shell">
      <PageHeader title="Settings" subtitle="Manage your preferences" />

      <Card compact className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
          <span className="text-sm font-medium text-green-600 dark:text-green-400">
            Synced locally
          </span>
        </div>
        <span className="text-xs text-muted">Updated just now</span>
      </Card>

      <div>
        <p className="section-label mb-3">Preferences</p>
        <Card compact className="!py-0 !px-4">
          <SettingRow
            icon={FaMoon}
            label="Dark mode"
            onClick={toggleTheme}
            right={<Toggle on={isDark} onToggle={toggleTheme} />}
          />
        </Card>
      </div>

      <div>
        <p className="section-label mb-3">Data management</p>
        <Card compact className="!py-0 !px-4 divide-y divide-gray-100 dark:divide-gray-800">
          <SettingRow
            icon={FaChevronRight}
            label="Export JSON"
            subtitle="Backup your transactions"
            onClick={exportJSON}
            right={<FaChevronRight className="text-gray-400" size={12} />}
          />
          <SettingRow
            icon={FaChevronRight}
            label="Import JSON"
            subtitle="Restore from backup"
            isLabel
            htmlFor="import-file"
            right={<FaChevronRight className="text-gray-400" size={12} />}
          />
          <input
            id="import-file"
            type="file"
            accept=".json"
            onChange={importJSON}
            className="hidden"
          />
        </Card>
      </div>
    </div>
  );
};

export default Setting;
