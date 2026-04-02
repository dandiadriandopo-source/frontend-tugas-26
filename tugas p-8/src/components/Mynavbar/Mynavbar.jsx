import "./Mynavbar.css";

const Mynavbar = () => {
  return (
    <div className="mynavbar">
      <ul>
        <li>
          <input
            type="text"
            name="search"
            id="search"
            placeholder="cari sesuatu.."
          />
        </li>
        <li>
          <ul>
            <li>Profile</li>
            <li>Logout</li>
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default Mynavbar;
