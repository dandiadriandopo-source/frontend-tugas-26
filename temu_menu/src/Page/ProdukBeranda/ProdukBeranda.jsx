import React, { useEffect, useState } from "react";
import axioxInstance from "../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import cardImage from "../../../public/food/card-landing.jpeg";
import { BiSolidLike, BiLike } from "react-icons/bi";
import { MdOutlineBookmark, MdAccessTime } from "react-icons/md";
import { jwtDecode } from "jwt-decode";
import "./ProdukBeranda.css";

const ProdukBeranda = () => {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [by, setBy] = useState("title");
  const [liked, setLiked] = useState([]);
  const [user, setUser] = useState({});
  const [step, setStep] = useState([]);

  const [detail, setDetail] = useState([]);

  useEffect(() => {
    getLiked();
    getRecipes();
    getStep();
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

  const getLiked = async () => {
    try {
      const response = await axioxInstance.get(
        `${import.meta.env.VITE_API_FRONTEND}/act`,
      );
      setLiked(response.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const getRecipes = async () => {
    try {
      const response = await axioxInstance.get(
        `${import.meta.env.VITE_API_FRONTEND}/recipes`,
      );
      setRecipes(response.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const getStep = async () => {
    try {
      const response = await axioxInstance.get(
        `${import.meta.env.VITE_API_FRONTEND}/steps`,
      );
      setDetail(response.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleDetail = (idResep) => {
    const findStep = detail.filter((d) => d.recipes_id == idResep);
    setStep(findStep);
  };

  const handleLike = async (idResep) => {
    if (!user?.id) return alert("Sesi anda berakhir, silakan login ulang.");

    try {
      await axioxInstance.post(
        `${import.meta.env.VITE_API_FRONTEND}/act/${idResep}/like`,
        { user_id: user.id },
      );
      await getLiked();
    } catch (error) {
      console.log("Error Like:", error.response);
    }
  };

  const handleSave = async (idResep) => {
    if (!user?.id) return alert("Sesi anda berakhir, silakan login ulang.");

    try {
      await axioxInstance.post(
        `${import.meta.env.VITE_API_FRONTEND}/act/${idResep}/save`,
        { user_id: user?.id },
      );
      await getLiked();
    } catch (error) {
      console.log(error.response);
    }
  };

  const stats = (() => {
    if (!Array.isArray(liked)) return {};
    return liked.reduce((acc, curr) => {
      const rid = String(curr.recipes_id);
      if (!acc[rid]) acc[rid] = { like: 0, save: 0 };

      const type = curr.type?.toLowerCase();
      if (acc[rid][type] !== undefined) {
        acc[rid][type]++;
      }
      return acc;
    }, {});
  })();

  const displayData = recipes.filter((r) => {
    const field = by === "title" ? r.title : r.country;
    return field?.toLowerCase().includes(search.toLowerCase());
  });

  const handleLogout = () => {
    if (window.confirm("Anda yakin ingin logout?")) {
      localStorage.removeItem("token");
      navigate("/temu-menu/login");
    }
  };

  return (
    <div className="container-product">
      <>
        {step.length !== 0 && (
          <div className="modal-overlay" onClick={() => setStep([])}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Langkah Memasak</h2>
                <button className="close-btn" onClick={() => setStep([])}>
                  &times;
                </button>
              </div>
              <div className="modal-body">
                {step.map((s) => (
                  <div key={s.id} className="step-item">
                    <div className="step-number">{s.step_number}</div>
                    <div className="step-text">
                      <p>{s.instruction}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="modal-footer">
                <button className="btn-tutup" onClick={() => setStep([])}>
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </>
      <header className="main-header">
        <div className="header-brand">
          <h1>
            Temu <span>Menu</span>
          </h1>
          <div className="search-bar">
            <input
              type="text"
              placeholder={`Cari berdasarkan ${by === "title" ? "nama resep" : "negara"}...`}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="filter-group">
              <button
                className={by === "country" ? "active" : ""}
                onClick={() => setBy("country")}
              >
                Negara
              </button>
              <button
                className={by === "title" ? "active" : ""}
                onClick={() => setBy("title")}
              >
                Nama
              </button>
            </div>
          </div>
        </div>
        <div>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>{" "}
          <button className="btn-kembali" onClick={() => navigate("/id-ID")}>
            kembali
          </button>
        </div>
      </header>
      <section className="category-section">
        {["asia", "eropa", "amerika", "timur"].map((cat, i) => (
          <div key={i} className="category-tag">
            {cat}
          </div>
        ))}
      </section>
      <main className="recipe-grid">
        {displayData.map((r) => {
          const isUserLiked = liked.some(
            (l) =>
              String(l.recipes_id) === String(r.id) &&
              String(l.user_id) === String(user.id) &&
              l.type === "like",
          );

          const isUserSaved = liked.some(
            (l) =>
              String(l.recipes_id) === String(r.id) &&
              String(l.user_id) === String(user.id) &&
              l.type === "save",
          );

          return (
            <div key={r.id} className="recipe-card">
              <div className="card-image-wrapper">
                <img src={cardImage} alt={r.title} />
                {r.is_premium && <span className="badge-premium">Premium</span>}
              </div>

              <div className="card-content">
                <div className="card-info">
                  <span className="recipe-country">{r.country}</span>
                  <h3>{r.title}</h3>
                  <div className="recipe-meta">
                    <span>
                      <MdAccessTime /> {r.cook_time || 0} menit
                    </span>
                    <span>•</span>
                    <span>{r.category}</span>
                  </div>
                </div>

                <div className="card-stats">
                  <div className="stat-item">
                    <BiSolidLike
                      className="icon-like"
                      style={{ color: isUserLiked ? "#FF9F29" : "#ccc" }}
                    />
                    {stats[r.id]?.like || 0}
                  </div>
                  <div className="stat-item">
                    <MdOutlineBookmark
                      className="icon-save"
                      style={{ color: isUserSaved ? "#FF9F29" : "#ccc" }}
                    />
                    {stats[r.id]?.save || 0}
                  </div>
                </div>

                <div className="card-actions">
                  <button
                    onClick={() => handleDetail(r.id)}
                    className="btn-detail"
                  >
                    Lihat Resep
                  </button>
                  <div className="btn-group-action">
                    <button onClick={() => handleLike(r.id)} title="Like">
                      {isUserLiked ? (
                        <BiSolidLike style={{ color: "#FF9F29" }} />
                      ) : (
                        <BiLike />
                      )}
                    </button>

                    <button onClick={() => handleSave(r.id)} title="Save">
                      {isUserSaved ? (
                        <MdOutlineBookmark style={{ color: "#FF9F29" }} />
                      ) : (
                        <MdOutlineBookmark />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
};

export default ProdukBeranda;
