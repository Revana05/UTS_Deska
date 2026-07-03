import { Outlet, useNavigate } from "react-router-dom";

export default function RuanganLayout() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Manajemen Ruangan</h1>
        <button
          onClick={() => navigate("/ruangan/new")}
          className="bg-indigo-600 text-white px-4 py-2 rounded shadow"
        >
          ➕ Tambah Ruangan Baru
        </button>
      </div>

      <Outlet />
    </div>
  );
}
