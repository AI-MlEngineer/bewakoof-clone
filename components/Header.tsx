"use client";

import { useState } from "react";

const menCategories = [
  "CLEARANCE",
  "ACCESSORIES",
  "CUSTOMIZATION",
  "PLUS SIZE",
  "PARTY ANIMAL",
  "SNEAKERS",
  "OFFICIAL",
];

const womenCategories = [
  "CLEARANCE",
  "ACCESSORIES",
  "DRESSES",
  "PLUS SIZE",
  "PARTY ANIMAL",
  "ETHNIC WEAR",
  "OFFICIAL",
];

export default function Header() {
  const [activeNav, setActiveNav] = useState<"MEN" | "WOMEN" | "ACCESSORIES">(
    "MEN"
  );
  const [activeCategory, setActiveCategory] = useState(menCategories[0]);
  const [searchValue, setSearchValue] = useState("");
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const categories = activeNav === "WOMEN" ? womenCategories : menCategories;

  const handleGenderToggle = (gender: "MEN" | "WOMEN") => {
    setActiveNav(gender);
    setActiveCategory(gender === "WOMEN" ? womenCategories[0] : menCategories[0]);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    alert(`Searching for: "${searchValue}"`);
  };

  return (
    <header>
      <div className="top-strip">
        <div className="left">
          <a href="#offers">Offers</a>
          <a href="#fanbook">Fanbook</a>
          <a href="#download">📱 Download App</a>
          <a href="#store-locator">Find a store near me</a>
        </div>
        <div className="right">
          <a href="#contact">Contact Us</a>
          <a href="#track-order">Track Order</a>
        </div>
      </div>

      <div className="header">
        <a href="#" className="logo">
          BEWAKOOF<sup>®</sup>
        </a>

        <nav className="nav-primary">
          {(["MEN", "WOMEN", "ACCESSORIES"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={`nav-link ${activeNav === item ? "active" : ""}`}
              onClick={() =>
                handleGenderToggle(item === "ACCESSORIES" ? "MEN" : item)
              }
            >
              {item}
            </button>
          ))}
        </nav>

        <form className="search-bar" onSubmit={handleSearchSubmit}>
          <button type="submit" aria-label="Search" className="icon-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
          <input
            type="text"
            placeholder="Search by products"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </form>

        <div className="header-icons">
          <button
            type="button"
            className="icon-btn text-btn"
            onClick={() => setIsLoggedIn((v) => !v)}
          >
            {isLoggedIn ? "HI, USER" : "LOGIN"}
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Wishlist"
            onClick={() => setWishlistCount((c) => c + 1)}
          >
            ♡
            {wishlistCount > 0 && (
              <span className="icon-count">{wishlistCount}</span>
            )}
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Cart"
            onClick={() => setCartCount((c) => c + 1)}
          >
            🛍
            {cartCount > 0 && <span className="icon-count">{cartCount}</span>}
          </button>
        </div>
      </div>

      <div className="category-strip">
        <div className="toggle-pill">
          <span
            className={activeNav !== "WOMEN" ? "active" : ""}
            onClick={() => handleGenderToggle("MEN")}
          >
            MEN
          </span>
          <span
            className={activeNav === "WOMEN" ? "active" : ""}
            onClick={() => handleGenderToggle("WOMEN")}
          >
            WOMEN
          </span>
        </div>

        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`category-link ${
              activeCategory === cat ? "active" : ""
            }`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </header>
  );
}
