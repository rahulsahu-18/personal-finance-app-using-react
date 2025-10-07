// HeaderInput.js
import React, { useContext, useEffect } from "react";
import { MyContext } from "../store/mainContext";

function HeaderInput() {
  const {
    radio,
    setRadio,
    amount,
    setAmount,
    description,
    setDesCription,
    drop,
    setDrop,
    handleSubmit,
  } = useContext(MyContext);

  const dropDown = {
    spend: ["grocery", "transport", "bills", "rent", "others"],
    income: ["investment", "salery", "extraIncome", "others"],
  };

  useEffect(() => {
    setDrop(dropDown[radio][0])
  }, [radio])

  return (
    <div className="bg-white shadow rounded-xl p-6 space-y-4">
      {/* Radio buttons */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="spend-type"
            id="income"
            value="income"
            checked={radio === "income"}
            onChange={(e) => setRadio(e.target.value)}
            className="accent-emerald-600"
          />
          <span className="font-medium text-slate-700">Income</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="spend-type"
            id="spend"
            value="spend"
            checked={radio === "spend"}
            onChange={(e) => setRadio(e.target.value)}
            className="accent-red-500"
          />
          <span className="font-medium text-slate-700">Spend</span>
        </label>
      </div>

      {/* Dropdown */}
      <select
        name="option-select"
        value={drop}
        onChange={(e) => setDrop(e.target.value)}
        className="w-full border border-slate-200 rounded-lg p-3 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {dropDown[radio].map((item, index) => (
          <option key={index} value={item}>{item}</option>
        ))}
      </select>

      {/* Amount */}
      <div className="flex flex-col">
        <label className="mb-1 text-sm font-medium text-slate-500">Amount (₹)</label>
        <input
          type="number"
          value={amount}
          placeholder="Enter amount"
          min="0"
          step="1"
          onChange={(e) => setAmount(e.target.value)}
          className="border border-slate-200 rounded-lg p-3 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Description */}
      <div className="flex flex-col">
        <label className="mb-1 text-sm font-medium text-slate-500">Description (optional)</label>
        <input
          type="text"
          value={description}
          placeholder="e.g electricity bill"
          onChange={(e) => setDesCription(e.target.value)}
          className="border border-slate-200 rounded-lg p-3 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white rounded-lg py-3 font-semibold hover:bg-blue-700 transition-colors"
      >
        Add Transaction
      </button>
    </div>
  );
}

export default HeaderInput;