import { useEffect, useState } from "react";
import { getRuangan, deleteRuangan } from "@/services/api";
import type { RuanganType } from "@/types/Ruangan";

const KATEGORI_LABEL: Record<number, string> = {
  0: "RUANG_KELAS",
  1: "LAB",
};

export default function RuanganList() {
  const [data, setData] = useState<RuanganType[]>([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState("semua");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchData = () => {
    setLoading(true);
    getRuangan()
      .then((res) => setData(res.data as RuanganType[]))
      .catch(() => alert("Gagal mengambil data Ruangan"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (kode: string) => {
    setDeletingId(kode);
    try {
      await deleteRuangan(kode);
      setConfirmId(null);
      fetchData();
    } catch {
      alert("Gagal menghapus data Ruangan");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = data.filter((r) => {
    const matchSearch =
      r.kodeRuangan.toLowerCase().includes(search.toLowerCase()) ||
      r.namaRuangan.toLowerCase().includes(search.toLowerCase());
    const matchKategori =
      filterKategori === "semua" ||
      KATEGORI_LABEL[r.kategori] === filterKategori;
    return matchSearch && matchKategori;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const pageData = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="w-full">
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Cari kode atau nama ruangan..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="flex-1 px-3 py-2 border rounded text-sm"
        />
        <select
          value={filterKategori}
          onChange={(e) => {
            setFilterKategori(e.target.value);
            setCurrentPage(1);
          }}
          className="px-3 py-2 border rounded text-sm"
        >
          <option value="semua">Semua</option>
          <option value="LAB">LAB</option>
          <option value="RUANG_KELAS">RUANG_KELAS</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Memuat data...</div>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow border">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-700 uppercase">
              <tr>
                <th className="px-4 py-3 border">Kode Ruangan</th>
                <th className="px-4 py-3 border">Nama Ruangan</th>
                <th className="px-4 py-3 border">Gedung</th>
                <th className="px-4 py-3 border">Lantai</th>
                <th className="px-4 py-3 border">Kapasitas</th>
                <th className="px-4 py-3 border">Kategori</th>
                <th className="px-4 py-3 border">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {pageData.map((ruangan) => (
                <tr key={ruangan.kodeRuangan} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border">{ruangan.kodeRuangan}</td>
                  <td className="px-4 py-2 border">{ruangan.namaRuangan}</td>
                  <td className="px-4 py-2 border">{ruangan.gedung}</td>
                  <td className="px-4 py-2 border text-center">{ruangan.lantai}</td>
                  <td className="px-4 py-2 border text-center">{ruangan.kapasitas}</td>
                  <td className="px-4 py-2 border">
                    {KATEGORI_LABEL[ruangan.kategori] ?? ruangan.kategori}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {confirmId === ruangan.kodeRuangan ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="text-xs text-gray-600">Yakin?</span>
                        <button
                          onClick={() => handleDelete(ruangan.kodeRuangan)}
                          disabled={deletingId === ruangan.kodeRuangan}
                          className="text-xs text-white bg-red-600 px-2 py-1 rounded disabled:opacity-50"
                        >
                          {deletingId === ruangan.kodeRuangan ? "..." : "Ya"}
                        </button>
                        <button
                          onClick={() => setConfirmId(null)}
                          className="text-xs text-gray-600 border px-2 py-1 rounded"
                        >
                          Batal
                        </button>
                      </span>
                    ) : (
                      <button
                        onClick={() => setConfirmId(ruangan.kodeRuangan)}
                        className="text-red-600 hover:underline text-sm"
                      >
                        Hapus
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {pageData.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-4 text-gray-500">
                    Tidak ada data Ruangan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex justify-end items-center gap-2 mt-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-8 h-8 rounded ${
              currentPage === i + 1
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-800 border"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
