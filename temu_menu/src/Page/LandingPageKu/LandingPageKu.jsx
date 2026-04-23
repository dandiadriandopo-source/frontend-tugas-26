import React, { useEffect, useState } from "react";
import "./LandingPageKu.css";
import LandingPageNav from "../../Components/LandingPageNav/LandingPageNav";
import Hero from "../../Components/Hero/Hero";
import { BiSolidFoodMenu } from "react-icons/bi";
import { GiMeal, GiEarthAmerica } from "react-icons/gi";
import { MdOutlineWhatshot } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import cardImage from "../../../public/food/card-landing.jpeg";
import testiImage from "../../../public/person/testi.png";
import Footerku from "../../Components/Footerku/Footerku";
import { PiBowlFoodFill } from "react-icons/pi";
import { RiArrowDropRightLine } from "react-icons/ri";
import { jwtDecode } from "jwt-decode";
import { NavLink } from "react-router-dom";

const LandingPageKu = () => {
  const dummyMenu = [
    { rate: 4.1, nama: "Beef Wallington", negara: "inggris" },
    { rate: 4, nama: "Pad Thai", negara: "Thailand" },
    { rate: 4.6, nama: "Tacos al Pastor", negara: "Meksiko" },
    { rate: 4.9, nama: "Ratatouille", negara: "Prancis" },
    { rate: 4.9, nama: "Rendang", negara: "Indonesia" },
  ];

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

  const isLoggedIn = !!localStorage.getItem("token");

  const listCategory = [
    { id: 1, category: "asia" },
    { id: 2, category: "eropa" },
    { id: 3, category: "amerika" },
    { id: 4, category: "timur" },
  ];
  return (
    <div className="container-landing-page">
      <LandingPageNav />
      <Hero />
      {/* MENU POPULAR */}
      <div className="menu-populer-wrapper">
        <h4
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "50px",
          }}
        >
          Menu Terpopuler Pekan Ini
          <MdOutlineWhatshot style={{ color: "#FF9F29", marginLeft: "5px" }} />
        </h4>
        <div className="menu-populer">
          {dummyMenu.map((menu) => (
            <div key={menu.nama} className="menu-card">
              <img src={cardImage} alt={menu.nama} />
              <div className="menu-info">
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <h5>{menu.nama}</h5>
                  <span className="rate-tag">
                    {menu.rate} <FaStar />
                  </span>
                </div>
                <p
                  style={{
                    color: "grey",
                    fontSize: "0.9rem",
                    marginTop: "5px",
                  }}
                >
                  {menu.negara}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="key-benefits">
        <h4 style={{ fontWeight: "bold", margin: "20px" }}>
          Pengalaman Kuliner Global dalam Genggaman
        </h4>
        <ul>
          <li>
            <div className="benefit-number">
              <h1>
                <BiSolidFoodMenu />
              </h1>
            </div>
            <div className="desc-key-benefit">
              <h5>Kurasi Koki Dunia</h5>
              <p>
                Semua menu dikurasi oleh koki profesional untuk menjamin
                keaslian rasa dan kualitas bahan
              </p>
            </div>
          </li>
          <li>
            <div className="benefit-number">
              <h1>
                <GiEarthAmerica />
              </h1>
            </div>
            <div className="desc-key-benefit">
              <h5>Filter Berdasarkan Kawasan</h5>
              <p>
                Ingin masakan Mediterania, Asia Timur, atau Amerika Latin?
                Temukan hanya dengan satu ketukan.
              </p>
            </div>
          </li>
          <li>
            <div className="benefit-number">
              <h1>
                <GiMeal />
              </h1>
            </div>
            <div className="desc-key-benefit">
              <h5>Panduan memasak lengkap</h5>
              <p>
                Pelajari cara memasak berbagai jenis makanan dari seluruh dunia
                dengan mudah dan menyenangkan
              </p>
            </div>
          </li>
        </ul>
      </div>

      {/* TESTIMONIAL */}

      {isLoggedIn ? (
        <>
          <div className="category-wrapper">
            <h4 style={{ fontWeight: "bold", textAlign: "center" }}>
              Pengalaman Kuliner Global dalam Genggaman
            </h4>
            <div className="category-side">
              {listCategory.map((l) => (
                <div key={l.id} className="card-category">
                  <p>{l.category}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div
            style={{
              backgroundColor: "#FAF8F1",
              textAlign: "center",
              paddingTop: "40px",
            }}
          >
            <h4 style={{ margin: "0", fontWeight: "bold" }}>
              Apa yang client kami katakan
            </h4>
          </div>
          <div className="container-ie">
            <div className="testi-wrapper">
              <div className="testi-desc">
                <div>
                  <FaStar style={{ color: "#FF9F29" }} />
                  <FaStar style={{ color: "#FF9F29" }} />
                  <FaStar style={{ color: "#FF9F29" }} />
                  <FaStar style={{ color: "#FF9F29" }} />
                  <FaStar style={{ color: "#FF9F29" }} />
                </div>
                <p>
                  "Temu Menu mengubah dapur saya menjadi restoran bintang lima.
                  Resepnya sangat presisi dan mudah diikuti bahkan untuk pemula
                  seperti saya!"
                </p>
                <h5 style={{ fontWeight: "bold" }}>
                  — Sarah K., Food Enthusiast
                </h5>
                <span>
                  <small>November 2025</small>
                </span>
              </div>
              <img src={testiImage} height={300} alt="testi.png" />
            </div>
          </div>
        </>
      )}

      {/* MEMBER SUBSCRIPTION */}
      <div className="subs-wrapper">
        <h4>Buka semua akses rasa</h4>
        <div className="subs-card-wrapper">
          <div className="subs-card">
            <div className="subs-title">
              <div
                style={{
                  padding: "5px",
                  borderRadius: "5px",
                  marginRight: "5px",
                }}
              >
                <PiBowlFoodFill
                  style={{ fontSize: "20px", color: "#2C3333" }}
                />
              </div>
              <h5 style={{ margin: 0, fontWeight: "bold", color: "#2C3333" }}>
                Gourmet Pro (Paling Populer)
              </h5>
            </div>
            <div>
              <div className="price">
                <h2 style={{ fontWeight: "bold", margin: "0" }}>Rp 49.000</h2>
                <span style={{ marginLeft: "10px" }}>/bulan</span>
              </div>
              <p style={{ color: "grey" }}>
                Dirancang untuk food enthusiast yang ingin menguasai teknik
                memasak tingkat lanjut dan variasi menu yang lebih eksotis.
              </p>
            </div>
            <div className="list-benefit">
              <ul>
                <li>
                  <div>
                    <RiArrowDropRightLine
                      style={{ fontSize: "20px", color: "#FF9F29" }}
                    />
                  </div>
                  <p>
                    Akses Tak Terbatas ke 5.000+ Menu: Buka seluruh arsip
                    makanan dari 5 benua, termasuk menu musiman dan hidangan
                    penutup yang rumit.
                  </p>
                </li>
                <li>
                  <div>
                    <RiArrowDropRightLine
                      style={{ fontSize: "20px", color: "#FF9F29" }}
                    />
                  </div>
                  <p>
                    Video Masterclass Eksklusif: Tutorial mendalam dari koki
                    berpengalaman mengenai teknik profesional seperti sous-vide,
                    pastry art, hingga manajemen dapur.
                  </p>
                </li>
                <li>
                  <div>
                    <RiArrowDropRightLine
                      style={{ fontSize: "20px", color: "#FF9F29" }}
                    />
                  </div>
                  <p>
                    Bebas Iklan: Pengalaman memasak yang mulus tanpa gangguan
                    iklan video atau banner saat Anda sedang sibuk di dapur.
                  </p>
                </li>
                <li>
                  <div>
                    <RiArrowDropRightLine
                      style={{ fontSize: "20px", color: "#FF9F29" }}
                    />
                  </div>
                  <p>
                    Akses Offline: Simpan resep dan video tutorial favorit Anda
                    ke dalam aplikasi untuk diakses kapan saja tanpa koneksi
                    internet.
                  </p>
                </li>
              </ul>
            </div>
            <button>Berlangganan</button>
          </div>

          <div className="subs-card">
            <div className="subs-title">
              <div
                style={{
                  padding: "5px",
                  borderRadius: "5px",
                  marginRight: "5px",
                }}
              >
                <PiBowlFoodFill
                  style={{ fontSize: "20px", color: "#2C3333" }}
                />
              </div>
              <h5 style={{ margin: 0, fontWeight: "bold", color: "#2C3333" }}>
                Culinary Elite (Pengalaman Mewah)
              </h5>
            </div>
            <div>
              <div className="price">
                <h2 style={{ fontWeight: "bold", margin: "0" }}>Rp 129.000</h2>
                <span style={{ marginLeft: "10px" }}>/bulan</span>
              </div>
              <p style={{ color: "grey" }}>
                Pilihan terbaik bagi Anda yang menganggap memasak adalah sebuah
                perjalanan budaya dan gaya hidup.
              </p>
            </div>
            <div className="list-benefit">
              <ul>
                <li>
                  <div>
                    <RiArrowDropRightLine
                      style={{ fontSize: "20px", color: "#FF9F29" }}
                    />
                  </div>
                  <p>
                    Semua Fitur Gourmet Pro: Termasuk akses tanpa batas dan
                    fitur cerdas lainnya.
                  </p>
                </li>
                <li>
                  <div>
                    <RiArrowDropRightLine
                      style={{ fontSize: "20px", color: "#FF9F29" }}
                    />
                  </div>
                  <p>
                    Sesi Live Cooking Bulanan: Ikuti kelas memasak interaktif
                    secara langsung via aplikasi dan berinteraksi langsung
                    dengan koki internasional.
                  </p>
                </li>
                <li>
                  <div>
                    <RiArrowDropRightLine
                      style={{ fontSize: "20px", color: "#FF9F29" }}
                    />
                  </div>
                  <p>
                    E-Magazine Bulanan: Dapatkan majalah digital eksklusif yang
                    membahas sejarah kuliner, tren makanan global, dan profil
                    koki dunia setiap bulannya.
                  </p>
                </li>
                <li>
                  <div>
                    <RiArrowDropRightLine
                      style={{ fontSize: "20px", color: "#FF9F29" }}
                    />
                  </div>
                  <p>
                    Prioritas Dukungan Pelanggan: Jalur khusus untuk konsultasi
                    teknis atau pertanyaan seputar resep yang akan dijawab
                    langsung oleh tim ahli kami.
                  </p>
                </li>
              </ul>
            </div>
            <button>Berlangganan</button>
          </div>
        </div>
      </div>
      <Footerku />
    </div>
  );
};

export default LandingPageKu;
