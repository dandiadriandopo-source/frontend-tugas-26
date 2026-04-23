import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import { NavLink, useNavigate } from "react-router-dom";
import imageLogin from "../../../public/food/login-bg.jpg";
import { GiChefToque } from "react-icons/gi";
import { useState } from "react";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});

  const handleRegis = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${import.meta.env.VITE_API_FRONTEND}/register`, {
        name,
        email,
        password,
      });

      navigate("/temu-menu/login");
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="blur">
        <div className="login-main">
          <div className="form-login">
            <div className="logo">
              <GiChefToque style={{ fontSize: "30px", color: "#FF9F29" }} />
              <span
                style={{
                  color: "#2C3333",
                  fontSize: "15px",
                  fontWeight: "bold",
                }}
              >
                Temu Menu
              </span>
            </div>
            <h4>Selamat datang!</h4>
            <p>Silahkan masukkan nama dan password akun</p>
            <div className="form-main">
              <form onSubmit={handleRegis}>
                <div className="input">
                  <label style={{ color: "gray" }} htmlFor="name">
                    Nama
                  </label>
                  <input
                    type="text"
                    id="name"
                    autoComplete="current username"
                    placeholder="Masukkan nama"
                    required
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                  />
                </div>
                <div className="input">
                  <label style={{ color: "gray" }} htmlFor="email">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    autoComplete="current username"
                    placeholder="Masukkan email"
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                  />
                </div>
                <div className="input">
                  <label style={{ color: "gray" }} htmlFor="pass">
                    Password
                  </label>
                  <input
                    type="password"
                    id="pass"
                    placeholder="******"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    value={password}
                    autoComplete="current-password"
                  />
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "5px" }}
                >
                  <input type="checkbox" />
                  <span>
                    <small>Remember Me</small>
                  </span>
                </div>
                <button
                  className={loading ? "inActive" : ""}
                  disabled={loading}
                  type="submit"
                >
                  {loading ? "Sign up..." : "Sign up"}
                </button>
                <div style={{ paddingTop: "5px" }}>
                  <p>
                    sudah punya akun?
                    <NavLink to={"/temu-menu/login"}>Login</NavLink>
                  </p>
                </div>
              </form>
            </div>
          </div>
          <div className="image-login">
            <img src={imageLogin} alt="login-image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
