import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollToTop from "../components/ScrollToTop";

// ── swap these with your actual assets ──
import cloth1 from "../assets/cloth1.jpeg";
import cloth2 from "../assets/cloth2.jpeg";
import cloth3 from "../assets/cloth3.jpeg";
import cloth4 from "../assets/cloth4.jpeg";

const values = [
  {
    number: "01",
    title: "Heritage First",
    body: "Every silhouette draws from centuries of West African craft tradition. We don't borrow culture — we carry it forward.",
  },
  {
    number: "02",
    title: "Intentional Craft",
    body: "No shortcuts. No mass production. Each piece is cut, sewn, and finished by hand in our Lagos atelier.",
  },
  {
    number: "03",
    title: "The Modern Man",
    body: "Joey exists at the intersection of roots and relevance — for the man who honours where he's from without being frozen there.",
  },
];

const team = [
  {
    img: cloth1,
    name: "Joseph Adeyemi",
    role: "Founder & Lead Tailor",
  },
  {
    img: cloth2,
    name: "Tunde Okafor",
    role: "Senior Pattern Maker",
  },
  {
    img: cloth3,
    name: "Emeka Nwosu",
    role: "Fabric Curator",
  },
];

const timeline = [
  {
    year: "2021",
    event:
      "Joey was founded in Surulere, Lagos — operating out of a single room with a focus on bespoke native wear.",
  },
  {
    year: "2022",
    event:
      "Word spread organically. Joey completed its first wave of bespoke commissions for private clients.",
  },
  {
    year: "2023",
    event:
      "The atelier relocated to Victoria Island, expanding operations and introducing a limited ready-to-wear offering.",
  },
  {
    year: "2024",
    event:
      "Over 150 pieces crafted. Joey gained wider recognition within Lagos’ fashion community.",
  },
  {
    year: "2025",
    event:
      "The online store launched, making Joey’s work accessible to clients across Nigeria.",
  },
];

