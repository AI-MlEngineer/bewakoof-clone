import Image from "next/image";

const tiles = [
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_widget__Men_Hyper_Prints__1__1784716910805.png",
    label: "Hyper Prints",
    explore: false,
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_widget__Men_Minimalistic__1__1784716910805.png",
    label: "Minimalistic",
    explore: false,
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_widget__Men_Acid_Washed__1__1784716910805.png",
    label: "Acid-washed",
    explore: false,
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_widget__Men_Word_Drip__1__1784716910805.png",
    label: "Word Drip",
    explore: false,
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_widget__Men_Solids__1__1784716910805.png",
    label: "Solids",
    explore: false,
  },
  {
    src: "https://images.bewakoof.com/uploads/grid/app/Desktop_widget-_men_-_explore_all_1784716910805.png",
    label: "Explore All",
    explore: true,
  },
];

export default function OversizedTeesHaul() {
  return (
    <section className="tees-haul">
      <h2>Oversized Tees Haul</h2>
      <p>Bestsellers in one place</p>
      <div className="tees-grid">
        {tiles.map((t, i) =>
          t.explore ? (
            <div className="tee-tile explore-tile" key={i}>
              <Image src={t.src} alt={t.label} width={300} height={130} />
              <span style={{ marginTop: 10, fontWeight: 700 }}>
                {t.label} →
              </span>
            </div>
          ) : (
            <div className="tee-tile" key={i}>
              <span className="tee-label">{t.label}</span>
              <Image src={t.src} alt={t.label} width={300} height={260} />
              <span className="tee-arrow">→</span>
            </div>
          )
        )}
      </div>
    </section>
  );
}
