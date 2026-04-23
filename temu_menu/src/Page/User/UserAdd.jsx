import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";
import { jwtDecode } from "jwt-decode";
import "./UserAdd.css";

const UserAdd = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({});

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profil, setProfil] = useState(null);
  const [preview, setPreview] = useState(null);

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

  const handleSubmit = async (e) => {
    setLoading(true);

    e.preventDefault();
    try {
      const body = {
        name,
        email,
        password,
        profil,
      };
      await axioxInstance.post(
        `${import.meta.env.VITE_API_FRONTEND}/user`,
        body,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      navigate(-1);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    setProfil(file);
    setPreview(URL.createObjectURL(file));
  };
  return (
    <>
      <div className="container-useradd">
        <button className="btn-back" onClick={() => navigate(-1)}>
          ← Kembali
        </button>

        <div className="card">
          <h4 style={{ fontWeight: "bold", paddingTop: "30px" }}>
            Tambah User
          </h4>
          <form onSubmit={(e) => handleSubmit(e)} className="form-container">
            <div className="input-group">
              <input
                placeholder="Nama Lengkap"
                value={name}
                required
                type="text"
                id="nama"
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="input-group">
              <input
                placeholder="Email Address"
                value={email}
                required
                type="email"
                id="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <input
                placeholder="Password"
                value={password}
                required
                type="password"
                id="pass"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label htmlFor="profil" className="file-label">
                {preview ? "Ganti Foto Profil" : "Upload Foto Profil"}
              </label>
              <input
                required
                type="file"
                id="profil"
                className="file-input"
                onChange={handleChangeImage}
              />
              {preview && (
                <div className="preview-container">
                  <img
                    src={preview}
                    alt="image preview"
                    className="img-preview"
                  />
                </div>
              )}
            </div>

            <button disabled={loading} type="submit" className="btn-submit">
              {loading ? "Loading..." : "Tambah User"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default UserAdd;
