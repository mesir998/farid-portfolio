import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#0B1121]">
      <Navbar />

      <main className="flex-grow pt-20">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
