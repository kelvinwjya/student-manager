import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import studentsData from "./data/students";
import Navbar from "./components/Navbar";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import AddStudent from "./components/AddStudent";

export default function App() {
  // state utama menyimpan daftar mahasiswa
  const [students, setStudents] = useState(studentsData);

  // effect untuk log setiap kali jumlah mahasiswa berubah
  useEffect(() => {
    console.log(`Jumlah mahasiswa: ${students.length}`);
  }, [students.length]);

  // fungsi menambah mahasiswa baru (dipassing sebagai prop)
  const addStudent = (student) => {
    const newId = students.length ? Math.max(...students.map(s => s.id)) + 1 : 1;
    setStudents([...students, { ...student, id: newId }]);
  };

  return (
    <div className="container">
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <AddStudent onAdd={addStudent} />
            <StudentList students={students} />
          </>
        } />
        <Route path="/student/:id" element={<StudentDetail students={students} />} />
        <Route path="*" element={<h2>Halaman tidak ditemukan</h2>} />
      </Routes>
    </div>
  );
}
