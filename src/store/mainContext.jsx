import React, { createContext, useEffect, useState } from "react";
export const MyContext = createContext();

export const MyProvider = ({ children }) => {
  const [radio, setRadio] = useState("income");
  const [amount, setAmount] = useState();
  const [description, setDesCription] = useState("");
  const [drop, setDrop] = useState(
    radio === "income" ? "investment" : "grocery"
  );
  const [allTrans, setAllTrans] = useState([]);
  const [filterData, setFilteredData] = useState([]);
  const [allBalance, setAllBalance] = useState({
    totalIncome: 0,
    totalSpend: 0,
    balance: 0,
  });

  //filter

  const [filterType, setFilterType] = useState("All");
  const [dateOne, setDateOne] = useState();
  const [dateTwo, setDateTwo] = useState();

  function validateBalance() {
    const totalIncome = allTrans
      .filter((t) => t.type === "income")
      .reduce((acc, curr) => acc + Number(curr.amount), 0);
    const totalSpend = allTrans
      .filter((t) => t.type === "spend")
      .reduce((acc, curr) => acc + Number(curr.amount), 0);
    const balance = totalIncome - totalSpend;
    setAllBalance({ ...allBalance, totalIncome, totalSpend, balance });
  }
  function setLocal() {}
  function handleFilter() {
    if (!dateOne || !dateTwo) {
      alert("both date must be selected");
      return;
    }
    if (dateOne > dateTwo) {
      alert("date must be valid order...");
      return;
    }
   const date1 = new Date(dateOne), date2 = new Date(dateTwo);
   date1.setUTCHours(0, 0, 0, 0);
   date2.setUTCHours(23, 59, 59, 999);
    switch (filterType) {
      case "All":
        setFilteredData(
          allTrans.filter(
            (single) =>
              date1 <= new Date(single.date) &&
              new Date(single.date) <= date2
          )
        );
        break;
      case 'Income':
        setFilteredData(
          allTrans.filter(
            (single) =>
              single.type === "income" &&
              date1 <= new Date(single.date) &&
              new Date(single.date) <= date2
          )
        );
        break;
      case "Spend":
        setFilteredData(
          allTrans.filter(
            (single) =>
              single.type === "spend" &&
              date1 <= new Date(single.date) &&
              new Date(single.date) <= date2
          )
        );
        break;
    }
  }
  useEffect(() => {
    validateBalance();
    setLocal();
  }, [allTrans]);

  function handleSubmit() {
    if (amount <= 0 || isNaN(amount)) {
      alert("enter valid amount");
      return;
    }
    if (radio === "spend" && amount > allBalance.balance) {
      alert("you cant spend your balance is low");
      return;
    }
    const obj = {
      type: radio,
      transType: drop,
      date: new Date().toISOString(),
      amount,
      description,
      id: new Date().toLocaleString(),
    };
    setAllTrans([...allTrans, obj]);
  }
  function handleDelete(id) {
    setAllTrans(allTrans.filter((single) => single.id != id));
  }
  return (
    <MyContext.Provider
      value={{
        allBalance,
        radio,
        setRadio,
        amount,
        setAmount,
        description,
        setDesCription,
        drop,
        setDrop,
        setDateTwo,
        setDateOne,
        allTrans,
        handleDelete,
        handleSubmit,
        handleFilter,
        filterData,
        setFilterType,
      }}
    >
      {children}
    </MyContext.Provider>
  );
};
