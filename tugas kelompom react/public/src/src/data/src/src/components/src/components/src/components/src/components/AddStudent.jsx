import React, { useState } from "react";

export default function AddStudent({ onAdd }) {
  const [name, setName] = useState("");
  const [kelas, setKelas] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !kelas.trim()) return;

    onAdd({ name: name.trim(), class: kelas.trim(), email: email.trim(), notes: notes.trim() });

    // reset form
    setName("");
    setKelas("");
    setEmail("");
    setNotes("");
  };

  return (
    <div className="card">
      <h3>Tambah Mahasiswa Baru</h3>
      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Nama" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Kelas" value={kelas} onChange={e => setKelas(e.target.value)} />
        <input placeholder="Email (opsional)" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Catatan (opsional)" value={notes} onChange={e => setNotes(e.target.value)} />
        <button type="submit">Tambah</button>
      </form>
    </div>
  );
}
