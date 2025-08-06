import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="p-4 bg-gray-900 shadow-md flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-white">QuantomX</Link>
    </header>
  );
}

export default Header;