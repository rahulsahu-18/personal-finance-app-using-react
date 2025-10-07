// Transaction.js
import React, { useContext, useEffect } from "react";
import { MyContext } from "../store/mainContext";

function Transaction() {
  const { handleDelete, allTrans } = useContext(MyContext);
  useEffect(() => {
    console.log(allTrans);
  }, [allTrans]);

  if (allTrans.length === 0) {
    return (
      <div className="bg-white shadow rounded-xl p-6 text-center text-slate-500 text-sm">
        No transactions yet.
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-xl p-6">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">Transactions</h2>
      <div className="space-y-3">
        {allTrans.slice().reverse().map((each, index) => (
          <div
            key={index + 1000}
            className="bg-slate-50 rounded-lg p-4 flex justify-between items-center border border-slate-200"
          >
            <div className="flex items-center gap-3 flex-1">
              <div className={`w-2 h-2 rounded-full ${each.type === 'income' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
              <div className="flex flex-col gap-1">
                <div>
                  <strong className="text-sm">{each.transType}</strong>{' '}
                  <span className="text-sm text-slate-500">- {each.description || ""}</span>
                </div>
                <div className="text-xs text-slate-500">
                  {new Date(each.date).toLocaleString()}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className={each.type === 'income' ? "text-emerald-600 font-semibold" : "text-red-500 font-semibold"}>
                ₹{Number(each.amount).toFixed(2)}
              </div>
              <button
                onClick={() => handleDelete(each.id)}
                className="text-xs text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded mt-2 transition-colors ml-2"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Transaction;