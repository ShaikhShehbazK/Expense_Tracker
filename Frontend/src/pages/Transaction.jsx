import { useState, useMemo, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import {
  getTransactions,
  deleteTransaction,
  updateTransaction,
} from "../utils/localStorage";
import TransactionCard from "../Components/TransactionCard";
import SwipeToDelete from "../Components/SwipeToDelete";
import PageHeader from "../Components/PageHeader";
import SegmentedControl from "../Components/ui/SegmentedControl";
import Input from "../Components/ui/Input";
import Card from "../Components/ui/Card";
import Modal from "../Components/ui/Modal";
import Button from "../Components/ui/Button";
import EmptyState from "../Components/ui/EmptyState";
import toast from "react-hot-toast";

const ALL_EXPENSE_CATS = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Transport",
  "Other",
];

const ALL_INCOME_CATS = [
  "Salary",
  "Freelancing",
  "Business",
  "Investment",
  "Bonus",
  "Gift",
  "Other",
];

const Transaction = () => {
  const [transactions, setTransactions] = useState(getTransactions());
  const [activeTab, setActiveTab] = useState("Expense");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [editingTx, setEditingTx] = useState(null);
  const [editAmount, setEditAmount] = useState("");
  const [openSwipeId, setOpenSwipeId] = useState(null);

  const refresh = () => setTransactions(getTransactions());

  useEffect(() => {
    setOpenSwipeId(null);
  }, [activeTab, activeCategory, search]);

  const handleDelete = (id) => {
    deleteTransaction(id);
    setOpenSwipeId(null);
    refresh();
    toast.success("Transaction deleted");
  };

  const handleEdit = (transaction) => {
    setEditingTx(transaction);
    setEditAmount(String(transaction.amount));
  };

  const handleEditSave = () => {
    if (!editAmount || Number(editAmount) <= 0) {
      toast.error("Enter a valid amount.");
      return;
    }
    updateTransaction({ ...editingTx, amount: Number(editAmount) });
    refresh();
    toast.success("Transaction updated");
    setEditingTx(null);
  };

  const categoryChips = [
    "All",
    ...(activeTab === "Expense" ? ALL_EXPENSE_CATS : ALL_INCOME_CATS),
  ];

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (t.type !== activeTab) return false;
      if (activeCategory !== "All" && t.category !== activeCategory) return false;
      if (
        search &&
        !(t.note || "").toLowerCase().includes(search.toLowerCase()) &&
        !t.category.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [transactions, activeTab, activeCategory, search]);

  return (
    <div className="page-shell">
      <PageHeader
        title="Transactions"
        subtitle="View and manage your activity"
      />

      <SegmentedControl
        options={["Expense", "Income"]}
        value={activeTab}
        onChange={(tab) => {
          setActiveTab(tab);
          setActiveCategory("All");
        }}
      />

      <div className="relative">
        <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
        <Input
          id="transaction-search"
          type="text"
          placeholder="Search by note or category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="!pl-9"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categoryChips.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`chip ${
              activeCategory === cat ? "chip-active" : "chip-inactive"
            }`}
          >
            {cat === "All" ? "All" : cat}
          </button>
        ))}
      </div>

      <Card compact className="!p-0 overflow-hidden">
        <div className="px-4 pt-4 pb-2">
          <p className="section-label">Recent activity</p>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No transactions found"
            description={
              search
                ? "Try a different search term."
                : "Add your first transaction to get started."
            }
          />
        ) : (
          <div>
            {filtered.map((transaction) => (
              <SwipeToDelete
                key={transaction.id}
                isOpen={openSwipeId === transaction.id}
                onOpen={() => setOpenSwipeId(transaction.id)}
                onClose={() => setOpenSwipeId(null)}
                onDelete={() => handleDelete(transaction.id)}
              >
                <TransactionCard
                  transaction={transaction}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              </SwipeToDelete>
            ))}
          </div>
        )}
      </Card>

      {editingTx && (
        <Modal
          title="Edit transaction"
          description={`${editingTx.note || editingTx.category} · ${editingTx.date}`}
        >
          <Input
            id="edit-amount"
            label="Amount"
            type="number"
            inputMode="decimal"
            value={editAmount}
            onChange={(e) => setEditAmount(e.target.value)}
            autoFocus
          />

          <div className="flex gap-3 mt-6">
            <Button variant="secondary" onClick={() => setEditingTx(null)}>
              Cancel
            </Button>
            <Button onClick={handleEditSave}>Save changes</Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Transaction;
