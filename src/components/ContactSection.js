import React from "react";
import { FaInstagram, FaEnvelope } from "react-icons/fa";

const supportEmail = "nutrana.in@gmail.com";
const instaLink = "https://www.instagram.com/nutrana_bar/";

const ContactSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-800">
          Get in Touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email Card */}
          <div className="bg-white border border-gray-300 shadow-md rounded-xl p-5 flex flex-col items-center transition transform hover:-translate-y-1 hover:shadow-lg duration-300">
            <FaEnvelope size={36} className="text-red-600 mb-3" />
            <h3 className="text-lg font-semibold mb-1 text-gray-800">Email Us</h3>
            <p className="text-gray-500 mb-3">{supportEmail}</p>
            <a
              href={`mailto:${supportEmail}`}
              className="px-4 py-2 bg-red-600 text-white rounded-md font-medium hover:opacity-90 transition"
            >
              Send Email
            </a>
          </div>

          {/* Instagram Card */}
          <div className="bg-white border border-gray-300 shadow-md rounded-xl p-5 flex flex-col items-center transition transform hover:-translate-y-1 hover:shadow-lg duration-300">
            <FaInstagram size={36} className="text-pink-500 mb-3" />
            <h3 className="text-lg font-semibold mb-1 text-gray-800">Instagram</h3>
            <p className="text-gray-500 mb-3">@nutrana_bar</p>
            <a
              href={instaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white rounded-md font-medium hover:opacity-90 transition"
            >
              DM on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
