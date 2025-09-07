import React from "react";
import { FaInstagram, FaEnvelope } from "react-icons/fa";

const instaLink = "https://www.instagram.com/nutrana_bar/";
const supportEmail = "nutrana.in@gmail.com";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="mb-4 md:mb-0">© 2025 Nutrana Health Bars. All rights reserved.</p>
        <div className="flex gap-4">
          <a
            href={instaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-pink-500 hover:opacity-80 transition"
          >
            <FaInstagram /> Instagram
          </a>
          <a
            href={`mailto:${supportEmail}`}
            className="flex items-center gap-1 text-red-500 hover:opacity-80 transition"
          >
            <FaEnvelope /> Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
