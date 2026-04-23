import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axioxInstance from "../../utils/axiosInstance";
import { jwtDecode } from "jwt-decode";

const UserEdit = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profil, setProfil] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    getUser();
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

  const getUser = async () => {
    try {
      const response = await axioxInstance.get(
        `${import.meta.env.VITE_API_FRONTEND}/user`,
      );

      const findUser = response.data.data.find((u) => u.id == id);

      if (findUser) {
        setName(findUser?.name || "");
        setEmail(findUser?.email) || "";
        setProfil(findUser?.profil || "");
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
        name,
        email,
        password,
        profil,
      };
      await axioxInstance.patch(
        `${import.meta.env.VITE_API_FRONTEND}/user/${id}`,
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
      <form onSubmit={(e) => handleSubmit(e)}>
        <div>
          <label htmlFor="nama">Nama </label>
          <input
            value={name}
            type="text"
            id="nama"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="email">Email </label>
          <input
            value={email}
            type="text"
            id="email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="pass">Password </label>
          <input
            value={password}
            type="text"
            id="pass"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="profil">Profil </label>
          <input type="file" id="profil" onChange={handleChangeImage} />
          {preview && <img src={preview} alt="image previw" width={200} />}
        </div>
        <button disabled={loading} type="submit">
          Update
        </button>
      </form>
    </>
  );
};

export default UserEdit;
