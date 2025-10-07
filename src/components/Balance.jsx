// Balance.js
import React, { useContext } from 'react'
import { MyContext } from '../store/mainContext'

function Balance() {
  const { allBalance } = useContext(MyContext)
  return (
    <div className="bg-white shadow rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
      <div>
        <span className="block text-slate-500 text-sm">Total Spend</span>
        <span className="text-red-500 font-bold text-lg">₹{allBalance.totalSpend}</span>
      </div>
      <div>
        <span className="block text-slate-500 text-sm">Total Income</span>
        <span className="text-emerald-600 font-bold text-lg">₹{allBalance.totalIncome}</span>
      </div>
      <div>
        <span className="block text-slate-500 text-sm">Current Balance</span>
        <span className="text-blue-600 font-bold text-lg">₹{allBalance.balance}</span>
      </div>
    </div>
  )
}

export default Balance