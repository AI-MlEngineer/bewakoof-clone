"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_1200x1200.6_1786904866737.jpg",
    alt: "Start at 999",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_Denim_1786956855694.jpg",
    alt: "Denims - Use code DENIM100",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_1200x1200.2_1786904866737.jpg",
    alt: "Windcheaters",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_1200x1200.5_1786904866737.jpg",
    alt: "New arrivals hero",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_1200x1200.wind_1786956855694.jpg",
    alt: "Wind Collection",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_1200x1200.r_1786956855694.jpg",
    alt: "New Collection",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_1200x1200.223_1786960829069.jpg",
    alt: "Latest Collection",
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const imagesPerView = 3;

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev >= slides.length - imagesPerView
          ? 0
          : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      style={{
        width: "100%",
        overflow: "hidden",
        position: "relative",
        padding: "10px 0",
      }}
    >
      {/* Slider Track */}
      <div
        style={{
          display: "flex",
          gap: "18px",
          transform: `translateX(-${currentSlide * (100 / imagesPerView)}%)`,
          transition: "transform 0.8s ease-in-out",
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            style={{
              flex: `0 0 ${100 / imagesPerView}%`,
              position: "relative",
              height: "400px",
              overflow: "hidden",
            }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index < 3}
              sizes="33vw"
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </div>
        ))}
      </div>

      {/* Slider Dots */}
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "10px",
          zIndex: 10,
        }}
      >
        {Array.from({
          length: slides.length - imagesPerView + 1,
        }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            style={{
              width: currentSlide === index ? "25px" : "10px",
              height: "10px",
              borderRadius: "20px",
              border: "none",
              padding: 0,
              cursor: "pointer",
              backgroundColor:
                currentSlide === index ? "#ffffff" : "#aaaaaa",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </section>
  );
}