import React, { createContext, useState, useContext } from "react";
const productContext = createContext();

export const useProduct = () => useContext(productContext);

const MainContext = ({ children }) => {
  const [product, setProduct] = useState([]);
  const [order, setOrder] = useState([]);

  const addProduct = (newTask) => {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    data.push(newTask);
    localStorage.setItem("p", JSON.stringify(data));
    readProduct();
  };

  const readProduct = () => {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    setProduct(data);
  };

  const deletePrroduct = (id) => {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    data = data.filter((item) => item.id !== id);
    localStorage.setItem("p", JSON.stringify(data));
    readProduct();
  };

  const addOrder = (newOrder) => {
    let data = JSON.parse(localStorage.getItem("orders")) || [];
    data.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(data));
    readOrder();
  };

  const readOrder = () => {
    let data = JSON.parse(localStorage.getItem("orders")) || [];
    setOrder(data);
  };

  const deleteOrder = (id) => {
    let data = JSON.parse(localStorage.getItem("orders")) || [];
    data = order.filter((item) => item.id !== id);
    localStorage.setItem("orders", JSON.stringify(data));
    readOrder();
  };

  const values = {
    addProduct,
    product,
    readProduct,
    deletePrroduct,
    addOrder,
    readOrder,
    deleteOrder,
    order,
  };

  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default MainContext;
