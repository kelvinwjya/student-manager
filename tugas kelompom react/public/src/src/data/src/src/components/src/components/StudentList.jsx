import React from "react";
import StudentItem from "./StudentItem";

export default function StudentList({ students }) {
  return (
    <div className="card">
      <h2>Daftar Mahasiswa</h2>
      {students.length === 0 ? (
        <p>Tidak ada mahasiswa.</p>
      ) : (
        <ul className="list">
          {students.map(student => (
            <StudentItem key={student.id} student={student} />
          ))}
        </ul>
      )}
    </div>
  );
}
