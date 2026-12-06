import { ENQUIRY_SERVICES } from "../utils/constants";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight, Bean, BriefcaseBusiness, CalendarCheck, ChefHat, ClipboardList, Coffee,
  Gift, GraduationCap, HeartHandshake, Hospital, Leaf, Network, Store, Users, Utensils,
} from "lucide-react";
import EnquiryButton from "../components/EnquiryButton";
import { useEnquiry } from "../context/useEnquiry";
import banquetImage from "../assets/images/events-banquet.jpg";
import birthdayImage from "../assets/images/events-birthday.jpg";
import machineImage from "../assets/images/machine-bean-to-cup.jpg";
import soupImage from "../assets/images/soup-tomato.jpg";
import teaImage from "../assets/images/tea-masala-chai.jpg";
import beverageImage from "../assets/images/hero-filter-coffee.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const OVERVIEW = {
  id: "overview",
  title: "Events & Catering",
  image: banquetImage,
  alt: "Banquet tables set with glassware and floral centrepieces",
  position: "center 55%",
};

const CATEGORIES = [
  {
    id: "birthday", title: "Birthday Celebrations", icon: Gift, image: birthdayImage,
    alt: "Guests gathered around a birthday cake with lit candles", position: "50% 53%",
  },
  {
    id: "wedding", title: "Weddings & Receptions", icon: HeartHandshake, image: banquetImage,
    alt: "A formal banquet table with flowers, glassware and place settings", position: "37% 63%", scale: 1.2,
  },
  {
    id: "family", title: "Private & Family Gatherings", icon: Users, image: birthdayImage,
    alt: "Guests sharing a celebration at a dining table", position: "68% 49%", scale: 1.2,
  },
  {
    id: "conference", title: "Corporate Conferences", icon: BriefcaseBusiness, image: banquetImage,
    alt: "Several round tables arranged for banquet dining", position: "22% 34%", scale: 1.28,
  },
  {
    id: "showroom", title: "Retail Showroom Launches", icon: Store, image: machineImage,
    alt: "A commercial coffee machine preparing an espresso", position: "center 60%",
  },
  {
    id: "institution", title: "Hospital & Institutional Events", icon: Hospital, image: soupImage,
    alt: "Tomato soup served in a bowl", position: "center 52%",
  },
  {
    id: "education", title: "College Fests & School Events", icon: GraduationCap, image: teaImage,
    alt: "A glass of chai with fresh ginger", position: "center 54%",
  },
  {
    id: "beverages", title: "Standalone Beverage Orders", icon: Coffee, image: beverageImage,
    alt: "South Indian filter coffee served in traditional tumblers", position: "center 48%",
  },
];

const ACTIVITIES = [
  { title: "Multi-dish Food Service for Groups", icon: Utensils },
  { title: "Hot and Cold Beverage Counters", icon: Coffee },
  { title: "Dedicated Service Staff and Team Coordination", icon: Users },
  { title: "Event Logistics and Planning", icon: ClipboardList },
  { title: "Guest Flow and Crowd Coordination", icon: Network },
  { title: "Event Setup, Service and Post-Event Cleanup", icon: CalendarCheck },
];

const SHOWCASE_IMAGES = [OVERVIEW, ...CATEGORIES];

