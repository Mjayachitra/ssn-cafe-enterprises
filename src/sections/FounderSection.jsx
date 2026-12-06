import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bean, Building2, Coins, HandHeart, Handshake, Image, Leaf } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PHILOSOPHY = [
  { title: "Genuine Service", icon: Handshake },
  { title: "Affordable Cost", icon: Coins },
  { title: "Long-Term Commitment", icon: HandHeart },
];

export default function FounderSection({ portrait }) {
  const section = useRef(null);
  const digits = useRef(null);
  const counted = useRef(false);

  useGSAP(() => {
    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", ({ selector }) => {
      const label = selector("[data-founder-label]")[0];
      const profile = selector("[data-founder-profile]")[0];
      const frame = selector("[data-founder-frame]")[0];
      const badge = selector("[data-founder-badge]")[0];
      const number = digits.current;

      gsap.from(label, {
        opacity: 0, duration: 0.4, ease: "power2.out",
        scrollTrigger: { trigger: label, start: "top 90%", once: true },
      });

      gsap.timeline({
        scrollTrigger: { trigger: frame, start: "top 90%", once: true },
        defaults: { ease: "power2.out" },
      })
        .from(selector("[data-founder-mask]"), { clipPath: "inset(0 0 100% 0)", duration: 0.72 })
        .from(selector("[data-founder-outline]"), { clipPath: "inset(0 0 100% 0)", duration: 0.65 }, 0.1);

      const experience = gsap.timeline({ scrollTrigger: { trigger: badge, start: "top 92%", once: true } })
        .from(badge, { opacity: 0, y: 14, duration: 0.48, ease: "power2.out" });

      if (!counted.current) {
        const count = { value: 0 };
        experience.to(count, {
          value: 25,
          duration: 0.8,
          ease: "power2.out",
          onStart: () => { counted.current = true; },
          onUpdate: () => { number.textContent = String(Math.floor(count.value)); },
          onComplete: () => { number.textContent = "25+"; },
        }, 0.06);
      }

      gsap.timeline({
        scrollTrigger: { trigger: profile, start: "top 91%", once: true },
        defaults: { ease: "power2.out" },
      })
        .from(selector("#founder-title"), { yPercent: 105, duration: 0.52 })
        .from(selector("[data-founder-identity]"), { opacity: 0, y: 8, duration: 0.35, stagger: 0.08 }, "-=0.23")
        .from(selector("[data-founder-profile-rule]"), { scaleX: 0, duration: 0.46 }, "-=0.24")
        .from(selector("[data-founder-bio] p, [data-founder-parent]"), {
          opacity: 0, y: 12, duration: 0.42, stagger: 0.085,
        }, "-=0.22");

      const philosophy = selector("[data-founder-philosophy]")[0];
      gsap.timeline({
        scrollTrigger: { trigger: philosophy, start: "top 90%", once: true },
        defaults: { ease: "power2.out" },
      })
        .from(selector("#founder-philosophy-title"), { opacity: 0, duration: 0.36 })
        .from(selector("[data-founder-philosophy-rule]"), { scaleX: 0, duration: 0.44 }, "<")
        .from(selector("[data-founder-belief]"), { opacity: 0, y: 9, duration: 0.42, stagger: 0.1 }, "-=0.23")
        .from(selector("[data-founder-belief] svg"), { opacity: 0, scale: 0.9, duration: 0.36, stagger: 0.1 }, "<");

      return () => { number.textContent = "25+"; };
    });

    if (portrait) {
      media.add("(min-width: 48rem) and (prefers-reduced-motion: no-preference)", ({ selector }) => {
        gsap.fromTo(selector("[data-founder-portrait]"), { yPercent: -2 }, {
          yPercent: 2,
          ease: "none",
          scrollTrigger: {
            trigger: selector("[data-founder-frame]")[0], start: "top bottom", end: "bottom top", scrub: true,
          },
        });
      });
    }

    return () => media.revert();
  }, { scope: section, dependencies: [portrait], revertOnUpdate: true });

  return (
    <section ref={section} id="founder" aria-labelledby="founder-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#faf7f2] pt-section-y pb-section-wave
        [background:radial-gradient(ellipse_at_50%_42%,#fffbf4,transparent_74%),linear-gradient(132deg,#f6e8d5,#faf7f2_54%,#f6e8d7)]">
      <Leaf aria-hidden="true" strokeWidth={0.7}
        className="pointer-events-none absolute -top-5 -right-5 hidden size-[clamp(4rem,11vw,11rem)] -rotate-30 text-[#72783a]/25 sm:block" />
      <Bean aria-hidden="true" strokeWidth={0.75}
        className="pointer-events-none absolute bottom-1 left-1 hidden size-[clamp(3rem,7vw,7rem)] -rotate-25 text-[#a46d2d]/30 sm:block" />
      <div aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-20 h-40 w-80 -rotate-25 rounded-[50%] border-b-2 border-[#c99243]/75" />

      <div className="relative mx-auto w-[min(100%_-_clamp(2rem,9vw,12rem),94rem)]">
        <div className="grid items-start gap-x-[clamp(1.4rem,4.5vw,5rem)] gap-y-5 md:grid-cols-[minmax(0,35fr)_minmax(0,65fr)]
          md:grid-rows-[auto_1fr] md:gap-y-3">
          <div data-founder-label className="text-center md:col-start-2 md:row-start-1 md:text-left">
            <Bean aria-hidden="true" className="mx-auto mb-1 size-6 text-[#a76a1b] md:mx-0" />
            <p className="flex items-center justify-center gap-2.5 text-[clamp(.75rem,1vw,1rem)] leading-tight font-semibold
              tracking-[.085em] uppercase md:justify-start">
              <span aria-hidden="true" className="h-px w-[clamp(.8rem,2.6vw,2.7rem)] shrink-0 bg-[#bb8136]" />
              Meet Our Founder &amp; Managing Director
              <span aria-hidden="true" className="h-px w-[clamp(.8rem,2.6vw,2.7rem)] shrink-0 bg-[#bb8136]" />
            </p>
          </div>

          <figure className="relative mx-auto w-full max-w-[26rem] pb-[clamp(2rem,2.7vw,2.8rem)] md:col-start-1 md:row-span-2 md:row-start-1 md:mx-0">
            <div data-founder-frame className="relative aspect-[.9] overflow-hidden rounded-[clamp(1.75rem,4.5vw,5rem)] shadow-[0_14px_24px_-18px_#56331092]">
              <div data-founder-mask className="absolute inset-0 overflow-hidden bg-[#efe5d6]">
                {portrait ? (
                  <img data-founder-portrait src={portrait} alt="Dhanasekar K" loading="lazy" decoding="async"
                    className="absolute inset-x-0 top-[-4%] h-[108%] w-full object-cover object-center" />
                ) : (
                  <div className="grid h-full place-content-center justify-items-center gap-3 px-5 pb-10 text-center text-maroon/75">
                    <Image aria-hidden="true" strokeWidth={1.25} className="size-[clamp(2.2rem,4vw,4rem)] text-[#9b682a]" />
                    <p className="font-display text-[clamp(1.45rem,2.25vw,2.4rem)] leading-tight font-semibold">Founder Photograph</p>
                  </div>
                )}
              </div>
              <div data-founder-outline aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] border-[3px] border-[#d6a052] shadow-[inset_0_1px_0_#ffeaaa]" />
            </div>

            <figcaption data-founder-badge className="absolute bottom-0 left-1/2 flex w-[min(85%,21rem)] -translate-x-1/2
              items-center justify-center gap-2 rounded-[clamp(1.8rem,5vw,5rem)] border-[3px] border-[#d9a44e]
              bg-linear-to-br from-burgundy to-[#300510] px-4 py-[clamp(.7rem,1.5vw,1.5rem)] text-center text-ivory
              shadow-[0_10px_16px_-9px_#503016ad]">
              <Leaf aria-hidden="true" strokeWidth={1.3} className="hidden size-[clamp(1.1rem,2.4vw,2.5rem)] shrink-0 -rotate-45 text-[#f3cb78] sm:block" />
              <div>
                <span ref={digits} aria-hidden="true" className="block font-display text-[clamp(3.2rem,5.2vw,5.5rem)] leading-[.82] font-bold lining-nums text-[#f6ce82]">25+</span>
                <p className="mt-1.5 text-[clamp(.98rem,1.4vw,1.4rem)] leading-[1.1] font-medium">
                  <span className="sr-only">25+ </span>Years of Industry Experience
                </p>
              </div>
              <Leaf aria-hidden="true" strokeWidth={1.3} className="hidden size-[clamp(1.1rem,2.4vw,2.5rem)] shrink-0 rotate-45 text-[#f3cb78] sm:block" />
            </figcaption>
          </figure>

          <div data-founder-profile className="md:col-start-2 md:row-start-2">
            <div className="overflow-hidden pb-1">
              <h2 id="founder-title" className="text-founder-title leading-[.9] font-bold tracking-[-.035em]">Dhanasekar K</h2>
            </div>
            <p data-founder-identity className="mt-3 inline-block rounded-full border border-[#e5b771]
              bg-linear-to-r from-[#f3c475] via-[#ffdf9a] to-[#eeb659] px-[clamp(.95rem,2.4vw,2.5rem)] py-1
              font-display text-[clamp(1.16rem,1.7vw,1.75rem)] leading-none font-bold">
              Managing Director
            </p>
            <p data-founder-identity className="mt-2 font-display text-[clamp(1.28rem,1.9vw,2rem)] leading-tight font-bold">
              SSN Café Enterprises
            </p>

            <div className="my-[clamp(.75rem,1.45vw,1.4rem)] flex max-w-2xl items-center gap-3 text-[#a76a1b]" aria-hidden="true">
              <span data-founder-profile-rule className="h-px flex-1 bg-linear-to-r from-[#e4b86a] to-[#9f6215]" />
              <Bean className="size-6" />
              <span data-founder-profile-rule className="h-px flex-1 bg-linear-to-l from-[#e4b86a] to-[#9f6215]" />
            </div>

            <div data-founder-bio className="max-w-[65ch] space-y-2.5 text-[clamp(1.03rem,1.44vw,1.55rem)] leading-snug text-[#333]">
              <p>Dhanasekar K leads SSN Café Enterprises with more than 25 years of experience in food, beverage and catering.</p>
              <p>His approach is grounded in genuine service, affordable solutions and long-term customer relationships.</p>
              <p>He believes dependable hospitality comes from understanding customer needs and managing the service behind every experience.</p>
            </div>

            <p data-founder-parent className="mt-[clamp(1rem,2vw,1.85rem)] inline-flex items-center gap-3 rounded-[1.1rem]
              border border-[#deb172]/35 bg-[#f7ead5] px-3 py-2 font-display text-[clamp(1.32rem,1.95vw,2.1rem)]
              leading-tight font-bold italic sm:rounded-full sm:px-5">
              <Building2 aria-hidden="true" strokeWidth={1.5} className="size-[1.25em] shrink-0 text-[#a76617]" />
              A sub-brand of Aishwarya Enterprises
            </p>
          </div>
        </div>

        <div data-founder-philosophy className="mt-section-gap">
          <div className="mb-3 flex items-center justify-center gap-3 sm:mb-4 sm:gap-5">
            <span data-founder-philosophy-rule aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-[#efc781] to-[#a66a1c]" />
            <h3 id="founder-philosophy-title" className="text-center font-sans text-group-heading leading-tight font-semibold tracking-[.09em] uppercase">
              Founder's Philosophy
            </h3>
            <span data-founder-philosophy-rule aria-hidden="true" className="h-px flex-1 bg-linear-to-l from-[#efc781] to-[#a66a1c]" />
          </div>
          <ul className="grid grid-cols-1 divide-y divide-[#b8823d]/70 rounded-[1.65rem] border border-[#e8c792]/45
            bg-[#faedd9] px-4 py-1 shadow-[0_7px_14px_-12px_#a36f35ab] md:grid-cols-3 md:divide-x md:divide-y-0 md:rounded-[3rem] md:py-3">
            {PHILOSOPHY.map(({ title, icon: Icon }) => (
              <li key={title} data-founder-belief
                className="flex min-w-0 items-center justify-center gap-[clamp(.65rem,1.35vw,1.5rem)] px-2 py-3 text-center
                  font-display text-[clamp(1.15rem,1.72vw,1.8rem)] leading-none font-bold md:px-3 md:py-2">
                <Icon aria-hidden="true" strokeWidth={1.35} className="size-[clamp(1.6rem,2.9vw,3rem)] shrink-0 text-[#a76617]" />
                {title}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(2rem,5vw,5.2rem)] w-full"
        viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path className="fill-maroon" d="M0 52C249 9 469 85 714 85S1178 24 1440 18V90H0Z" />
        <path className="fill-none stroke-[#dba652] stroke-[5]" d="M0 52C249 9 469 85 714 85S1178 24 1440 18" />
      </svg>
    </section>
  );
}

