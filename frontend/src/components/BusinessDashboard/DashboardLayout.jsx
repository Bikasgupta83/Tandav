import { useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout({ children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#171717]">
      <Sidebar
        open={open}
        onClose={() => setOpen(false)}
        onLogout={logout}
      />

      <div className="min-h-screen lg:pl-64">
        <Header onMenu={() => setOpen(true)} />

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}