export default function Events() {
  const section = useRef(null);
  const [selected, setSelected] = useState(null);
  const { requestEnquiry } = useEnquiry();
  const active = selected ?? OVERVIEW;

  useGSAP(() => {
    const media = gsap.matchMedia(section);
    media.add("(prefers-reduced-motion: no-preference)", ({ selector }) => {
      const header = selector("[data-event-header]")[0];
      const showcase = selector("[data-event-showcase]")[0];
      const categoryGrid = selector("[data-event-categories]")[0];
      const scope = selector("[data-event-scope]")[0];
      const cta = selector("[data-event-cta]")[0];

      gsap.timeline({ scrollTrigger: { trigger: header, start: "top 90%", once: true }, defaults: { ease: "power2.out" } })
        .from(selector("[data-event-label]"), { opacity: 0, duration: 0.35 })
        .from(selector("[data-event-header-rule]"), { scaleX: 0, duration: 0.44 }, "<")
        .from(selector("#events-title"), { opacity: 0, y: 13, duration: 0.43 }, "-=0.23")
        .from(selector("[data-event-intro]"), { opacity: 0, y: 10, duration: 0.42 }, "-=0.25");

      gsap.timeline({ scrollTrigger: { trigger: showcase, start: "top 91%", once: true }, defaults: { ease: "power2.out" } })
        .from(selector("[data-event-photo-mask]"), { clipPath: "inset(0 100% 0 0)", duration: 0.8 })
        .from(selector("[data-event-edge]"), { clipPath: "inset(0 100% 0 0)", duration: 0.68 }, 0.13);

      gsap.from(selector("[data-event-card]"), {
        opacity: 0, y: 13, stagger: 0.07, duration: 0.4, ease: "power2.out",
        scrollTrigger: { trigger: categoryGrid, start: "top 92%", once: true },
      });

      gsap.timeline({ scrollTrigger: { trigger: scope, start: "top 92%", once: true }, defaults: { ease: "power2.out" } })
        .from(selector("#event-scope-title"), { opacity: 0, duration: 0.34 })
        .from(selector("[data-event-scope-rule]"), { scaleX: 0, duration: 0.43 }, "<")
        .from(selector("[data-event-activity]"), { opacity: 0, y: 8, duration: 0.35, stagger: 0.07 }, "-=0.21")
        .from(selector("[data-event-activity] svg"), { opacity: 0, scale: 0.91, duration: 0.36, stagger: 0.07 }, "<")
        .from(selector("[data-event-divider]"), { scaleY: 0, duration: 0.32, stagger: 0.06 }, "<");

      gsap.from(cta, {
        opacity: 0, y: 10, duration: 0.4, ease: "power2.out",
        scrollTrigger: { trigger: cta, start: "top 95%", once: true },
      });
    });

    media.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", ({ selector }) => {
      gsap.fromTo(selector("[data-event-parallax]"), { yPercent: -2.5 }, {
        yPercent: 2.5,
        ease: "none",
        scrollTrigger: {
          trigger: selector("[data-event-showcase]")[0], start: "top bottom", end: "bottom top", scrub: true,
        },
      });
    });

    return () => media.revert();
  }, { scope: section });

  return (
    <section ref={section} id="events" aria-labelledby="events-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#faf7f2] pt-section-y pb-section-wave
        [background:radial-gradient(ellipse_at_53%_36%,#fffbf4,transparent_72%),linear-gradient(135deg,#f7ead8,#faf7f2_53%,#f6e7d6)]">
      <Leaf aria-hidden="true" strokeWidth={0.75}
        className="pointer-events-none absolute -top-3 -right-5 hidden size-[clamp(4rem,10vw,10rem)] -rotate-30 text-[#697339]/30 sm:block" />
      <Bean aria-hidden="true" strokeWidth={0.8}
        className="pointer-events-none absolute -bottom-2 left-1 hidden size-[clamp(3rem,8vw,8rem)] -rotate-30 text-[#a06323]/30 sm:block" />
      <div aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-18 h-40 w-80 -rotate-25 rounded-[50%] border-b-2 border-[#c99243]/75" />
      <svg aria-hidden="true" className="pointer-events-none absolute size-0">
        <defs>
          <clipPath id="event-photo-shape" clipPathUnits="objectBoundingBox">
            <path d="M0,0 C.25,.23 .44,.13 .65,.13 C.86,.13 1,.31 1,.59 C1,.83 .84,.97 .61,.94 C.34,.91 .15,.91 0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative mx-auto w-[min(100%_-_clamp(2rem,6vw,6rem),104rem)]">
        <header data-event-header className="mx-auto mb-section-gap text-center">
          <ChefHat aria-hidden="true" strokeWidth={1.55} className="mx-auto mb-1 size-7 text-[#a86714]" />
          <div className="flex items-center justify-center gap-2.5 sm:gap-4">
            <span data-event-header-rule aria-hidden="true" className="h-px w-[clamp(1.6rem,7vw,7rem)] bg-linear-to-r from-[#eccc91] to-[#a86714]" />
            <p data-event-label className="text-[clamp(.85rem,1.45vw,1.48rem)] font-semibold tracking-[.1em] uppercase">Events &amp; Catering</p>
            <span data-event-header-rule aria-hidden="true" className="h-px w-[clamp(1.6rem,7vw,7rem)] bg-linear-to-l from-[#eccc91] to-[#a86714]" />
          </div>
          <h2 id="events-title" className="mt-1 text-section-title leading-none font-bold tracking-[-.023em] text-balance">
            Every Occasion. Seamlessly Managed.
          </h2>
          <p data-event-intro className="mx-auto mt-2.5 max-w-[94ch] text-[clamp(1rem,1.3vw,1.35rem)] leading-snug text-pretty text-[#333]">
            SSN Café Enterprises provides event catering and hospitality coordination for different event formats.
            The service can include menu planning, food preparation and service, beverage counters, trained staff,
            event logistics, guest flow coordination, setup and post-event cleanup.
          </p>
        </header>

        <div className="grid items-stretch gap-y-5 lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)] lg:gap-x-[clamp(1rem,1.45vw,1.55rem)]">
          <figure data-event-showcase className="relative isolate min-w-0">
            <div className="relative aspect-[1.6] overflow-hidden [clip-path:url(#event-photo-shape)]
              lg:-ml-[clamp(1rem,3vw,3rem)] lg:h-full lg:min-h-[18rem] lg:aspect-auto">
              <div data-event-edge aria-hidden="true"
                className="absolute inset-0 bg-linear-to-br from-[#e3a847] via-[#ffdf9c] to-[#8d4b1c]" />
              <div className="absolute inset-[3px] overflow-hidden bg-[#402516] [clip-path:url(#event-photo-shape)]">
                <div data-event-photo-mask className="absolute inset-0 overflow-hidden">
                  <div data-event-parallax className="absolute inset-x-0 inset-y-[-4%]">
                    {SHOWCASE_IMAGES.map(({ id, image, alt, position, scale }) => (
                      <img key={id} src={image} alt={alt} aria-hidden={active.id !== id}
                        loading="lazy" decoding="async" data-active={active.id === id}
                        style={{ objectPosition: position, scale }}
                        className="absolute inset-0 size-full object-cover opacity-0 data-[active=true]:z-10 data-[active=true]:opacity-100
                          motion-safe:transition-opacity motion-safe:duration-500" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <figcaption aria-live="polite" className="mx-auto mt-2 w-fit rounded-full bg-[#f3e6d3] px-3 py-1 text-center text-xs font-medium text-maroon
              lg:absolute lg:bottom-7 lg:left-1">
              {active.title}{active.id === "beverages" ? " for Events" : ""} · Illustrative photography
            </figcaption>
          </figure>

          <div data-event-categories>
            <div className="mb-3 flex items-center justify-center gap-2 text-[#a86714] sm:gap-3">
              <span aria-hidden="true" className="hidden h-px flex-1 bg-linear-to-r from-[#f0d5a7] to-[#a86714] sm:block" />
              <Bean aria-hidden="true" className="hidden size-5 sm:block" />
              <h3 className="rounded-full border border-[#ca9141] bg-maroon px-[clamp(.8rem,1.5vw,1.6rem)] py-1.5 text-center
                text-card-title leading-none font-bold text-ivory">
                Event Categories We Cater To
              </h3>
              <Bean aria-hidden="true" className="hidden size-5 sm:block" />
              <span aria-hidden="true" className="hidden h-px flex-1 bg-linear-to-l from-[#f0d5a7] to-[#a86714] sm:block" />
            </div>
            <ul className="grid auto-rows-fr grid-cols-2 gap-2.5 sm:grid-cols-4 xl:gap-3">
              {CATEGORIES.map((category) => {
                const { id, title, icon: Icon, image, position, scale } = category;
                const isSelected = selected?.id === id;

                return (
                  <li key={id} data-event-card className="min-w-0">
                    <button type="button" aria-pressed={isSelected}
                      aria-label={id === "beverages" ? "Standalone Beverage Orders for Events" : title}
                      onClick={() => setSelected(isSelected ? null : category)}
                      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[1rem] border border-[#ce9b58]/65
                        bg-[#fdf1df] text-left shadow-[0_5px_10px_-6px_#975d366b] hover:border-[#af721f] aria-pressed:border-[#a86a18]
                        aria-pressed:bg-[#f6e1bc] aria-pressed:shadow-[0_0_0_2px_#be8231] motion-safe:transition-[background-color,border-color,box-shadow]">
                      <span className="relative block aspect-[2.15] w-full shrink-0 overflow-hidden border-b border-[#d9af77]/65">
                        <img src={image} alt="" loading="lazy" decoding="async" style={{ objectPosition: position, scale }}
                          className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:[transform:scale(1.055)]" />
                      </span>
                      <span className="flex min-h-12 flex-1 items-center gap-2 px-2 py-2.5 xl:px-3">
                        <Icon aria-hidden="true" strokeWidth={1.55} className="size-[clamp(1.35rem,2.3vw,2.4rem)] shrink-0 text-[#a86714]" />
                        <span className="font-display text-[clamp(1.13rem,1.4vw,1.48rem)] leading-[1.03] font-bold">{title}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div data-event-scope className="mt-section-gap">
          <Bean aria-hidden="true" className="mx-auto mb-1 size-5 text-[#a86714]" />
          <div className="mx-auto mb-2.5 flex max-w-5xl items-center justify-center gap-3 sm:gap-5">
            <span data-event-scope-rule aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-[#f0d5a7] to-[#a86714]" />
            <h3 id="event-scope-title" className="text-center font-sans text-group-heading leading-tight font-semibold tracking-[.09em] uppercase">
              What We Handle
            </h3>
            <span data-event-scope-rule aria-hidden="true" className="h-px flex-1 bg-linear-to-l from-[#f0d5a7] to-[#a86714]" />
          </div>

          <ul className="grid grid-cols-2 rounded-[1.45rem] border border-[#e4bf7f]/55 bg-[#faecd6] px-1.5 py-1
            shadow-[0_7px_12px_-9px_#b17b36ab] sm:grid-cols-3 sm:px-3 xl:grid-cols-6 xl:rounded-[2.5rem]">
            {ACTIVITIES.map(({ title, icon: Icon }, index) => (
              <li key={title} data-event-activity className="relative flex min-w-0 items-center gap-2 px-2 py-3 xl:gap-2.5 xl:px-3">
                {index > 0 && (
                  <span data-event-divider aria-hidden="true" className={`absolute left-0 inset-y-2 w-px bg-[#bf8c46]/75
                    ${index % 2 ? "block" : "hidden"} ${index % 3 ? "sm:block" : "sm:hidden"} xl:block`} />
                )}
                <Icon aria-hidden="true" strokeWidth={1.55} className="size-[clamp(1.4rem,2.7vw,3rem)] shrink-0 text-[#a86714]" />
                <span className="font-display text-[clamp(1.06rem,1.3vw,1.36rem)] leading-[1.05] font-bold">{title}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-center text-[.85rem] text-[#333]">The service scope depends on the agreed customer requirements.</p>
        </div>

        <div data-event-cta className="mt-[clamp(1rem,1.7vw,1.7rem)] flex justify-center">
          <EnquiryButton to={null} variant="dark" icon={ArrowRight} onClick={() => requestEnquiry(ENQUIRY_SERVICES.events, selected?.title)}
            className="min-h-12 border-[#cd9948]! bg-linear-to-r from-[#490817] via-burgundy to-[#490817]
              px-[clamp(1.35rem,3.7vw,4rem)]! font-display text-[clamp(1.3rem,1.75vw,1.92rem)]! tracking-normal! normal-case!
              hover:border-[#e8b75f]! [&>svg]:text-[#f4c66d]">
            Enquire for Your Event
          </EnquiryButton>
        </div>
      </div>

      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(2rem,5.1vw,5.25rem)] w-full"
        viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path className="fill-maroon" d="M0 45C260 18 457 88 724 85S1111 18 1440 49V90H0Z" />
        <path className="fill-none stroke-[#d9a351] stroke-[5]" d="M0 45C260 18 457 88 724 85S1111 18 1440 49" />
      </svg>
    </section>
  );
}

