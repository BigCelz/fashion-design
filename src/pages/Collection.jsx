import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollToTop from "../components/ScrollToTop";
import cloth1 from "../assets/cloth1.jpeg";
import cloth2 from "../assets/cloth2.jpeg";
import cloth3 from "../assets/cloth3.jpeg";
import cloth4 from "../assets/cloth4.jpeg";

const allItems = [
  {
    id: 1,
    img: cloth1,
    tag: "Senator",
    name: "Grand Ceremony",
    price: "₦185,000",
    desc: "A commanding senator piece built for presence.",
  },
  {
    id: 2,
    img: cloth2,
    tag: "Senator",
    name: "Refined Senator",
    price: "₦98,000",
    desc: "Clean lines, quiet authority.",
  },
  {
    id: 3,
    img: cloth3,
    tag: "Kaftan",
    name: "Evening Kaftan",
    price: "₦120,000",
    desc: "Draped for the man who moves effortlessly.",
  },
  {
    id: 4,
    img: cloth4,
    tag: "Bespoke",
    name: "Bespoke Suit",
    price: "₦220,000",
    desc: "Every stitch, yours alone.",
  },
  {
    id: 5,
    img: cloth1,
    tag: "Agbada",
    name: "Heritage Agbada",
    price: "₦310,000",
    desc: "A full regalia for unforgettable moments.",
  },
  {
    id: 6,
    img: cloth2,
    tag: "Kaftan",
    name: "Linen Kaftan",
    price: "₦85,000",
    desc: "Lightweight mastery for warm evenings.",
  },
  {
    id: 7,
    img: cloth3,
    tag: "Bespoke",
    name: "Ankara Coord",
    price: "₦175,000",
    desc: "Bold pattern, precise tailoring.",
  },
  {
    id: 8,
    img: cloth4,
    tag: "Agbada",
    name: "The Full Drape",
    price: "₦295,000",
    desc: "Ceremony-ready, statement-heavy.",
  },
];

const categories = [
  "All",
  "Agbada",
  "Senator",
  "Kaftan",
  "Bespoke",
  "Casual",
  "Corporate",
];

