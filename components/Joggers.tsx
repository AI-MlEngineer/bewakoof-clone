import Image from "next/image";
import Scroller from "./Scroller";

const products = [
  {
    src: "https://images.bewakoof.com/t320/men-s-black-oversized-cargo-joggers-552880-1757414247-1.jpg",
    badge: "OVERSIZED FIT",
    brand: "Bewakoof Air® 1.0",
    name: "Men's Black Oversized Cargo Joggers",
    rating: "4.7",
    now: 999,
    was: 2199,
    off: "54% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/694387_2026-02-26t09-50-49_1.jpg",
    badge: "STRAIGHT FIT",
    brand: "Bewakoof®",
    name: "Men's Brazilian Sand Brown Straight Fit Joggers",
    rating: null,
    now: 1099,
    was: 2199,
    off: "50% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/694386_2026-03-09t11-35-34_1.jpg",
    badge: "STRAIGHT FIT",
    brand: "Bewakoof®",
    name: "Men's Light Grey Straight Fit Trackpants",
    rating: null,
    now: 1099,
    was: 2199,
    off: "50% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/646447_2026-01-06t10-31-08_1.jpg",
    badge: "OVERSIZED FIT",
    brand: "Bewakoof®",
    name: "Men's Navy Blue Oversized Joggers",
    rating: "4.6",
    now: 999,
    was: 2499,
    off: "60% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1004367_2026-07-29t10-04-26_1.jpg",
    badge: "STRAIGHT FIT",
    brand: "Bewakoof®",
    name: "Men's Olive Green & Black Side Panel Trackpants",
    rating: null,
    now: 1299,
    was: 2699,
    off: "51% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1004366_2026-07-23t02-03-44_1.jpg",
    badge: null,
    brand: "Bewakoof®",
    name: "Men's Grey Melange Joggers",
    rating: null,
    now: 999,
    was: 2199,
    off: "54% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1004288_2026-07-23t02-03-31_1.jpg",
    badge: null,
    brand: "Bewakoof®",
    name: "Men's Black Joggers",
    rating: null,
    now: 999,
    was: 2199,
    off: "54% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-charcoal-grey-oversized-warm-joggers-646462-1764334495-1.jpg",
    badge: "OVERSIZED FIT",
    brand: "Bewakoof®",
    name: "Men's Charcoal Grey Oversized Warm Joggers",
    rating: null,
    now: 1399,
    was: 2999,
    off: "53% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-winter-moss-green-oversized-joggers-646450-1755611785-1.jpg",
    badge: "OVERSIZED FIT",
    brand: "Bewakoof®",
    name: "Men's Winter Moss Green Oversized Joggers",
    rating: null,
    now: 1399,
    was: 2999,
    off: "53% OFF",
  },
];

export default function Joggers() {
  return (
    <section>
      <h2 className="section-heading">JOGGERS</h2>
      <Scroller
        autoPlay
        direction="reverse"
        intervalMs={3000}
        showButtons
        buttonStyle="light"
        step={280}
      >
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
                <span className="was">₹{p.was}</span>
                <span className="off">{p.off}</span>
              </div>
            </div>
          </div>
        ))}
      </Scroller>
    </section>
  );
}
