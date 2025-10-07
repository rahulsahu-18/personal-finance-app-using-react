import React, {useContext } from "react";
import { MyContext } from "../store/mainContext";

function FilterOutput() {
  const { filterData } = useContext(MyContext);
  if (!filterData || filterData.length === 0) {
    return (
      <div className="text-center py-4 text-slate-500 text-sm">
        No transactions found.
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {filterData.map((each, index) => {
        const isIncome = each.type === 'income';
        return (
          <div key={index} className="flex justify-between items-center p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center gap-3 flex-1">
              <div className={`w-2 h-2 rounded-full ${isIncome ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
              <div className="flex flex-col gap-1">
                <div>
                  <strong className="text-sm">{each.transType}</strong>{' '}
                  <span className="text-sm text-slate-500">{each.description || ''}</span>
                </div>
                <div className="text-xs text-slate-500">
                  {new Date(each.date).toLocaleString()}
                </div>
              </div>
            </div>
            <div className={`text-right ${isIncome ? 'text-emerald-600 font-semibold' : 'text-red-500 font-semibold'}`}>
              ₹{Number(each.amount).toFixed(2)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default FilterOutput;