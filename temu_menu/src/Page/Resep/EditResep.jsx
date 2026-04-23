import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";
import "./EditResep.css";

const EditResep = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [editedRecipe, setEditedRecipes] = useState({});

  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [cookTime, setCookTime] = useState(10);
  const [premium, setPremium] = useState(false);
  const [url, setUrl] = useState({});
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    getRecipes();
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

  const { id } = useParams();

  const getRecipes = async () => {
    try {
      const response = await axioxInstance.get(
        `${import.meta.env.VITE_API_FRONTEND}/recipes`,
      );

      const findResep = response.data.data.find((d) => d.id == id);
      console.log(findResep);

      if (findResep) {
        setTitle(findResep.title || "");
        setCountry(findResep.country || "");
        setCategory(findResep.category || "");
        setCookTime(findResep.cook_time || 0);
        setPremium(findResep.is_premium || false);
        setEditedRecipes(findResep);
      }
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleSubmit = async (e) => {
    setLoading(true);

    e.preventDefault();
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
      await axioxInstance.patch(
        `${import.meta.env.VITE_API_FRONTEND}/recipes/${id}`,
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
    setUrl(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="menu-container">
      <button className="btn-back" onClick={() => navigate(-1)}>
        &larr; Kembali
      </button>

      <h4 className="title">Edit Menu</h4>

      <form className="form-card" onSubmit={(e) => handleSubmit(e)}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nama">Nama Makanan</label>
            <input
              type="text"
              placeholder="Masukkan nama makanan"
              onChange={(e) => setTitle(e.target.value)}
              id="nama"
              value={title}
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
              <option value="Amerika Serikat">Amerika Serikat</option>
              <option value="China">China</option>
              <option value="Jepang">Jepang</option>
              <option value="Korea Selatan">Korea Selatan</option>
              <option value="Thailand">Thailand</option>
              {/* Tambahkan negara lainnya jika perlu */}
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
            value={cookTime}
            type="number"
            onChange={(e) => setCookTime(e.target.value)}
            id="time"
          />
        </div>

        <div className="form-group">
          <label htmlFor="premium">Tipe Layanan</label>
          <select
            value={premium}
            onChange={(e) => setPremium(e.target.value)}
            id="premium"
          >
            <option value="true">Premium</option>
            <option value="false">Regular</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="img">Foto Makanan</label>
          <input
            type="file"
            id="img"
            accept="image/*"
            onChange={handleChangeImage}
            className="file-input"
          />
          {preview && (
            <div className="image-preview-container">
              <img src={preview} alt="Preview" className="image-preview" />
            </div>
          )}
        </div>

        <button className="btn-submit" disabled={loading} type="submit">
          {loading ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </form>
    </div>
  );
};

export default EditResep;
