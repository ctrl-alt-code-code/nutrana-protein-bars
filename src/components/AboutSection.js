import React from "react";

const AboutSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-pink-100 via-yellow-100 to-green-100 min-h-screen flex flex-col items-center justify-center animate-fadeIn">
      <div className="max-w-3xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
          About Nutrana Bars
        </h2>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-6">
          Nutrana Health Bars are handmade with the finest natural ingredients. 
          Packed with protein, they are perfect for a healthy lifestyle. We 
          believe in transparency, purity, and taste in every bite. Every bar is 
          crafted with care to fuel your day the healthy way.
        </p>
        <p className="text-gray-600 text-md md:text-lg">
          Whether you're a fitness enthusiast, a busy professional, or just someone 
          who loves tasty and healthy snacks, Nutrana bars are designed to keep you 
          energized and satisfied throughout your day.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