export default function Collection() {
  const [active, setActive] = useState("All");
  const [sort, setSort] = useState("default");
  const headerRef = useRef(null);

  const filtered = allItems
    .filter((i) => active === "All" || i.tag === active)
    .sort((a, b) => {
      const pa = parseInt(a.price.replace(/\D/g, ""));
      const pb = parseInt(b.price.replace(/\D/g, ""));
      if (sort === "asc") return pa - pb;
      if (sort === "desc") return pb - pa;
      return 0;
    });

  return (
    <main className="bg-[#0a0a08] overflow-hidden text-white overflow-x-hidden min-h-screen">
      {/* ── PAGE HEADER ── */}
      <section
        ref={headerRef}
        className="relative border-b border-white/5 px-8 md:px-20 pt-20 pb-16 overflow-hidden"
      >
        {/* Background decorative number */}
        <span className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 font-['Public_Sans'] text-[clamp(6rem,18vw,14rem)] font-light text-white/3 leading-none select-none pointer-events-none">
          01
        </span>

        <div className="relative z-10">
          <span
            className="block text-[12px] tracking-[0.35em] uppercase text-yellow-500/60 mb-4"
            data-aos="fade-right"
            data-aos-duration="1500"
          >
            Joey Atelier
          </span>
          <h1
            className="font-['Public_Sans'] text-[clamp(2.4rem,6vw,5rem)] font-light leading-[1.02] tracking-[-0.02em] mb-6"
            data-aos="fade-right"
            data-aos-duration="1500"
          >
            The Collection
          </h1>
          <p
            className="text-sm text-white/35 tracking-widest uppercase "
            data-aos="fade-right"
            data-aos-delay="100"
            data-aos-duration="1500"
          >
            {allItems.length} Pieces &nbsp;·&nbsp; Lagos, Nigeria
          </p>
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <div className="sticky top-0 z-30 bg-[#0a0a08]/95 backdrop-blur-sm border-b border-white/5">
        <div className="px-8 md:px-20 py-4 flex items-center justify-between gap-6">
          {/* Category tabs */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={` cursor-pointer text-[12px] tracking-[0.3em] uppercase px-4 py-2 transition-all duration-300 whitespace-nowrap ${
                  active === cat
                    ? "bg-yellow-500 text-[#0a0a08]"
                    : "text-white/30 hover:text-white/70"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── RESULTS COUNT ── */}
      <div className="px-8 md:px-20 pt-10 pb-2">
        <p className="text-[12px] tracking-[0.3em] uppercase text-white/20">
          {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
          {active !== "All" && ` · ${active}`}
        </p>
      </div>

      {/* ── GRID ── */}
      <section className="px-8 md:px-20 py-10">
        {filtered.length === 0 ? (
          <div className="py-32 text-center">
            <p className="font-['Public_Sans'] text-white/20 text-lg font-light">
              No pieces found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((item, i) => (
              <div
                key={item.id}
                className="group cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={i * 60}
                data-aos-duration="1000"
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-3/4 bg-[#111109] mb-4">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Tag */}
                  <span className="absolute top-3 left-3 font-['Jost'] text-[9px] tracking-[0.25em] uppercase bg-[#0a0a08]/80 text-yellow-500/70 px-2.5 py-1">
                    {item.tag}
                  </span>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                    <span className="text-[9px] tracking-[0.3em] uppercase border border-white/60 px-5 py-2.5 text-white">
                      View Piece
                    </span>
                    <Link
                      to="/contact"
                      className="text-[9px] tracking-[0.25em] uppercase text-yellow-500/80 hover:text-yellow-400 transition-colors duration-200"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Place Order →
                    </Link>
                  </div>
                </div>

                {/* Info */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-['Public_Sans'] text-sm font-light tracking-wide text-white/80 leading-snug">
                      {item.name}
                    </p>
                    <p className="font-['Public_Sans'] text-[11px] text-white/25 mt-0.5 leading-snug hidden md:block">
                      {item.desc}
                    </p>
                  </div>
                  <p className="text-xs text-yellow-500/70 tracking-wide shrink-0 pt-0.5">
                    {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── BESPOKE CTA BAND ── */}
      <section className="border-t border-white/5 mx-8 md:mx-20 my-16" />

      <section className="px-8 md:px-20 pb-24 flex flex-col md:flex-row md:items-center gap-8 md:gap-20">
        <div
          className="md:w-1/2"
          data-aos="fade-right"
          data-aos-duration="1500"
        >
          <span className="block font-['Jost'] text-[10px] tracking-[0.35em] uppercase text-yellow-500/60 mb-4">
            Can't find your size?
          </span>
          <h2 className="font-['Public_Sans'] text-[clamp(1.6rem,3.5vw,2.8rem)] font-light leading-snug mb-4">
            Every piece can be made for you.
          </h2>
          <p className="font-['Public_Sans'] text-sm text-white/35 tracking-wide leading-relaxed max-w-md">
            Joey's bespoke tailoring service means no two pieces are identical.
            Share your vision with us and we handle the craft.
          </p>
        </div>

        <div
          className="md:w-1/2 flex md:justify-end"
          data-aos="fade-left"
          data-aos-duration="1500"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-yellow-500 text-[#0a0a08] font-['Jost'] text-[11px] tracking-[0.3em] uppercase px-8 py-4 hover:bg-yellow-400 transition-colors duration-300"
          >
            Book a Consultation
            <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </section>

      {/* ── MINI FOOTER ── */}
      <section className="border-t border-white/5 px-8 md:px-20 py-10 flex items-center justify-between">
        <p className="font-['Public_Sans'] text-white/20 text-xs tracking-widest uppercase">
          Joey © {new Date().getFullYear()}
        </p>
        <Link
          to="/"
          className="font-['Jost'] text-[10px] tracking-[0.3em] uppercase text-white/20 hover:text-yellow-500 transition-colors duration-300 flex items-center gap-2"
        >
          ← Back home
        </Link>
      </section>

      <ScrollToTop />
    </main>
  );
}
