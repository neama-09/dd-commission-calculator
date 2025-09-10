import React, { useState } from "react";
import "./App.css"; 

function DDCommissionCalculator() {
  const [amount, setAmount] = useState("");
  const [commission, setCommission] = useState(null);
  const [urgent, setUrgent] = useState(false);
  const [paymentMode, setPaymentMode] = useState("cash");
  const [bank, setBank] = useState("");

  const calculateCommission = (e) => {
    e.preventDefault();

    if (!amount || isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    if (!bank) {
      alert("Please select a bank");
      return;
    }

    let comm = 0;

    if (amount <= 5000) {
      comm = 50;
    } else if (amount <= 10000) {
      comm = 100;
    } else {
      comm = 150;
    }
    if (urgent) {
      comm += 20;
    }
    if (paymentMode === "cheque") {
      comm += 10;
    }

    setCommission(comm);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-96">
        <h2 className="text-xl font-bold mb-4 text-center">
          DD Commission Calculator
        </h2>
        <form onSubmit={calculateCommission} className="space-y-4">
          <div>
            <label className="block font-medium">Enter DD Amount:</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border rounded p-2 w-full"
              placeholder="Amount"
              required
            />
          </div>
          <div>
            <label className="block font-medium">Select Bank:</label>
            <select
              value={bank}
              onChange={(e) => setBank(e.target.value)}
              className="border rounded p-2 w-full"
              required
            >
              <option value="">-- Select --</option>
              <option value="SBI">SBI</option>
              <option value="HDFC">HDFC</option>
              <option value="ICICI">ICICI</option>
            </select>
          </div>
          <div>
            <label className="block font-medium">Payment Mode:</label>
            <div className="flex gap-4">
              <label>
                <input
                  type="radio"
                  value="cash"
                  checked={paymentMode === "cash"}
                  onChange={(e) => setPaymentMode(e.target.value)}
                />
                Cash
              </label>
              <label>
                <input
                  type="radio"
                  value="cheque"
                  checked={paymentMode === "cheque"}
                  onChange={(e) => setPaymentMode(e.target.value)}
                />
                Cheque
              </label>
            </div>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                checked={urgent}
                onChange={(e) => setUrgent(e.target.checked)}
              />
              Urgent Processing (+20)
            </label>
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-600"
          >
            Calculate
          </button>
        </form>
        {commission !== null && (
          <div className="mt-4 text-center font-semibold text-green-700">
            Commission: ₹{commission}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return <DDCommissionCalculator />;
}
