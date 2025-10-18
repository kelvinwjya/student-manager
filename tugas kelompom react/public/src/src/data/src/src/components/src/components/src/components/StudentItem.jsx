import React from "react";
import { Link } from "react-router-dom";

// contoh penggunaan props (student) untuk komponen presentasional
export default function StudentItem({ student }) {
  return (
    <li className="list-item">
      <div>
        <strong>{student.name}</strong> <span>({student.class})</span>
        <div className="small">{student.email}</div>
      </div>
      <div>
        <Link to={`/student/${student.id}`} className="btn-link">Detail</Link>
      </div>
    </li>
  );
}
