import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { submitTransactions } from "../api/applicationService";
import { getApplicationId } from "../utils/applicationStorage";
import "./transactions.css";

export default function TransactionsDashboard() {
  const navigate = useNavigate();
  const progressRef = useRef(null);
  const cardRef = useRef(null);

  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("CREDIT");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, { y: 40, opacity: 0, duration: 1, ease: "power4.out" });
      
      gsap.fromTo(progressRef.current, 
        { width: "66%" }, 
        { width: "100%", duration: 1.2, ease: "power2.inOut", delay: 0.5 }
      );
    });
    return () => ctx.revert();
  }, []);

  const addTransaction = () => {
    if (!amount || !category) return alert("Please fill all fields");

    const newTx = {
      txId: crypto.randomUUID(),
      date: new Date().toISOString().split("T")[0],
      amount: Number(amount),
      type,
      category
    };

    setTransactions([...transactions, newTx]);
    setAmount("");
    setCategory("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(tx => tx.txId !== id));
  };

  const totalInflow = transactions
    .filter(tx => tx.type === "CREDIT")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalOutflow = transactions
    .filter(tx => tx.type === "DEBIT")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const netCashFlow = totalInflow - totalOutflow;

  const submitData = async () => {
    const applicationId = getApplicationId();
    const payload = { applicationId, dataSource: "Manual_Input", transactions };

    try {
      await submitTransactions(applicationId, payload);
      navigate("/dashboard");
    } catch (err) {
      console.warn("API failed, redirecting for UI flow check.");
      navigate("/dashboard");
    }
  };

  return (
    <div className="tx-page">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="tx-card" ref={cardRef}>
        <div className="progress-container">
          <div className="progress-bar" ref={progressRef}></div>
        </div>

        <div className="step-indicator">STEP 03/03</div>
        <h1>Business Transactions</h1>
        <p className="subtitle">Add recent financial activity to calculate your score</p>

        <div className="tx-form">
          <input 
            type="number" 
            placeholder="Amount" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
          />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="CREDIT">Inflow (Credit)</option>
            <option value="DEBIT">Outflow (Debit)</option>
          </select>
          <input 
            placeholder="Category (e.g. Sales, Rent)" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
          />
          <button className="add-btn" onClick={addTransaction}>Add</button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Category</th>
                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.txId}>
                  <td>{tx.date}</td>
                  <td className="type-cell">{tx.type}</td>
                  <td>{tx.category}</td>
                  <td className={tx.type === "CREDIT" ? "green" : "red"}>
                    {tx.type === "CREDIT" ? "+" : "-"}${tx.amount.toLocaleString()}
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => deleteTransaction(tx.txId)}>×</button>
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-state">No transactions added yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="summary">
          <div className="metric"><span>Inflow</span><b className="green">+${totalInflow.toLocaleString()}</b></div>
          <div className="metric"><span>Outflow</span><b className="red">-${totalOutflow.toLocaleString()}</b></div>
          <div className="metric"><span>Net</span><b className={netCashFlow >= 0 ? "green" : "red"}>${netCashFlow.toLocaleString()}</b></div>
        </div>

        <button 
          className="submit-btn" 
          disabled={transactions.length === 0} 
          onClick={submitData}
        >
          Analyze Credit Score
        </button>
      </div>
    </div>
  );
}