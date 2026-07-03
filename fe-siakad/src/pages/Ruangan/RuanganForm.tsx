import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { createRuangan } from "@/services/api";
import type { RuanganType } from "@/types/Ruangan";

const initialForm: RuanganType = {
  kodeRuangan: "",
  namaRuangan: "",
  gedung: "",
  lantai: 1,
  kapasitas: 0,
  kategori: 0,
};

export default function RuanganForm() {
  const [form, setForm] = useState<RuanganType>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ): void => {
    const { name, value } = e.target;
    setForm(
      (prev) =>
        ({
          ...prev,
          [name]: ["lantai", "kapasitas", "kategori"].includes(name)
            ? parseInt(value)
            : value,
        }) as RuanganType,
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createRuangan(form);
      navigate("/ruangan");
    } catch (err) {
      const msg = axios.isAxiosError(err)
        ? (err.response?.data?.message ?? "Gagal menyimpan data Ruangan")
        : "Gagal menyimpan data Ruangan";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white p-8 rounded shadow mt-6">
      <h1 className="text-2xl font-bold mb-6">Tambah Ruangan</h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Kode Ruangan</label>
          <input
            name="kodeRuangan"
            type="text"
            value={form.kodeRuangan}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Nama Ruangan</label>
          <input
            name="namaRuangan"
            type="text"
            value={form.namaRuangan}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Gedung</label>
          <input
            name="gedung"
            type="text"
            value={form.gedung}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Lantai</label>
          <input
            name="lantai"
            type="number"
            value={form.lantai}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Kapasitas</label>
          <input
            name="kapasitas"
            type="number"
            value={form.kapasitas}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Kategori</label>
          <select
            name="kategori"
            value={form.kategori}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          >
            <option value={0}>RUANG_KELAS</option>
            <option value={1}>LAB</option>
          </select>
        </div>

        {error && (
          <div className="md:col-span-2 bg-red-50 border border-red-300 text-red-700 text-sm px-4 py-3 rounded">
            {error}
          </div>
        )}

        <div className="md:col-span-2 flex justify-between mt-4">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Menyimpan..." : "Simpan"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/ruangan")}
            className="text-sm text-gray-500 hover:underline"
          >
            Batal / Kembali
          </button>
        </div>
      </form>
    </div>
  );
}
