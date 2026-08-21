import Image from "next/image";
import Scroller from "./Scroller";

const categories = [
  {
    src: "https://images.bewakoof.com/uploads/grid/app/DESKTOP-444x666-TrendingCategoryIcon-2026-tshirts-men-1777959959.jpg",
    label: "T-shirts",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_men_-_trackpants_1784713706347.jpg",
    label: "Trackpants",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_Men_-_Polos_1784713706347.jpg",
    label: "Polos",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_Sneakers_-_men_1784713706347.jpg",
    label: "Sneakers",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_Men-_Accsories_1784713706347.jpg",
    label: "Accessories",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/DESKTOP-444x666-TrendingCategoryIcon-2026-winter-men-1777959961.jpg",
    label: "Winterwear",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/DESKTOP-444x666-TrendingCategoryIcon-2026-shirt-men-1777959960.jpg",
    label: "Shirts",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_men_-_Jeans_1784713706347.jpg",
    label: "Jeans",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_pants_-_men_1784713706347.jpg",
    label: "Pants",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_-_plus_size_-_men_1784713706347.jpg",
    label: "Plus Size",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/DESKTOP-444x666-TrendingCategoryIcon-2026-summer-men-1777959961.jpg",
    label: "Summerwear",
  },
];

export default function TrendingCategories() {
  return (
    <section className="trending-wrap">
      <h2 className="section-heading" style={{ marginTop: 0 }}>
        Trending Categories
      </h2>
      <Scroller
        trackClassName="trending-track"
        autoPlay
        direction="reverse"
        intervalMs={3000}
        step={320}
      >
        {categories.map((c, i) => (
          <div className="trending-item" key={i}>
            <Image src={c.src} alt={c.label} width={320} height={380} />
            <span className="trending-label">{c.label}</span>
          </div>
        ))}
      </Scroller>
    </section>
  );
}
