import { useEffect, useState } from "react";
import "./LandingPageNav.css";
import { GiChefToque } from "react-icons/gi";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const LandingPageNav = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({});

  useEffect(() => {
    const getToken = localStorage.getItem("token");
    if (getToken) {
      try {
        const decoded = jwtDecode(getToken);
        setUser(decoded);
      } catch (error) {
        console.error("Token tidak valid", error);
      }
    }
  }, []);

  const handleLogout = () => {
    const confir = confirm("Anda yakin ingin logout?");

    if (confir) {
      localStorage.removeItem("token");
      navigate("/temu-menu/login");
    } else {
      return;
    }
  };

  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <div className="container">
      <div className="land-nav-wrapper">
        <div className="logo">
          <GiChefToque style={{ fontSize: "20px", color: "#FF9F29" }} />
          <span style={{ color: "#2C3333" }}>Temu Menu</span>
        </div>
        <div className="nav-menu">
          <ul>
            <li>Bahasa</li>
            <li>Tentang Kami</li>
            {!isLoggedIn ? (
              <>
                <li>
                  <NavLink to={"/temu-menu/login"}>Login</NavLink>
                </li>
                <li>
                  <NavLink to={"/temu-menu/signup"}>Sign Up</NavLink>
                </li>
              </>
            ) : (
              <>
                <li>
                  {user?.username?.slice(0, 1).toUpperCase() +
                    user?.username?.slice(1, 5)}
                </li>
                <li>
                  <button className="btn-logout" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LandingPageNav;
