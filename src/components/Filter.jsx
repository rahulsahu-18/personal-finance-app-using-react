// Filter.js
import React, { useContext } from "react";
import { MyContext } from "../store/mainContext";

function Filter() {
  const { handleFilter, setDateOne, setDateTwo, setFilterType } = useContext(MyContext);
  return (
    <div className="space-y-4">
      <select
        name="filter-option"
        onChange={(e) => setFilterType(e.target.value)}
        className="w-full border border-slate-200 rounded-lg p-3 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="All">All</option>
        <option value="Income">Income</option>
        <option value="Spend">Spend</option>
      </select>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-sm mb-1 text-slate-500">From</label>
          <input
            type="date"
            onChange={(e) => setDateOne(new Date(e.target.value))}
            className="border border-slate-200 rounded-lg p-3 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-col">
          <label className="text-sm mb-1 text-slate-500">To</label>
          <input
            type="date"
            onChange={(e) => setDateTwo(new Date(e.target.value))}
            className="border border-slate-200 rounded-lg p-3 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <button
        onClick={handleFilter}
        className="w-full bg-blue-600 text-white rounded-lg py-3 font-semibold hover:bg-blue-700 transition-colors"
      >
        Filter
      </button>
    </div>
  );
}

export default Filter;