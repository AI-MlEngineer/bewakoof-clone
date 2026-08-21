import Image from "next/image";
import Scroller from "./Scroller";

const products = [
  {
    src: "https://images.bewakoof.com/t320/1007063_2026-08-05t11-13-32_1.jpg",
    badge: "OVERSIZED FIT",
    brand: "Bewakoof®",
    name: "Men's Baby Lavender Court Typography Oversized T-Shirt",
    now: 649,
    was: 1999,
    off: "67% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1003970_2026-07-07t07-36-09_1.jpg",
    badge: null,
    brand: "Bewakoof®",
    name: "Men's Blue & Beige Checked Shirt",
    now: 1299,
    was: 3999,
    off: "67% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1003969_2026-07-03t05-27-03_1.jpg",
    badge: null,
    brand: "Bewakoof®",
    name: "Men's Mustard Yellow & White Checked Shirt",
    now: 1299,
    was: 3999,
    off: "67% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1004360_2026-06-04t13-19-01_1.jpg",
    badge: "RELAXED FIT",
    brand: "Bewakoof X Harry Potter",
    name: "Men's Green Dobby Checked Relaxed Fit Shirt",
    now: 1499,
    was: 3799,
    off: "60% OFF",
  },
  {
    src: "https://images.bewakoof.com/t320/1007054_2026-07-16t05-43-09_1.jpg",
    badge: "BOXY FIT",
    brand: "Bewakoof®",
    name: "Men's Brown Bunk Club Graphic Printed T-Shirt",
    now: 499,
    was: 1599,
    off: "68% OFF",
  },
];

export default function NewArrivals() {
  return (
    <section>
      <h2 className="section-heading">NEW ARRIVALS</h2>
      <Scroller showButtons buttonStyle="light" step={280}>
        {products.map((p, i) => (
          <div className="product-card" key={i}>
            <div className="img-wrap">
              {p.badge && <span className="badge">{p.badge}</span>}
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
