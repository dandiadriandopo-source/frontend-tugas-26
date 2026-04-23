import React, { useEffect, useState } from "react";
import axioxInstance from "../../utils/axiosInstance";
import defProfile from "../../../public/person/user.png";
import { useNavigate } from "react-router-dom";
import "./User.css";

const User = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState([]);
  const [search, setSearch] = useState([]);
  const [listUser, setListUser] = useState([]);

  useEffect(() => {
    getuser();
  }, []);

  const getuser = async () => {
    try {
      const response = await axioxInstance.get(
        `${import.meta.env.VITE_API_FRONTEND}/user`,
      );

      console.log(response.data.data);

      setListUser(response.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const filteredUser = listUser.filter((list) => {
    return list.name?.toLowerCase().includes(search);
  });

  const handleEdit = (id) => {
    navigate(`/id-ID/temu-menu/dashboard/user/edit/${id}`);
  };

  const handleAdd = () => {
    navigate("/id-ID/temu-menu/dashboard/user/add");
  };

  const handleDelete = async (id) => {
    try {
      const confir = window.confirm("Yakin ingin menghapus user?");
      if (confir) {
        await axioxInstance.delete(
          `${import.meta.env.VITE_API_FRONTEND}/user/${id}`,
        );
        getuser();
        window.alert("Data resep dihapus");
        return;
      } else {
        return;
      }
    } catch (error) {
      console.log(error.response);
    }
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
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginRight: "20px",
        }}
      >
        <input
          style={{
            marginTop: "20px",
            padding: "5px 15px",
            width: "600px",
            border: 0,
            borderRadius: "10px 0 0 10px",
            backgroundColor: "#f4f4f4",
          }}
          type="text"
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari user ..."
        />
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
            Tambah User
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
      <div>
        <h4
          style={{
            fontWeight: "bold",
            padding: "10px 0px",
            paddingTop: "20px",
          }}
        >
          Daftar User
        </h4>
        <div>
          <table>
            <thead>
              <tr>
                <th>no</th>
                <th>profil</th>
                <th>nama</th>
                <th>email</th>
                <th>member</th>
                <th>aksi</th>
              </tr>
            </thead>
            <tbody>
              {search.length == 0
                ? listUser.map((u, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>
                        <img src={defProfile} alt={u?.profil} width={40} />
                      </td>
                      <td>{u?.name}</td>
                      <td>{u?.email}</td>
                      <td>{u?.status_member}</td>
                      <td>
                        <button onClick={() => handleEdit(u?.id)}>edit</button>
                        <button onClick={() => handleDelete(u?.id)}>
                          delete
                        </button>
                      </td>
                    </tr>
                  ))
                : filteredUser.map((u, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>
                        <img src={defProfile} alt={u?.profil} width={40} />
                      </td>
                      <td>{u?.name}</td>
                      <td>{u?.email}</td>
                      <td>{u?.status_member}</td>
                      <td>
                        <button onClick={() => handleEdit(u?.id)}>edit</button>
                        <button>delete</button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default User;
