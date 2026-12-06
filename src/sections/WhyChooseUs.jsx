import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Bean, Coffee, Coins, Leaf, Network, SlidersHorizontal, Wrench } from "lucide-react";
import coffeePhoto from "../assets/images/about-brass-cups.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STRENGTHS = [
  {
    icon: Award,
    title: "25+ Years of Industry Experience",
    description: "Founder Dhanasekar K brings more than 25 years of experience in food, beverage and catering.",
  },
  {
    icon: Network,
    title: "End-to-End Service Management",
    description: "Equipment, trained staff, consumables and day-to-day operations coordinated through one service partner.",
  },
  {
    icon: SlidersHorizontal,
    title: "Customised Requirements",
    description: "Service arrangements tailored to your location, audience, expected usage and requirements.",
  },
  {
    icon: Coins,
    title: "Affordable and Transparent Pricing",
    description: "Practical service arrangements built around your business needs and budget.",
  },
  {
    icon: Wrench,
    title: "Dependable Machine Support",
    description: "Machine installation, scheduled maintenance and breakdown support based on agreed service terms.",
  },
  {
    icon: Coffee,
    title: "Authentic Indian Taste",
    description: "South Indian filter coffee, masala chai and other Indian beverage favourites.",
  },
];

function Strengths({ items, side }) {
  const position = side === "left"
    ? "lg:col-start-1 lg:row-start-1"
    : "lg:col-start-3 lg:row-start-1";

  return (
    <ul data-why-side={side} className={`grid gap-5 lg:row-span-3 lg:grid-rows-subgrid lg:gap-5 ${position}`}>
      {items.map(({ title, description, icon: Icon }, index) => (
        <li key={title} data-why-strength className="flex min-w-0 flex-col">
          <div className="grid flex-1 grid-cols-[auto_minmax(0,1fr)] items-center gap-[clamp(.8rem,1.65vw,1.75rem)]">
            <Icon data-why-strength-copy aria-hidden="true" strokeWidth={1.5}
              className="size-[clamp(2.1rem,4.2vw,4.75rem)] text-[#f2c671]" />
            <div>
              <h3 data-why-strength-copy className="text-card-title leading-none font-bold text-pretty">
                {title}
              </h3>
              <p data-why-strength-copy className="mt-2 text-[clamp(1rem,1.25vw,1.26rem)] leading-snug text-[#f5e7d7]">
                {description}
              </p>
            </div>
          </div>
          {index < items.length - 1 && (
            <div data-why-strength-rule className="mt-3 flex items-center gap-2.5 text-[#f2c671] lg:mt-4" aria-hidden="true">
              <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#f1c373]" />
              <Bean size={17} />
              <span className="h-px flex-1 bg-linear-to-l from-transparent to-[#f1c373]" />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function WhyChooseUs() {
  const section = useRef(null);
  const counter = useRef(null);
  const counted = useRef(false);

  useGSAP(() => {
    const media = gsap.matchMedia(section);
    media.add("(prefers-reduced-motion: no-preference)", ({ selector }) => {
      const header = selector("[data-why-header]")[0];
      gsap.timeline({ scrollTrigger: { trigger: header, start: "top 89%", once: true } })
        .from(selector("[data-why-label]"), { opacity: 0, duration: 0.36 })
        .from(selector("[data-why-header-rule]"), { scaleX: 0, duration: 0.45, ease: "power2.out" }, "<")
        .from(selector("#why-us-title"), { yPercent: 105, duration: 0.53, ease: "power2.out" }, "-=0.2")
        .from(selector("[data-why-intro]"), { opacity: 0, y: 12, duration: 0.4 }, "-=0.2");

      const figure = selector("[data-why-figure]")[0];
      const badge = selector("[data-why-badge]")[0];
      gsap.timeline({
        scrollTrigger: { trigger: figure, start: "top 90%", once: true },
        defaults: { ease: "power2.out" },
      })
        .from(selector("[data-why-mask]"), { clipPath: "inset(100% 0 0 0)", duration: 0.8 })
        .from(selector("[data-why-outline]"), { clipPath: "inset(0 0 100% 0)", duration: 0.73 }, 0.1);

      const digits = counter.current;
      const count = { value: 0 };
      const experience = gsap.timeline({
        scrollTrigger: { trigger: badge, start: "top 92%", once: true },
      }).from(badge, { opacity: 0, y: 16, duration: 0.5, ease: "power2.out" });

      if (!counted.current) {
        experience.to(count, {
          value: 25,
          duration: 0.8,
          ease: "power2.out",
          onStart: () => { counted.current = true; },
          onUpdate: () => { digits.textContent = String(Math.floor(count.value)); },
          onComplete: () => { digits.textContent = "25+"; },
        }, 0.06);
      }

      selector("[data-why-strength]").forEach((row) => {
        const direction = row.closest("[data-why-side]").dataset.whySide === "left" ? -14 : 14;
        const siblingIndex = Array.from(row.parentElement.children).indexOf(row);
        const timeline = gsap.timeline({
          delay: siblingIndex * 0.08,
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
          defaults: { ease: "power2.out" },
        }).from(row.querySelectorAll("[data-why-strength-copy]"), {
          opacity: 0, x: direction, duration: 0.44, stagger: 0.065,
        });
        const rule = row.querySelector("[data-why-strength-rule]");
        if (rule) timeline.from(rule, { scaleX: 0, duration: 0.4 }, "-=0.27");
      });

      const tagline = selector("[data-why-tagline]")[0];
      gsap.timeline({ scrollTrigger: { trigger: tagline, start: "top 92%", once: true } })
        .from(tagline.querySelector("p"), { opacity: 0, y: 10, duration: 0.42 })
        .from(tagline.querySelectorAll("span"), { scaleX: 0, duration: 0.42 }, "<");

      return () => { digits.textContent = "25+"; };
    });
    media.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", ({ selector }) => {
      const figure = selector("[data-why-figure]")[0];
      gsap.fromTo(selector("[data-why-photo]"), { yPercent: -3 }, {
        yPercent: 3,
        ease: "none",
        scrollTrigger: { trigger: figure, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    return () => media.revert();
  }, { scope: section });

  return (
    <section ref={section} id="why-us" aria-labelledby="why-us-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-maroon py-section-y text-[#faf7f2]
        [background:radial-gradient(ellipse_at_51%_42%,#710e2a,transparent_68%),linear-gradient(140deg,#4a071d,#300510_73%,#52071c)]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-[clamp(5rem,14vw,12rem)] inset-x-[-10%]
        h-[clamp(8rem,18vw,18rem)] rounded-[50%] border-t-[5px] border-[#efbe6c] opacity-80" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[clamp(4rem,12vw,10rem)] inset-x-[-10%]
        h-[clamp(7rem,15vw,14rem)] rounded-[50%] border-b-[5px] border-[#e6ac54] opacity-80" />
      <Leaf aria-hidden="true" strokeWidth={0.75}
        className="pointer-events-none absolute top-0 -left-6 size-[clamp(4rem,11vw,11rem)] -rotate-25 text-[#d4b46a]/25" />
      <Bean aria-hidden="true" strokeWidth={0.85}
        className="pointer-events-none absolute -bottom-4 -right-3 size-[clamp(4rem,9vw,9rem)] rotate-20 text-[#ecb96a]/25" />

      <div className="relative mx-auto w-[min(100%_-_clamp(2rem,7vw,9rem),100rem)]">
        <header data-why-header className="mb-section-gap text-center">
          <div className="flex items-center justify-center gap-[clamp(.55rem,1.15vw,1.2rem)] text-[#f6cb7d]">
            <span data-why-header-rule aria-hidden="true" className="h-px w-[clamp(1.4rem,6vw,6.5rem)] bg-linear-to-r from-[#a56722] to-[#f5cf83]" />
            <p data-why-label className="flex items-center gap-2 text-[clamp(.82rem,1.4vw,1.4rem)] font-semibold tracking-[.1em] uppercase">
              <Bean aria-hidden="true" className="size-[1.1em]" /> Why Choose Us
            </p>
            <span data-why-header-rule aria-hidden="true" className="h-px w-[clamp(1.4rem,6vw,6.5rem)] bg-linear-to-l from-[#a56722] to-[#f5cf83]" />
          </div>
          <div className="overflow-hidden pb-1">
            <h2 id="why-us-title" className="mt-1.5 text-section-title leading-[.98] font-bold tracking-[-.025em] text-balance">
              Why Choose SSN Café Enterprises?
            </h2>
          </div>
          <p data-why-intro className="mx-auto mt-2 max-w-[65ch] text-[clamp(1rem,1.5vw,1.52rem)] leading-snug text-balance">
            One service partner for food, beverage and hospitality operations.
          </p>
        </header>

        <div className="grid gap-x-[clamp(1.25rem,2.65vw,2.85rem)] gap-y-section-gap md:grid-cols-2
          lg:grid-cols-[minmax(0,30fr)_minmax(0,40fr)_minmax(0,30fr)] lg:grid-rows-3 lg:gap-y-5">
          <figure data-why-figure
            className="relative mx-auto w-full max-w-[35rem] md:col-span-2
              lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center">
            <div className="relative aspect-[1.12] overflow-hidden
              rounded-[50%_50%_1.4rem_1.4rem/43%_43%_1.4rem_1.4rem] bg-dark-maroon">
              <div data-why-mask className="absolute inset-0 overflow-hidden">
                <img data-why-photo src={coffeePhoto} width={1200} height={1800}
                  alt="South Indian filter coffee served in traditional brass cups"
                  loading="lazy" decoding="async"
                  className="absolute inset-x-0 top-[-5%] h-[110%] w-full object-cover object-center" />
              </div>
              <div data-why-outline aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] border-[3px] border-[#e2af5c] shadow-[inset_0_1px_0_#f8d38a]" />
            </div>

            <figcaption data-why-badge className="absolute bottom-[3px] left-1/2 flex w-[min(80%,24rem)] -translate-x-1/2
              items-center justify-center gap-2 rounded-t-[50%_50%] rounded-b-[1.15rem] border-2 border-[#c28937]
              bg-linear-to-br from-[#eeb657] via-[#ffdf94] to-[#f3be65] px-3 pt-[clamp(.8rem,1.5vw,1.8rem)]
              pb-[clamp(.7rem,1.25vw,1.3rem)] text-center text-maroon shadow-[0_8px_20px_#2b070b45]">
              <Leaf aria-hidden="true" strokeWidth={1.3} className="hidden size-8 rotate-[-45deg] text-[#93540c] sm:block" />
              <div>
                <span ref={counter} aria-hidden="true" className="block font-display text-[clamp(3.35rem,5.6vw,6rem)] leading-[.82] font-bold lining-nums">25+</span>
                <p className="mt-1.5 text-[clamp(1rem,1.43vw,1.52rem)] leading-[1.12] font-semibold">
                  <span className="sr-only">25+ </span>Years of Founder's Industry Experience
                </p>
              </div>
              <Leaf aria-hidden="true" strokeWidth={1.3} className="hidden size-8 rotate-45 text-[#93540c] sm:block" />
            </figcaption>
          </figure>
          <Strengths items={STRENGTHS.slice(0, 3)} side="left" />
          <Strengths items={STRENGTHS.slice(3)} side="right" />
        </div>

        <div data-why-tagline className="mt-section-gap flex items-center justify-center gap-[clamp(.65rem,1.6vw,1.85rem)]">
          <span aria-hidden="true" className="h-px w-[clamp(1rem,6vw,6rem)] bg-linear-to-r from-transparent to-[#f1c373]" />
          <p className="rounded-full border border-[#c89040] bg-linear-to-r from-[#f0bc65] via-[#ffdd90] to-[#f0bc65]
            px-[clamp(1.1rem,4vw,4.25rem)] py-2.5 text-center font-display text-[clamp(1.4rem,2.25vw,2.5rem)] leading-tight font-bold text-maroon">
            Hospitality, Managed Better.
          </p>
          <span aria-hidden="true" className="h-px w-[clamp(1rem,6vw,6rem)] bg-linear-to-l from-transparent to-[#f1c373]" />
        </div>
      </div>
    </section>
  );
}

