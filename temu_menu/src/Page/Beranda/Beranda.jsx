import React, { useEffect, useState } from "react";
import axioxInstance from "../../utils/axiosInstance";
import "./Beranda.css";
import { TiUser } from "react-icons/ti";
import { IoBookmarks } from "react-icons/io5";
import { RiBookMarkedFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

const Beranda = () => {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [resRecipes, resUser] = await Promise.all([
        axioxInstance.get(`${import.meta.env.VITE_API_FRONTEND}/recipes`),
        axioxInstance.get(`${import.meta.env.VITE_API_FRONTEND}/user`),
      ]);

      setRecipes(resRecipes.data.data);
      setUsers(resUser.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const today = new Date().toISOString().split("T")[0];
  const menuBaru = recipes.filter((r) => r.createdAt.split("T")[0] === today);

  const handleLogout = () => {
    const confir = window.confirm("Anda yakin ingin logout?");

    if (confir) {
      localStorage.removeItem("token");
      navigate("/temu-menu/login");
    } else {
      return;
    }
  };

  return (
    <div className="beranda-wrapper">
      <div style={{ display: "flex" }}>
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "76vw",
              margin: "20px 0px",
            }}
          >
            <input
              type="text"
              style={{
                width: "600px",
                border: "0",
                borderRadius: "5px",
                backgroundColor: "#f5f5f5",
                padding: "5px 15px",
              }}
              placeholder="Cari sesuatu ..."
            />
            <div>
              <button
                style={{
                  marginRight: "10px",
                  border: 0,
                  padding: "5px 15px",
                  borderRadius: "5px",
                  color: "#fff",
                  backgroundColor: "#2C3333",
                }}
              >
                Dark Mode
              </button>
              <button
                style={{
                  border: 0,
                  borderRadius: "5px",
                  backgroundColor: "#eb3030",
                  color: "#fff",
                  padding: "5px 15px",
                }}
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="banner">
        <h4 style={{ fontWeight: "bold", padding: "10px 0px" }}>
          Selamat datang Administrator!
        </h4>
      </div>
      <div className="card-stats-wrapper">
        <div className="card menu">
          <IoBookmarks style={{ fontSize: "19px", marginBottom: "15px" }} />
          <h5 style={{ fontWeight: "bold" }}>Resep</h5>
          <div className="qty">
            <h4 style={{ margin: "0 5px 0 0" }}>{recipes.length}</h4>
            <span>menu</span>
          </div>
        </div>
        <div className="card user">
          <TiUser style={{ fontSize: "25px", marginBottom: "15px" }} />
          <h5 style={{ fontWeight: "bold" }}>User</h5>
          <div className="qty">
            <h4 style={{ margin: "0 5px 0 0" }}>{users.length}</h4>
            <span>user</span>
          </div>
        </div>

        <div className="card user">
          <RiBookMarkedFill
            style={{ fontSize: "20px", marginBottom: "15px" }}
          />
          <h5 style={{ fontWeight: "bold" }}>Menu Baru</h5>
          <div className="qty">
            <h4 style={{ margin: "0 5px 0 0" }}>{menuBaru.length}</h4>
            <span>menu baru</span>
          </div>
        </div>
      </div>

      {/* CHARTS */}
      <div></div>
    </div>
  );
};

export default Beranda;
