import Image from "next/image";
import Scroller from "./Scroller";

const products = [
  {
    src: "https://images.bewakoof.com/t320/men-s-jet-black-freedom-graphic-printed-oversized-t-shirt-689707-1758524746-1.jpg",
    badge: "OVERSIZED FIT",
    name: "Men's Jet Black Freedom Graphic T-Shirt",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-olive-baggy-fit-carpenter-mid-rise-jeans-624260-1747381949-1.jpg",
    badge: "BAGGY FIT",
    name: "Men's Olive Baggy Fit Carpenter Jeans",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-jet-black-vest-210687-1755589153-1.jpg",
    badge: null,
    name: "Men's Jet Black Vest",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-black-the-other-side-graphic-printed-t-shirt-541526-1744373867-1.jpg",
    badge: null,
    name: "Men's Black The Other Side Graphic T-Shirt",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-light-blue-slim-straight-fit-stretchable-mid-rise-jeans-662623-1754227604-1.jpg",
    badge: "SLIM STRAIGHT FIT",
    name: "Men's Light Blue Slim Straight Fit Jeans",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-jet-black-freedom-graphic-printed-oversized-t-shirt-689707-1758524746-1.jpg",
    badge: "OVERSIZED FIT",
    name: "Men's Jet Black Freedom Graphic T-Shirt",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-white-cotton-linen-shirt-677615-1753957743-1.jpg",
    badge: null,
    name: "Men's White Cotton Linen Shirt",
  },
  {
    src: "https://images.bewakoof.com/t320/599566_2026-07-14t10-07-41_1.jpg",
    badge: null,
    name: "Men's Graphic Printed T-Shirt",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-beige-straight-fit-jeans-681865-1754292983-1.jpg",
    badge: "STRAIGHT FIT",
    name: "Men's Beige Straight Fit Jeans",
  },
  {
    src: "https://images.bewakoof.com/t320/men-s-black-gimme-a-break-graphic-printed-oversized-t-shirt-603323-1755083429-1.jpg",
    badge: "OVERSIZED FIT",
    name: "Men's Black Gimme A Break Graphic T-Shirt",
  },
];

export default function BestSellers() {
  return (
    <section>
      <div className="promo-banner">
        <div className="left-part">Get FLAT ₹100 OFF on all Prepaid orders above ₹1,299</div>
        <div className="code-part">USE CODE: PREPAID100 🏷</div>
      </div>

      <h2 className="section-heading">BESTSELLERS</h2>

      <Scroller showButtons buttonStyle="light" step={280}>
        {products.map((p, i) => (
          <div className="product-card" key={i}>
            <div className="img-wrap">
              {p.badge && <span className="badge">{p.badge}</span>}
              <Image src={p.src} alt={p.name} fill sizes="260px" />
            </div>
          </div>
        ))}
      </Scroller>
    </section>
  );
}
