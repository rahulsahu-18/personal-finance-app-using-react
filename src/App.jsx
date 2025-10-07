// App.js
import React from 'react'
import HeaderInput from './components/HeaderInput'
import Transaction from './components/Transaction'
import Balance from './components/Balance'
import Filter from './components/Filter'
import FilterOutput from './components/FilterOutput'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <HeaderInput />
            <Balance />
          </div>
          <Transaction />
        </div>
        <div className="space-y-6">
          <div className="bg-white shadow rounded-xl p-4 space-y-4">
            <Filter />
            <FilterOutput />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App