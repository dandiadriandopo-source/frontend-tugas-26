import React from "react";
import "./Footerku.css";
import { GiChefToque } from "react-icons/gi";

const Footerku = () => {
  return (
    <div className="footer-wrapper">
      <div className="logo-footer">
        <h4>
          <GiChefToque />
          Temu Menu
        </h4>
      </div>
      <div>
        <p>Bawa Cita Rasa Dunia ke Meja Makan Anda.</p>
        <p>&copy; 2026 Temu Menu. All rights reserved</p>
      </div>
    </div>
  );
};

export default Footerku;
