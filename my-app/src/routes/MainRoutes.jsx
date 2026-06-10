import React from "react";
import Home from "../pages/home/Home";
import Admin from "../pages/admin/Admin";
import { Route, Routes } from "react-router-dom";
import Order from "../pages/order/Order";

const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <Home />,
    },
    {
      link: "/admin",
      element: <Admin />,
    },
    {
      link: "/order",
      element: <Order />,
    },
  ];
  return (
    <Routes>
      {routes.map((item) => (
        <Route path={item.link} element={item.element} />
      ))}
    </Routes>
  );
};

export default MainRoutes;
