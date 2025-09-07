import React, { useState } from "react";
import { FaInstagram } from "react-icons/fa";
import proteinBar1 from "../assets/images/protein-bar1.jpg";
import proteinBar2 from "../assets/images/protein-bar2.jpg";
import proteinBar3 from "../assets/images/protein-bar3.jpg";

const products = [
  {
    name: "🌱 Vegan Energy Bar",
    desc: "100% plant-based: oats, nuts, seeds, dates, peanut butter.",
    image: proteinBar1,
    ingredients: ["Oats", "Dates", "Almonds", "Chia Seeds", "Peanut Butter"],
  },
  {
    name: "🥜 Low-Carb Nut & Seed Bar",
    desc: "Just 9–10g net carbs, rich in protein, no refined sugar.",
    image: proteinBar2,
    ingredients: ["Walnuts", "Pumpkin Seeds", "Coconut", "Flax Seeds", "Stevia"],
  },
  {
    name: "💪 High-Protein Chocolate PB Bar",
    desc: "15–16g protein, gym-friendly, no artificial junk.",
    image: proteinBar3,
    ingredients: ["Peanut Butter", "Whey Protein", "Dark Chocolate", "Oats", "Honey"],
  },
];

const instaLink = "https://www.instagram.com/nutrana.in/";

const ProductSection = () => {
  const [flipped, setFlipped] = useState(Array(products.length).fill(false));

  const handleFlip = (index) => {
    const newFlipped = [...flipped];
    newFlipped[index] = !newFlipped[index];
    setFlipped(newFlipped);
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-white drop-shadow mb-6">
          Our Protein Bars
        </h2>
        <p className="text-center text-white/90 mb-10">
          Click a card to see the ingredients!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="relative w-full h-80 cursor-pointer perspective"
              onClick={() => handleFlip(index)}
            >
              <div
                className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
                  flipped[index] ? "rotate-y-180" : ""
                }`}
              >
                {/* Front */}
                <div className="absolute w-full h-full bg-white/90 backdrop-blur-md rounded-xl shadow-lg overflow-hidden flex flex-col justify-between p-4 backface-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-800 mt-3">
                      {product.name}
                    </h3>
                    <p className="text-gray-600">{product.desc}</p>
                  </div>
                </div>

                {/* Back */}
                <div className="absolute w-full h-full bg-gray-900 text-white rounded-xl shadow-lg p-6 flex flex-col justify-center items-center backface-hidden rotate-y-180">
                  <h3 className="text-lg font-bold mb-3">Ingredients</h3>
                  <ul className="list-disc text-sm space-y-1 text-left">
                    {product.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>
                  <a
                    href={instaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 px-4 py-2 bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-medium rounded-md hover:opacity-90 transition flex items-center gap-2"
                  >
                    <FaInstagram /> Order via Instagram
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
