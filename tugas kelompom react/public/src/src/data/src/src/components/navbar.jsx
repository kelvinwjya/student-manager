import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>StudentManager</h1>
      <div>
        <Link to="/">Daftar</Link>
      </div>
    </nav>
  );
}
