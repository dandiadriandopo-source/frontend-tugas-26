import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import axioxInstance from "../../utils/axiosInstance";
import "./Resep.css";
import cardImage from "../../../public/food/card-landing.jpeg";
import { useNavigate } from "react-router-dom";

const Resep = () => {
  const navigate = useNavigate();

  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState([]);
  const [by, setBy] = useState("title");

  useEffect(() => {
    getRecipes();
  }, []);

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

  const filteredDataByTitle = recipes.filter((recipe) => {
    return recipe.title?.toLowerCase().includes(search);
  });

  const filteredDataByCountry = recipes.filter((recipe) => {
    return recipe.country?.toLowerCase().includes(search);
  });

  const data = by === "title" ? filteredDataByTitle : filteredDataByCountry;

  const handleEdit = (id) => {
    navigate(`/id-ID/temu-menu/dashboard/resep/edit/${id}`);
  };

  const handleDelete = async (id) => {
    const confir = window.confirm("Yakin ingin menghapus resep ini?");
    if (confir) {
      await axioxInstance.delete(
        `${import.meta.env.VITE_API_FRONTEND}/recipes/${id}`,
      );

      getRecipes();
      window.alert("Data resep dihapus");
      return;
    } else {
      return;
    }
  };

  const handleAdd = () => {
    navigate("/id-ID/temu-menu/dashboard/resep/add");
  };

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
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          paddingRight: "20px",
          justifyContent: "space-between",
        }}
      >
        <div>
          <input
            style={{
              marginTop: "20px",
              padding: "5px 15px",
              width: "600px",
              border: 0,
              borderRadius: "10px 0 0 10px",
              backgroundColor: "#f4f4f4",
            }}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder={
              by === "country"
                ? "cari berdasarkan negara"
                : "cari berdasarkan nama"
            }
          />
          <button
            onClick={() => setBy("country")}
            disabled={by === "country"}
            style={{
              borderRadius: "0px 0px 0px 0px",
              backgroundColor: "#ff9f2975",
              border: "1px solid #FF9F29",
              padding: "5px 15px",
            }}
          >
            By negara
          </button>
          <button
            onClick={() => setBy("title")}
            disabled={by === "title"}
            style={{
              borderRadius: "0px 8px 8px 0px",
              backgroundColor: "#ff9f2975",
              border: "1px solid #FF9F29",
              padding: "5px 15px",
            }}
          >
            by nama
          </button>
        </div>
        <div style={{ marginTop: "20px" }}>
          <button
            style={{
              border: 0,
              borderRadius: "5px",
              backgroundColor: "#FF9F29",
              color: "black",
              padding: "5px 15px",
              marginRight: "10px",
            }}
            onClick={() => handleAdd()}
          >
            Tambah Resep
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
      <h4
        style={{ fontWeight: "bold", padding: "10px 0px", paddingTop: "20px" }}
      >
        Daftar Resep Temu Menu
      </h4>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {search.length === 0
          ? recipes.map((r, i) => (
              <div key={i} className="card-recipes">
                <img src={cardImage} width={100} alt={r?.title} />
                <div className="desc-recipes">
                  <h4 style={{ color: "#FF9F29" }}>
                    {r?.title.length > 9
                      ? r?.title.slice(0, 9) + "..."
                      : r?.title}
                  </h4>
                  <p>
                    {r?.country} - {r?.category}
                  </p>
                </div>
                <div className="recipes-button">
                  <button
                    style={{
                      border: 0,
                      backgroundColor: "#88A47C",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      marginRight: "10px",
                      marginTop: "10px",
                    }}
                    onClick={() => handleEdit(r?.id)}
                  >
                    Edit
                  </button>
                  <button
                    style={{
                      border: 0,
                      backgroundColor: "#88A47C",
                      padding: "5px 10px",
                      borderRadius: "5px",
                    }}
                    onClick={() => handleDelete(r?.id)}
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))
          : data.map((f, i) => (
              <div key={i} className="card-recipes">
                <img src={cardImage} width={100} alt={f?.title} />
                <div>
                  <h4>{f?.title}</h4>
                  <p>{f?.country}</p>
                </div>
              </div>
            ))}
      </div>
    </>
  );
};

export default Resep;
