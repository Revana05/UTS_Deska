import type { MahasiswaType } from "types/Mahasiswa";
import type { MatakuliahType } from "types/Matakuliah"; // sesuaikan path
import type { RuanganType } from "@/types/Ruangan";
import axios from "axios";

// Ganti URL base sesuai dengan lokasi backend kamu
export const api = axios.create({
  baseURL: "http://localhost:3125",
  headers: {
    "Content-Type": "application/json",
  },
});

// === MAHASISWA ENDPOINT ===

export const getMahasiswa = () => api.get<MahasiswaType[]>("/mahasiswa");

export const getMahasiswaByNim = (nim: string) =>
  api.get<MahasiswaType>(`/mahasiswa/${nim}`);

export const createMahasiswa = (data: MahasiswaType) =>
  api.post("/mahasiswa", data);

export const updateMahasiswa = (nim: string, data: MahasiswaType) =>
  api.put(`/mahasiswa/${nim}`, data);

export const deleteMahasiswa = (nim: string) => api.delete(`/mahasiswa/${nim}`);

// === MATAKULIAH ENDPOINT ===

export const getMatakuliah = () => api.get<MatakuliahType[]>("/matakuliah");

export const getMatakuliahBykode = (kode: string) =>
  api.get<MatakuliahType>(`/matakuliah/${kode}`);

export const createMatakuliah = (data: MatakuliahType) =>
  api.post("/matakuliah", data);

export const updateMatakuliah = (kode: string, data: MatakuliahType) =>
  api.put(`/matakuliah/${kode}`, data);

export const deleteMatakuliah = (kode: string) =>
  api.delete(`/matakuliah/${kode}`);

// === RUANGAN ENDPOINT ===

export const getRuangan = () => api.get<RuanganType[]>("/ruangan");

export const getRuanganByKode = (kode: string) =>
  api.get<RuanganType>(`/ruangan/${kode}`);

export const createRuangan = (data: RuanganType) =>
  api.post("/ruangan", data);

export const updateRuangan = (kode: string, data: RuanganType) =>
  api.put(`/ruangan/${kode}`, data);

export const deleteRuangan = (kode: string) => api.delete(`/ruangan/${kode}`);
