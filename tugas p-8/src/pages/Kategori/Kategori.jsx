import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Kategori = () => {
  const [categories, setcategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    getProductCategories();
  }, []);

  const getProductCategories = async () => {
    try {
      const result = await axios.get(
        `https://apiniaga.psjpetik.my.id/api/v1/jenis-produk`,
      );
      setcategories(result.data.data);
      console.log(categories);
    } catch (error) {
      console.log(error);
    }
  };

  // memiliah jadi 1 halaman maks 10 data
  // 1.TENTUIN ITEM PER PAGENYA
  const ITEMS_PER_PAGE = 10;
  // 2.TENTUIN BERAPA TOTAL HALAMANNYA
  // Math.ceil buat buletin ke next angka
  const totalPage = Math.ceil(categories.length / ITEMS_PER_PAGE);

  // 3.SLICE BUAT NAMPILIN DATA SESUAI HALAMAN
  const paginatedData = categories.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );
  // slice(mulai, selesai)

  console.log(totalPage);

  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar Kategori</h3>
        <NavLink to="/dashboard/kategori/add">Tambah Kategori</NavLink>
      </div>
      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((category, index) => (
              <tr key={index}>
                {/* BUAT NENTUIN NOMOR ITEMNYA PAKE RUMUS INI */}
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{category.nama}</td>
                <td>
                  <img src={category.url} alt="gambar" width={120} />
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
      {/* PAGINATION */}
      {/* currentPage (cp) */}
      {/* totalPage (tp) */}
      {/* ======================================================= */}
      {/* KALO MAU BIKIN ELEMENT BERDASARKAN KONDISI BISA PAKE && */}
      {/* ======================================================= */}
      {totalPage > 1 && (
        <div className="pagination">
          <button
            className="btn-page"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            &laquo; Prev
          </button>

          {/* BUAT BIKIN BUTTON SESUAI JUMLAH TOTAL HALAMAN */}
          {Array.from({ length: totalPage }).map((a, i) => (
            <button
              className="btn-page"
              disabled={currentPage === i + 1}
              key={i}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="btn-page"
            disabled={currentPage === totalPage}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            &raquo; Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Kategori;
