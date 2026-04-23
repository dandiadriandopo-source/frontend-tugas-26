import { Navigate, Route, Routes } from "react-router-dom";
import LandingPageKu from "./Page/LandingPageKu/LandingPageKu";
import "./index.css";
import Login from "./Page/Login/Login";
import Signup from "./Page/Signup/Signup";
import Dashboard from "./Page/Dashboard/Dashboard";
import Beranda from "./Page/Beranda/Beranda";
import Resep from "./Page/Resep/Resep";
import User from "./Page/User/User";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import EditResep from "./Page/Resep/EditResep";
import AddReseo from "./Page/Resep/AddReseo";
import UserAdd from "./Page/User/UserAdd";
import UserEdit from "./Page/User/UserEdit";
import ProdukBeranda from "./Page/ProdukBeranda/ProdukBeranda";

function App() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const getToken = localStorage.getItem("token");
    if (getToken) {
      const decode = jwtDecode(getToken);
      setUser(decode);
    }
  }, []);

  const page =
    user.role === "admin" ? "/id-ID/temu-menu/dashboard/beranda" : "id-ID";
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to={page} />} />
        <Route path="/id-ID" element={<LandingPageKu />} />
        <Route path="/temu-menu/login" element={<Login />} />
        <Route path="/temu-menu/signup" element={<Signup />} />
        <Route path="/temu-menu/beranda/produk" element={<ProdukBeranda />} />
        <Route path="/id-ID/temu-menu/dashboard" element={<Dashboard />}>
          <Route index element={<Beranda />} />
          <Route path="beranda" element={<Beranda />} />

          <Route path="resep" element={<Resep />} />
          <Route path="resep/edit/:id" element={<EditResep />} />
          <Route path="resep/add" element={<AddReseo />} />

          <Route path="user" element={<User />} />
          <Route path="user/edit/:id" element={<UserEdit />} />
          <Route path="user/add" element={<UserAdd />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
