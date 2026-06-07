import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollToTop from "../components/ScrollToTop";
import hero1 from "../assets/hero1.png";
import hero3 from "../assets/hero3.png";
import cloth1 from "../assets/cloth1.jpeg";
import cloth2 from "../assets/cloth2.jpeg";
import cloth3 from "../assets/cloth3.jpeg";
import cloth4 from "../assets/cloth4.jpeg";

const heroSlides = [
  {
    img: hero1,
    heading: "For Men Who Don't Blend In.",
    sub: "Native menswear that speaks before you do.",
  },
  {
    img: hero3,
    heading: "Not just native.",
    sub: "A statement of heritage, confidence, and style.",
  },
];

const collection = [
  {
    img: cloth1,
    tag: "Senator",
    name: "Grand Ceremony",
    price: "₦185,000",
  },
  {
    img: cloth2,
    tag: "Senator",
    name: "Refined Senator",
    price: "₦98,000",
  },
  {
    img: cloth3,
    tag: "Kaftan",
    name: "Evening Kaftan",
    price: "₦120,000",
  },
  {
    img: cloth4,
    tag: "Bespoke",
    name: "Bespoke Suit",
    price: "₦220,000",
  },
];

export default function Home() {
  const slideIndex = useRef(0);
  const slideRef = useRef(null);
  const textRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const el = slideRef.current;
    const tx = textRef.current;
    if (!el || !tx) return;

    let current = 0;
    const imgs = el.querySelectorAll(".hero-img");
    const texts = tx.querySelectorAll(".hero-text");

    const cycle = () => {
      imgs[current].classList.remove("opacity-100");
      imgs[current].classList.add("opacity-0");
      texts[current].classList.remove("opacity-100", "translate-y-0");
      texts[current].classList.add("opacity-0", "translate-y-4");

      current = (current + 1) % imgs.length;
      setCurrentSlide(current);

      imgs[current].classList.remove("opacity-0");
      imgs[current].classList.add("opacity-100");
      texts[current].classList.remove("opacity-0", "translate-y-4");
      texts[current].classList.add("opacity-100", "translate-y-0");
    };

    const interval = setInterval(cycle, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-[#0a0a08] text-white overflow-x-hidden">
      {/* ── HERO ── */}
      <section className="relative h-[calc(100vh-5rem)] w-full overflow-hidden">
        {/* image stack */}
        <div
          ref={slideRef}
          className="absolute inset-0"
          data-aos="fade-left"
          data-aos-duration="1500"
        >
          {heroSlides.map((s, i) => (
            <img
              key={i}
              src={s.img}
              alt=""
              className={`hero-img absolute inset-0 w-full h-full object-contain object-top transform transition-all duration-1000 ${i === 0 ? "opacity-100" : "opacity-0"} lg:translate-x-24 xl:translate-x-36`}
            />
          ))}
          {/* dark veil */}
          <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/30 to-[#0a0a08]" />
        </div>

        {/* text */}
        <div
          ref={textRef}
          className="relative z-10 h-full flex flex-col justify-end pb-20 px-8 md:px-20"
          data-aos="fade-right"
          data-aos-duration="1500"
        >
          {heroSlides.map((s, i) => (
            <div
              key={i}
              className={`hero-text absolute top-40 bottom-20 left-8 md:left-20 transition-all duration-700 ${i === 0 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <span className="block text-[10px] tracking-[0.35em] uppercase text-yellow-500/70 mb-4">
                New Arrivals
              </span>
              <h1 className="text-[44px] font-bold leading-[1.05] tracking-[-0.01em]  mb-6 max-w-lg">
                {s.heading}
              </h1>
              <p className=" text-sm font-semibold tracking-widest text-white/50 uppercase mb-10 ">
                {s.sub}
              </p>
              <Link
                to="/collection"
                className="inline-flex items-center gap-3 border border-yellow-500/60 text-yellow-500 font-['Jost'] text-[11px] tracking-[0.3em] uppercase px-7 py-3.5 hover:bg-yellow-500 hover:text-[#0a0a08] transition-all duration-300"
              >
                Explore Collection
                <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          ))}
        </div>

        {/* slide indicator dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
          {heroSlides.map((_, i) => (
            <div
              key={i}
              className={`h-0.5 w-8 transition-all duration-500 ${i === currentSlide ? "bg-yellow-500" : "bg-white/40"}`}
            />
          ))}
        </div>
      </section>

      {/* ── Infinite Scroll ── */}
      <div className="border-y border-white/5 py-4 overflow-hidden whitespace-nowrap">
        <div className="inline-flex gap-8 infinite-scroll">
          {Array(2)
            .fill(["Agbada", "Senator", "Kaftan", "Bespoke Tailoring"])
            .flat()
            .map((t, i) => (
              <span
                key={i}
                className="text-[14px] tracking-[0.3em] uppercase text-white/20"
              >
                {t} <span className="text-yellow-500/40 mx-4">✦</span>
              </span>
            ))}
        </div>
      </div>

      {/* ── FEATURED COLLECTION ── */}
      <section className="px-8 md:px-20 py-24">
        {/* header */}
        <div className="flex items-end justify-between mb-14">
          <div>
            <span
              className="block  text-[10px] tracking-[0.35em] uppercase text-yellow-500/60 mb-3"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              Featured
            </span>
            <h2
              className="font-['Public_Sans'] text-[clamp(1.8rem,4vw,3rem)] font-light leading-tight"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              The Collection
            </h2>
          </div>
          <Link
            to="/collection"
            data-aos="fade-left"
            data-aos-duration="1500"
            className="hidden md:inline-flex items-center gap-2 font-['Jost'] text-[10px] tracking-[0.3em] uppercase text-white/40 hover:text-yellow-500 transition-colors duration-300"
          >
            View all <ArrowRight size={12} strokeWidth={1.5} />
          </Link>
        </div>

        {/* grid items*/}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {collection.map((item, i) => (
            <div key={i} className="group cursor-pointer">
              {/* image */}
              <div
                className="relative overflow-hidden aspect-3/4 bg-[#111109] mb-4"
                data-aos="fade-up"
                data-aos-delay={i * 100}
                data-aos-duration="1500"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {/* tag */}
                <span className="absolute top-3 left-3 font-['Jost'] text-[9px] tracking-[0.25em] uppercase bg-[#0a0a08]/80 text-yellow-500/70 px-2.5 py-1">
                  {item.tag}
                </span>
                {/* hover cta */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="font-sans text-[10px] tracking-[0.3em] uppercase border border-white/60 px-5 py-2.5 text-white">
                    View Piece
                  </span>
                </div>
              </div>
              {/* info */}
              <div className="flex items-center justify-between">
                <p className="font-['Public_Sans'] text-sm font-light tracking-wide text-white/80">
                  {item.name}
                </p>
                <p className=" text-xs text-yellow-500/70 tracking-wide">
                  {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* mobile view all */}
        <div className="mt-10 md:hidden text-center">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 font-['Jost'] text-[10px] tracking-[0.3em] uppercase text-white/40 hover:text-yellow-500 transition-colors duration-300"
          >
            View all pieces <ArrowRight size={12} strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* ── BRAND STATEMENT ── */}
      <section className="border-t border-white/5 px-8 md:px-20 py-24 flex flex-col md:flex-row md:items-center gap-10 md:gap-20">
        <div className="md:w-1/2">
          <span
            className="block font-['Jost'] text-[10px] tracking-[0.35em] uppercase text-yellow-500/60 mb-4"
            data-aos="fade-right"
            data-aos-duration="1500"
          >
            Our Identity
          </span>
          <h2
            className="font-['Public_Sans'] text-[clamp(1.6rem,3.5vw,2.8rem)] font-light leading-snug mb-6"
            data-aos="fade-right"
            data-aos-duration="1500"
          >
            Dressing the man who honors his roots
          </h2>
          <p
            className="font-['Public_Sans']  text-sm text-white/40 tracking-wide leading-relaxed max-w-md"
            data-aos="fade-right"
            data-aos-duration="1500"
          >
            Joey is a Lagos-born atelier crafting native menswear that bridges
            cultural heritage with modern refinement. Every stitch carries
            intention. Every piece, an identity.
          </p>
        </div>

        <div
          className="md:w-1/2 grid grid-cols-2 gap-3"
          data-aos="fade-left"
          data-aos-duration="1500"
        >
          {[
            { n: "150+", label: "Pieces crafted" },
            { n: "3", label: "Years of mastery" },
            { n: "100%", label: "Hand-tailored" },
            { n: "1", label: "Atelier, Lagos" },
          ].map((s) => (
            <div
              key={s.label}
              className="border border-white/5 p-6 flex flex-col gap-1"
            >
              <span className="font-['Public_Sans'] text-3xl font-light text-yellow-500">
                {s.n}
              </span>
              <span className=" text-[10px] tracking-[0.2em] uppercase text-white/30">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* scroll to top */}
      <ScrollToTop />

      {/* ── FOOTER ── */}
      <section className="border-t border-white/5 px-8 md:px-20 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
        <p className="font-['Public_Sans'] text-xl font-light text-white/60 max-w-sm">
          Ready for a piece made for you?
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-3 bg-yellow-500 text-[#0a0a08]  text-[11px] tracking-[0.3em] uppercase px-8 py-4 hover:bg-yellow-400 transition-colors duration-300"
        >
          Book a Consultation
          <ArrowRight size={14} strokeWidth={2} />
        </Link>
      </section>
    </main>
  );
}
