import { Routes, Route } from "react-router-dom";

import Layout from "./Components/Layout";

import Dashboard from "./pages/Dashboard";
import Transaction from "./pages/Transaction";
import AddTransaction from "./pages/AddTransaction";
import Budget from "./pages/Budget";
import Setting from "./pages/Setting";
import Unauthorized from "./pages/Unauthorized";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/sign-up" element={<SignUp />} />
      <Route element={<Layout />}>

        <Route path="/" element={<Dashboard />} />

        <Route path="/transaction" element={<Transaction />} />

        <Route
          path="/add-transaction"
          element={<AddTransaction />}
        />

        <Route path="/budget" element={<Budget />} />

        <Route path="/setting" element={<Setting />} />
      </Route>

      <Route path="/unauthorized" element={<Unauthorized />} />

    </Routes>
  );
}

export default App;