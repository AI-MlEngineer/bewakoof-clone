import Image from "next/image";
import Scroller from "./Scroller";

const products = [
  {
    src: "https://images.bewakoof.com/t320/1007125_2026-08-14t13-03-19_1.jpg",
    badge: "STRAIGHT FIT",
    brand: "Bewakoof®",
    name: "Men's Green Straight Fit Cotton Linen Pants",
    rating: null,
    now: 1499,
    was: null,
    off: null,
  },
  {
    src: "https://images.bewakoof.com/t320/1007123_2026-08-14t13-03-17_1.jpg",
    badge: "STRAIGHT FIT",
    brand: "Bewakoof®",
    name: "Men's Navy Blue Straight Fit Cotton Pants",
    rating: null,
    now: 1499,
    was: null,
    off: null,
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-jet-black-oversized-parachute-pants-684630-1758609454-1.jpg",
    badge: "OVERSIZED FIT",
    brand: "Bewakoof®",
    name: "Men's Jet Black Oversized Parachute Pants",
    rating: "4.5",
    now: 1299,
    was: 2199,
    off: "40% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/330854_2026-06-16t09-58-39_1.jpg",
    badge: null,
    brand: "Bewakoof®",
    name: "Men's Dark Olive Pants",
    rating: "4.7",
    now: 899,
    was: 1699,
    off: "47% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1006872_2026-07-28t11-49-40_1.jpg",
    badge: "OVERSIZED FIT",
    brand: "Bewakoof®",
    name: "Men's Blue Oversized Parachute Pants",
    rating: null,
    now: 1199,
    was: 2199,
    off: "45% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1006874_2026-07-28t11-49-44_1.jpg",
    badge: null,
    brand: "Bewakoof®",
    name: "Men's Cotton Straight Fit Pants",
    rating: null,
    now: 1199,
    was: 2199,
    off: "45% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1007122_2026-08-14t13-03-14_1.jpg",
    badge: "STRAIGHT FIT",
    brand: "Bewakoof®",
    name: "Men's Beige Straight Fit Pants",
    rating: null,
    now: 1499,
    was: null,
    off: null,
  },
  {
    src: "https://images.bewakoof.com/t320/1007120_2026-08-14t13-03-12_1.jpg",
    badge: "STRAIGHT FIT",
    brand: "Bewakoof®",
    name: "Men's Grey Straight Fit Pants",
    rating: null,
    now: 1499,
    was: null,
    off: null,
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-jet-black-loose-fit-korean-pants-671342-1756099589-1.jpg",
    badge: "LOOSE FIT",
    brand: "Bewakoof®",
    name: "Men's Jet Black Loose Fit Korean Pants",
    rating: null,
    now: 1199,
    was: 2199,
    off: "45% OFF",
  },
];

export default function PantsCargos() {
  return (
    <section>
      <h2 className="section-heading">PANTS & CARGOS</h2>
      <Scroller showButtons buttonStyle="light" step={280}>
        {products.map((p, i) => (
          <div className="product-card" key={i}>
            <div className="img-wrap">
              {p.badge && <span className="badge">{p.badge}</span>}
              {p.rating && <span className="rating">⭐ {p.rating}</span>}
              <span className="wishlist-icon">♡</span>
              <Image src={p.src} alt={p.name} fill sizes="260px" />
            </div>
            <div className="product-info">
              <div className="product-brand">{p.brand}</div>
              <div className="product-name">{p.name}</div>
              <div className="price-row">
                <span className="now">₹{p.now}</span>
                {p.was && <span className="was">₹{p.was}</span>}
                {p.off && <span className="off">{p.off}</span>}
              </div>
            </div>
          </div>
        ))}
      </Scroller>
    </section>
  );
}
