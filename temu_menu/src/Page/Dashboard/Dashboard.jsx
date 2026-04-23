import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import Sidebar from "../../Components/Sidebar/Sidebar";
import { jwtDecode } from "jwt-decode";
import { Outlet, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const getToken = localStorage.getItem("token");
  const [user, setUser] = useState(null); // Mulai dengan null untuk loading state

  useEffect(() => {
    if (!getToken) {
      navigate("/temu-menu/login");
      return;
    }

    try {
      const decoded = jwtDecode(getToken);
      setUser(decoded);

      if (decoded.role === "pelanggan") {
        navigate("/id-ID");
      }
    } catch (error) {
      console.error("Token tidak valid", error);
      localStorage.removeItem("token");
      navigate("/temu-menu/login");
    }
  }, [getToken, navigate]);

  if (!user || user.role === "pelanggan") {
    return null;
  }

  return (
    <>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <aside style={{ width: "20vw" }}>
          <Sidebar />
        </aside>
        <main style={{ flexGrow: 1, padding: "10px" }}>
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default Dashboard;
