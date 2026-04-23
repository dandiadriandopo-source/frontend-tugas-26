import React, { useEffect, useState } from "react";
import "./Sidebar.css";
import { GiChefToque } from "react-icons/gi";
import { GoHomeFill } from "react-icons/go";
import { FaBook } from "react-icons/fa";
import { BiSolidContact } from "react-icons/bi";
import { jwtDecode } from "jwt-decode";
import adminPng from "../../../public/person/admin.png";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const getToken = localStorage.getItem("token");
  const [user, setUser] = useState({});

  useEffect(() => {
    if (getToken) {
      try {
        const decoded = jwtDecode(getToken);

        setUser(decoded);
      } catch (error) {
        console.error("Token tidak valid", error);
      }
    } else {
      navigate("/temu-menu/login");
    }
  }, []);
  return (
    <div style={{ padding: "10px" }}>
      <div className="sidebar-wrapper">
        <div className="sidebar-logo">
          <div
            style={{
              backgroundColor: "#FF9F29",
              padding: "9px",
              marginRight: "10px",
              borderRadius: "5px",
            }}
          >
            <GiChefToque
              style={{
                fontSize: "20px",
                color: "#FAF8F1",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#FAF8F1", fontSize: "15px" }}>
              Temu Menu
            </span>
            <span
              style={{ color: "#a1a1a1", margin: "0", fontWeight: "normal" }}
            >
              Dashboard
            </span>
          </div>
        </div>
        <div className="nav-item">
          <ul>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "active" : "")}
                to={"/id-ID/temu-menu/dashboard/beranda"}
              >
                <p>
                  <GoHomeFill
                    style={{ fontSize: "30px", paddingRight: "10px" }}
                  />
                  Beranda
                </p>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "active" : "")}
                to={"/id-ID/temu-menu/dashboard/resep"}
              >
                <p>
                  <FaBook style={{ fontSize: "24px", paddingRight: "10px" }} />
                  Resep
                </p>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "active" : "")}
                to={"/id-ID/temu-menu/dashboard/user"}
              >
                <p>
                  <BiSolidContact
                    style={{ fontSize: "28px", paddingRight: "10px" }}
                  />
                  User
                </p>
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="sidebar-profile">
          <img
            src={adminPng}
            style={{ height: "40px", borderRadius: "40px" }}
            alt="profile.jpg"
          />
          <div>
            <p>
              <strong style={{ color: "#FF9F29" }}>Administrator</strong>
            </p>
            <p>{user?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
