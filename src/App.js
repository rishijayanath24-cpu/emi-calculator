import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [months, setMonths] = useState("");
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);

  const calculateEMI = () => {
    const P = parseFloat(amount);
    const annualRate = parseFloat(rate);
    const N = parseInt(months);

    if (!P || !annualRate || !N || P <= 0 || annualRate <= 0 || N <= 0) {
      alert("Please enter valid positive numbers for all fields!");
      return;
    }

    const R = annualRate / 12 / 100;
    const EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const total = EMI * N;
    const interest = total - P;

    setEmi(EMI.toFixed(2));
    setTotalInterest(interest.toFixed(2));
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-4">💰 EMI Calculator</h3>

        <div className="mb-3">
          <label className="form-label">Loan Amount (₹)</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter loan amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Annual Interest Rate (%)</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter annual interest rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Loan Tenure (Months)</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter tenure in months"
            value={months}
            onChange={(e) => setMonths(e.target.value)}
          />
        </div>

        <button className="btn btn-primary w-100" onClick={calculateEMI}>
          Calculate EMI
        </button>

        {emi && (
          <div className="mt-4 text-center">
            <h5>Results:</h5>
            <p><strong>Loan Amount:</strong> ₹{amount}</p>
            <p><strong>Monthly EMI:</strong> ₹{emi}</p>
            <p><strong>Total Interest:</strong> ₹{totalInterest}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
