import React from "react";
import MyRoutes from "../routes/MyRoutes";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import CartItems from "../components/CartItems";

const MainLayout = () => {
  return (
    <div className="h-screen bg-midnight relative">
      <Navbar />

      <div className="mt-19">
        <Outlet />
      </div>

      <CartItems/>
    </div>
  );
};

export default MainLayout;
