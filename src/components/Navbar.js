import React, { useState } from "react";

const Navbar = ({ setPage }) => {
  const [active, setActive] = useState("home");

  const handleClick = (pageName) => {
    setActive(pageName);
    setPage(pageName);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">Nutrana Bars</div>
        <ul className="flex space-x-6 text-gray-700 font-medium">
          <li
            className={`cursor-pointer hover:text-pink-500 transition ${
              active === "home" ? "text-pink-500" : ""
            }`}
            onClick={() => handleClick("home")}
          >
            Home
          </li>
          <li
            className={`cursor-pointer hover:text-pink-500 transition ${
              active === "about" ? "text-pink-500" : ""
            }`}
            onClick={() => handleClick("about")}
          >
            About
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
