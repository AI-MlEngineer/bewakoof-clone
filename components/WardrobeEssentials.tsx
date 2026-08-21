import Image from "next/image";

const items = [
  {
    src: "https://images.bewakoof.com/uploads/grid/app/639x608-explore-shortsboxers-men-1771239554.jpg",
    label: "SHORTS & BOXERS",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/639x608-explore-pj-men-1771239554.jpg",
    label: "PYJAMAS",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/639x608-explore-accessories-1771240935.jpg",
    label: "ACCESSORIES",
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/639x608-explore-vest-men-1771239553.jpg",
    label: "VESTS",
  },
];

export default function WardrobeEssentials() {
  return (
    <section>
      <h2 className="wardrobe-heading">WARDROBE ESSENTIALS</h2>
      <div className="wardrobe-grid">
        {items.map((it, i) => (
          <div className="wardrobe-item" key={i}>
            <span className="wardrobe-vertical-label">{it.label}</span>
            <Image src={it.src} alt={it.label} fill sizes="25vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
