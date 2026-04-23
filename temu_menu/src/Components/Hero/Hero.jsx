import { useNavigate } from "react-router-dom";
import "./Hero.css";
import { useState } from "react";
import { jwtDecode } from "jwt-decode";

const Hero = () => {
  const navigate = useNavigate();

  const handleCTA = () => {
    const getToken = localStorage.getItem("token");
    if (getToken) {
      navigate("/temu-menu/beranda/produk");
    } else {
      navigate("/temu-menu/login");
    }
  };
  return (
    <div className="container">
      <div className="hero">
        <div className="hero-desc">
          <h2>Bawa Cita Rasa Dunia ke Meja Makan Anda.</h2>
          <p>
            Dari Pasta Carbonara autentik Roma hingga Ramen kaya rempah dari
            Tokyo. Jelajahi ribuan menu internasional terbaik dengan resep
            orisinal dan panduan langkah demi langkah.
          </p>
          <button onClick={handleCTA}>Mulai Menjelajah</button>
        </div>
        <div className="hero-image"></div>
      </div>
    </div>
  );
};

export default Hero;
