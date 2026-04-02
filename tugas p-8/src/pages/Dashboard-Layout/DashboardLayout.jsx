import Mynavbar from "../../components/Mynavbar/Mynavbar";
import Sidebar from "../../components/Sidebar.jsx/Sidebar";
import "./DashboardLayout.css";

const DashboardLayout = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Mynavbar />
        <main className="dashboard-content">
          <h3>Isi konten</h3>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
