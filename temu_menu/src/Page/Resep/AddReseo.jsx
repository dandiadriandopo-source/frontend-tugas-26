import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";
import "./Addresep.css";

const AddReseo = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({});

  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [cookTime, setCookTime] = useState(10);
  const [premium, setPremium] = useState(false);
  const [url, setUrl] = useState(null);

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
    e.preventDefault();
    setLoading(true);
    try {
      const body = {
        user_id: user?.id,
        title,
        country,
        category,
        cookTime,
        premium,
        url,
      };
      await axioxInstance.post(
        `${import.meta.env.VITE_API_FRONTEND}/recipes`,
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

  return (
    <div className="menu-container">
      <button className="btn-back" onClick={() => navigate(-1)}>
        &larr; Kembali
      </button>

      <h4 className="title">Tambah Menu</h4>

      <form className="form-card" onSubmit={(e) => handleSubmit(e)}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nama">Nama Makanan</label>
            <input
              type="text"
              placeholder="Contoh: Nasi Goreng"
              onChange={(e) => setTitle(e.target.value)}
              id="nama"
            />
          </div>

          <div className="form-group">
            <label htmlFor="country">Asal Negara</label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              id="country"
            >
              <option value="" disabled>
                - Pilih Negara -
              </option>
              <option value="Indonesia">Indonesia</option>
              {/* ... option lainnya ... */}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="kategori">Kategori Makanan</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            id="kategori"
          >
            <option value="" disabled>
              - Pilih Kategori -
            </option>
            <option value="eropa">Eropa</option>
            <option value="asia">Asia</option>
            <option value="timur">Timur</option>
            <option value="amerika">Amerika</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="time">Waktu Masak (Menit)</label>
          <input
            type="number"
            placeholder="30"
            onChange={(e) => setCookTime(e.target.value)}
            id="time"
          />
        </div>

        <div className="form-group">
          <label htmlFor="premium">Tipe Menu</label>
          <select
            value={premium}
            onChange={(e) => setPremium(e.target.value)}
            id="premium"
          >
            <option value="false">Regular</option>
            <option value="true">Premium</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="img">Foto Makanan</label>
          <input
            type="file"
            id="img"
            onChange={(e) => setUrl(e.target.files[0])}
          />
        </div>

        <button className="btn-submit" disabled={loading} type="submit">
          {loading ? "Memproses..." : "Tambah Menu"}
        </button>
      </form>
    </div>
  );
};

export default AddReseo;
