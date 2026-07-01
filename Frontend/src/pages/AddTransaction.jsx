import { useState } from "react";
import { getTransactions, saveTransactions } from "../utils/localStorage";
import { useNavigate } from "react-router-dom";
import PageHeader from "../Components/PageHeader";
import SegmentedControl from "../Components/ui/SegmentedControl";
import Input from "../Components/ui/Input";
import Select from "../Components/ui/Select";
import Textarea from "../Components/ui/Textarea";
import Button from "../Components/ui/Button";
import Card from "../Components/ui/Card";
import toast from "react-hot-toast";

const expenseCategories = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Other",
];
const incomeCategories = [
  "Salary",
  "Freelancing",
  "Business",
  "Investment",
  "Bonus",
  "Gift",
  "Other",
];

const AddTransaction = () => {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("Food");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const navigate = useNavigate();

  const categories = type === "Income" ? incomeCategories : expenseCategories;

  const handleTypeSwitch = (t) => {
    setType(t);
    setCategory(t === "Income" ? "Salary" : "Food");
  };

  const handleSave = () => {
    if (!amount || Number(amount) <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }
    const transaction = {
      id: Date.now(),
      amount: Number(amount),
      type,
      category,
      note,
      date,
    };
    const transactions = getTransactions();
    transactions.push(transaction);
    saveTransactions(transactions);
    toast.success("Transaction added successfully");
    setAmount("");
    setType("Expense");
    setCategory("Food");
    setNote("");
    setDate(new Date().toISOString().split("T")[0]);
    setTimeout(() => navigate("/transaction"), 1000);
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Add transaction"
        subtitle="Record a new income or expense"
      />

      <Card className="space-y-5">
        <Input
          id="amount"
          label="Amount"
          type="number"
          inputMode="decimal"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div>
          <p className="field-label">Type</p>
          <SegmentedControl
            options={["Expense", "Income"]}
            value={type}
            onChange={handleTypeSwitch}
          />
        </div>

        <Select
          id="category"
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>

        <Input
          id="date"
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <Textarea
          id="note"
          label="Note"
          rows={3}
          placeholder="What was this for?"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <Button onClick={handleSave}>Save transaction</Button>
      </Card>
    </div>
  );
};

export default AddTransaction;