export default function About() {
  return (
    <main className="bg-[#0a0a08] text-white overflow-x-hidden">
      {/* ── PAGE HEADER ── */}
      <section className="relative border-b border-white/5 px-8 md:px-20 pt-20 pb-16 overflow-hidden">
        {/* decorative bg number */}
        <span className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 font-['Public_Sans'] text-[clamp(6rem,18vw,14rem)] font-light text-white/3 leading-none select-none pointer-events-none">
          03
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
            About Us
          </h1>
          <p
            className="text-sm text-white/35 tracking-widest uppercase"
            data-aos="fade-right"
            data-aos-delay="100"
            data-aos-duration="1500"
          >
            Lagos, Nigeria &nbsp;·&nbsp; Est. 2021
          </p>
        </div>
      </section>

      {/* ── OPENING STATEMENT ── */}
      <section className="px-8 md:px-20 py-24 flex flex-col md:flex-row gap-12 md:gap-24 items-start">
        {/* large pull quote */}
        <div
          className="md:w-1/2"
          data-aos="fade-right"
          data-aos-duration="1500"
        >
          <h2 className="font-['Public_Sans'] text-[clamp(1.8rem,4vw,3.2rem)] font-light leading-[1.12] tracking-[-0.01em]">
            We exist for the man who refuses to choose between{" "}
            <em className="not-italic text-yellow-500">who he is</em> and{" "}
            <em className="not-italic text-yellow-500/60">where he's going.</em>
          </h2>
        </div>

        {/* body text + divider */}
        <div
          className="md:w-1/2 flex flex-col gap-6"
          data-aos="fade-left"
          data-aos-duration="1500"
        >
          <div className="w-8 h-px bg-yellow-500/40" />
          <p className="font-['Public_Sans'] text-sm text-white/40 tracking-wide leading-relaxed">
            Joey started in Lagos with one clear belief: native wear should feel
            like real clothes, not dress-up. Designed for the modern Nigerian
            man clean cuts, modern silhouettes, and culture that feels alive.
          </p>
          <p className="font-['Public_Sans'] text-sm text-white/40 tracking-wide leading-relaxed">
            So we built something different. An atelier where agbada, kaftan,
            and senator wear are treated with the same rigour as Savile Row
            tailoring precise, personal, and built to last.
          </p>
          <p className="font-['Public_Sans'] text-sm text-white/40 tracking-wide leading-relaxed">
            Every piece starts with a conversation. It ends with something
            uniquely yours.
          </p>
        </div>
      </section>

      {/* ── IMAGE MOSAIC ── */}
      <section
        className="px-8 md:px-20 pb-24 grid grid-cols-12 gap-3 md:gap-4"
        data-aos="fade-up"
        data-aos-duration="1500"
      >
        {/* tall left */}
        <div className="col-span-5 row-span-2 relative overflow-hidden aspect-3/5 bg-[#111109]">
          <img
            src={cloth1}
            alt=""
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0a0a08]/60 to-transparent" />
        </div>

        {/* top right two */}
        <div className="col-span-7 relative overflow-hidden aspect-video bg-[#111109]">
          <img
            src={cloth2}
            alt=""
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0a0a08]/40 to-transparent" />
        </div>
        <div className="col-span-7 relative overflow-hidden aspect-video bg-[#111109]">
          <img
            src={cloth3}
            alt=""
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0a0a08]/40 to-transparent" />
        </div>
      </section>

      {/* ── MARQUEE DIVIDER ── */}
      <div className="border-y border-white/5 py-4 overflow-hidden whitespace-nowrap">
        <div className="inline-flex gap-8 infinite-scroll">
          {Array(2)
            .fill(["Heritage", "Craft", "Identity", "Lagos", "Menswear"])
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

      {/* ── VALUES ── */}
      <section className="px-8 md:px-20 py-24">
        <div className="flex items-end justify-between mb-14">
          <div>
            <span
              className="block text-[14px] tracking-[0.35em] uppercase text-yellow-500/60 mb-3"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              What We Stand For
            </span>
            <h2
              className="font-['Public_Sans'] text-[clamp(1.8rem,4vw,3rem)] font-light leading-tight"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              Our Principles
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
          {values.map((v, i) => (
            <div
              key={v.number}
              className="bg-[#0a0a08] p-8 flex flex-col gap-6"
              data-aos="fade-up"
              data-aos-delay={i * 100}
              data-aos-duration="1500"
            >
              <span className="font-['Jost'] text-[14px] tracking-[0.3em] text-yellow-500/50">
                {v.number}
              </span>
              <h3 className="font-['Public_Sans'] text-lg font-light text-white/90 leading-snug">
                {v.title}
              </h3>
              <p className="font-['Public_Sans'] text-sm text-white/35 tracking-wide leading-relaxed">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="border-t border-white/5 px-8 md:px-20 py-24">
        <div className="mb-14">
          <span
            className="block text-[14px] tracking-[0.35em] uppercase text-yellow-500/60 mb-3"
            data-aos="fade-right"
            data-aos-duration="1500"
          >
            The Journey
          </span>
          <h2
            className="font-['Public_Sans'] text-[clamp(1.8rem,4vw,3rem)] font-light leading-tight"
            data-aos="fade-right"
            data-aos-duration="1500"
          >
            How We Got Here
          </h2>
        </div>

        <div className="flex flex-col">
          {timeline.map((t, i) => (
            <div
              key={t.year}
              className="flex gap-8 md:gap-16 items-start border-t border-white/5 py-8"
              data-aos="fade-up"
              data-aos-delay={i * 80}
              data-aos-duration="1200"
            >
              <span className="font-['Jost'] text-[11px] tracking-[0.25em] text-yellow-500/60 w-12 shrink-0 pt-0.5">
                {t.year}
              </span>
              <p className="font-['Public_Sans'] text-sm text-white/50 tracking-wide leading-relaxed">
                {t.event}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="border-t border-white/5 px-8 md:px-20 py-24">
        <div className="flex items-end justify-between mb-14">
          <div>
            <span
              className="block text-[10px] tracking-[0.35em] uppercase text-yellow-500/60 mb-3"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              The People
            </span>
            <h2
              className="font-['Public_Sans'] text-[clamp(1.8rem,4vw,3rem)] font-light leading-tight"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              Behind the Craft
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {team.map((m, i) => (
            <div
              key={m.name}
              className="group cursor-default"
              data-aos="fade-up"
              data-aos-delay={i * 100}
              data-aos-duration="1500"
            >
              {/* image */}
              <div className="relative overflow-hidden aspect-3/4 bg-[#111109] mb-4">
                <img
                  src={m.img}
                  alt={m.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a08]/70 to-transparent" />
              </div>
              {/* info */}
              <div className="flex items-center justify-between">
                <p className="font-['Public_Sans'] text-sm font-light tracking-wide text-white/80">
                  {m.name}
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-yellow-500/50">
                  {m.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="border-t border-white/5 px-8 md:px-20 py-20">
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5"
          data-aos="fade-up"
          data-aos-duration="1500"
        >
          {[
            { n: "150+", label: "Pieces crafted" },
            { n: "3", label: "Years of mastery" },
            { n: "100%", label: "Hand-tailored" },
            { n: "1", label: "Atelier, Lagos" },
          ].map((s) => (
            <div key={s.label} className="bg-[#0a0a08] p-8 flex flex-col gap-1">
              <span className="font-['Public_Sans'] text-3xl font-light text-yellow-500">
                {s.n}
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/30">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA FOOTER ── */}
      <section className="border-t border-white/5 px-8 md:px-20 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
        <p className="font-['Public_Sans'] text-xl font-light text-white/60 max-w-sm">
          Ready to wear something made for you?
        </p>
        <div className="flex items-center gap-4">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 font-['Jost'] text-[11px] tracking-[0.3em] uppercase text-white/40 border border-white/10 px-6 py-3.5 hover:border-yellow-500/40 hover:text-yellow-500 transition-all duration-300"
          >
            View Collection
            <ArrowRight size={12} strokeWidth={1.5} />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-yellow-500 text-[#0a0a08] font-['Jost'] text-[11px] tracking-[0.3em] uppercase px-8 py-4 hover:bg-yellow-400 transition-colors duration-300"
          >
            Book a Consultation
            <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </section>

      <ScrollToTop />
    </main>
  );
}
