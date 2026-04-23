import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import { NavLink, useNavigate } from "react-router-dom";
import imageLogin from "../../../public/food/login-bg.jpg";
import "./Login.css";
import { GiChefToque } from "react-icons/gi";
import { useState } from "react";
import { jwtDecode } from "jwt-decode";

const Login = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_FRONTEND}/login`,
        {
          name,
          password,
        },
      );

      const token = response.data.token.token;
      localStorage.setItem("token", token);

      const decode = jwtDecode(token);

      if (decode.role === "pelanggan") {
        navigate("/id-ID");
      } else {
        navigate("/id-ID/temu-menu/dashboard");
      }
    } catch (error) {
      console.log(error.response);
      alert(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSucces = async (credentialsResponse) => {
    try {
      const decode = jwtDecode(credentialsResponse.credential);
      console.log("Berhasil Login", decode);
      const res = await axios.post(
        `${import.meta.env.VITE_FRONTEND}/login/google`,
        {
          token: credentialsResponse.credential,
        },
      );
      const token = res.data.token;
      const decoded = jwtDecode(token);

      localStorage.setItem("token", token);
      localStorage.setItem("loginType", "google");

      if (decoded.role === "pelanggan") {
        navigate("/id-ID");
      } else {
        navigate("/temu-menu/dashboard");
      }
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleGoogleError = async () => {
    console.log("gagal");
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
            <h4>Selamat datang kembali!</h4>
            <p>Silahkan masukkan nama dan password akun</p>
            <div className="form-main">
              <form onSubmit={handleLogin}>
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
                  {loading ? "Login..." : "Login"}
                </button>
              </form>
              <div className="google-login">
                <p style={{ margin: "auto" }}>Atau masuk dengan Google</p>
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: "20px",
                  }}
                >
                  <GoogleLogin
                    onSuccess={handleGoogleSucces}
                    onError={handleGoogleError}
                  />
                </div>
              </div>
            </div>
            <div style={{ paddingTop: "20px", textAlign: "center" }}>
              <p style={{ margin: 0 }}>
                Belum punya akun?
                <NavLink to={"/temu-menu/signup"}>Sign Up</NavLink>
              </p>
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

export default Login;
