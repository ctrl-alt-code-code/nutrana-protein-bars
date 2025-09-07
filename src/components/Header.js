import React from "react";
import logo from "../assets/images/logo.jpg";

const Header = ({ setPage }) => {
  return (
    <header className="relative bg-gradient-to-r from-green-400 via-yellow-400 to-pink-400 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-24 md:h-32">
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => setPage("home")}
        >
          <div
            className="w-20 h-20 md:w-28 md:h-28 bg-center bg-cover rounded-full shadow-lg"
            style={{ backgroundImage: `url(${logo})` }}
          ></div>
          <span className="text-white text-3xl md:text-4xl font-bold ml-4">
            Nutrana
          </span>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex space-x-8 text-white font-medium text-lg">
          <li className="hover:underline cursor-pointer" onClick={() => setPage("home")}>Home</li>
          <li className="hover:underline cursor-pointer" onClick={() => setPage("about")}>About</li>
          <li className="hover:underline cursor-pointer" onClick={() => setPage("contact")}>Contact</li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
