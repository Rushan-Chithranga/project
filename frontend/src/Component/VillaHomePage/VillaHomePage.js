import React from "react";
import "./VillaHomePage.css";
import bgImage from "../../assets/home.jpg";

const VillaHomePage = () => {
  return (
     <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        fontFamily: "Lato, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textShadow: "2px 2px 6px rgba(0,0,0,0.7)",
      }}
    >
      {/* Navbar */}
      <nav className="bg-black bg-opacity-70 fixed top-0 w-full z-50 flex justify-between items-center px-8 py-4 shadow-md">
        <div className="text-gold text-xl font-logo tracking-wider">
          Sri Lankan Villas
        </div>
        <ul className="flex gap-6 text-sm md:text-base">
          <li className="hover:text-gold cursor-pointer">Home</li>
          <li className="hover:text-gold cursor-pointer">Villas</li>
          <li className="hover:text-gold cursor-pointer">Hotels</li>
          <li className="hover:text-gold cursor-pointer">Booking</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <div className="hero-section flex items-center justify-center text-center px-4">
        <div className="mt-28 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Experience Luxury Living <br /> in the Heart of Nature
          </h1>
          <p className="text-lg mt-6 text-gray-200">
            Wake up to golden fields, fresh air, and the serenity of farm life.  
            Your perfect countryside getaway awaits.
          </p>
          <button className="mt-8 bg-gold text-black px-8 py-3 rounded-full hover:bg-white hover:text-black transition">
            Book
          </button>
          <div className="mt-8 text-sm tracking-widest">
            ⭐⭐⭐⭐⭐<br />
            RATED 5 STARS BY GUESTS
          </div>
        </div>
      </div>
    </div>
  );
};

export default VillaHomePage;
