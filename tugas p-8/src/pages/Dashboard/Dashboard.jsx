import Mynavbar from "../../components/Mynavbar/Mynavbar";
import Sidebar from "../../components/Sidebar.jsx/Sidebar";
import Topsidebar from "../../components/TopSidebar/Topsidebar";
import DashboardLayout from "../Dashboard-Layout/DashboardLayout";
import "./Dashboard.css";
import noImage from "../../../public/remove.png";

function Dashboard() {
  const dummyData = [
    { id: 1, nama: "Elektonik", gambar: noImage },
    { id: 2, nama: "Keuangan", gambar: noImage },
    { id: 3, nama: "Alat Tulis", gambar: noImage },
    { id: 4, nama: "Olahraga", gambar: noImage },
    { id: 5, nama: "Kesehatan", gambar: noImage },
  ];
  return (
    <div>
      <div className="parent-page">
        <div className="sidebar">
          <Topsidebar />
          <Sidebar />
        </div>
        <div className="navbarr">
          <div className="navbar-header">
            <Mynavbar />
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama</th>
                  <th>Gambar</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {dummyData.map((data, i) => (
                  <tr key={i}>
                    <td>{data.id}</td>
                    <td>{data.nama}</td>
                    <td>
                      <img src={data.gambar} alt="gambar elekronik" />
                    </td>
                    <td>
                      <button>Edit</button>
                      <button>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
