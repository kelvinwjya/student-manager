import React from "react";
import { useParams, Link } from "react-router-dom";

export default function StudentDetail({ students }) {
  const { id } = useParams();
  const sid = parseInt(id, 10);
  const student = students.find(s => s.id === sid);

  if (!student) {
    return (
      <div className="card">
        <h2>Detail Mahasiswa</h2>
        <p>Mahasiswa tidak ditemukan.</p>
        <Link to="/">Kembali</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Detail: {student.name}</h2>
      <p><strong>Kelas:</strong> {student.class}</p>
      <p><strong>Email:</strong> {student.email || "-"}</p>
      <p><strong>Catatan:</strong> {student.notes || "-"}</p>
      <Link to="/">Kembali ke Daftar</Link>
    </div>
  );
}
