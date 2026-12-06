import { ENQUIRY_SERVICES } from "../utils/constants";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Bean, Coffee, ConciergeBell, Container, PackageOpen, Wine } from "lucide-react";
import { useEnquiry } from "../context/useEnquiry";
import corporateImage from "../assets/images/hero-filter-coffee.jpg";
import machineImage from "../assets/images/machine-bean-to-cup.jpg";
import wholesaleImage from "../assets/images/tea-masala-chai.jpg";
import canteenImage from "../assets/images/soup-tomato.jpg";
import eventsImage from "../assets/images/events-banquet.jpg";

const styles = {
  servicesAction: `
    services-action absolute right-[clamp(.85rem,_1.5vw,_1.45rem)] bottom-[clamp(.85rem,_1.5vw,_1.45rem)] grid
    w-[2.75rem] h-[2.75rem] place-items-center [border:1px_solid_#b57825] [border-radius:99rem]
    text-[color:#701f1a] [&_svg]:[transition:transform_.3s_ease] motion-reduce:[&_svg]:transition-none
  `,
  servicesCard: `
    services-card relative flex flex-col h-full overflow-hidden [border:1px_solid_#b97d2c52]
    [border-radius:clamp(1rem,_1.65vw,_1.8rem)] [background:linear-gradient(130deg,_#fffaf3,_#f4eade)]
    [box-shadow:0_.65rem_1.3rem_-.65rem_#7643184a]
    [transition:transform_.3s_ease,_border-color_.3s_ease,_box-shadow_.3s_ease]
    [&:focus-within]:[outline:2px_solid_#925712] [&:focus-within]:outline-offset-[3px]
    [&_h3]:pl-[clamp(.45rem,_1vw,_1.1rem)] [&_h3]:[border-left:1px_solid_#be842c]
    [&_h3]:text-card-title [&_h3]:font-bold [&_h3]:leading-[1.02]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[transform:translateY(-3px)]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[border-color:#b97a24]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[box-shadow:0_1rem_1.65rem_-.7rem_#76431869]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover_img]:[transform:scale(1.035)]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover_.services-action_svg]:[transform:translateX(3px)]
    motion-reduce:transition-none
  `,
  servicesMedia: "services-media relative overflow-hidden [aspect-ratio:2.65] [background:#e6d4bd]",
  servicesMask: "services-mask absolute inset-0",
  servicesPhoto: `
    services-photo absolute inset-0 [&_img]:w-full [&_img]:h-full [&_img]:object-cover
    [&_img]:[transition:transform_.5s_ease] motion-reduce:[&_img]:transition-none
  `,
  servicesBody: "services-body flex-1 [padding:clamp(.85rem,_1.5vw,_1.45rem)]",
  servicesCurve: `
    services-curve relative block w-[calc(100%_+_2_*_var(--featured-gutter))] h-[var(--curve-height)]
    [margin:calc(-1_*_var(--curve-height)_-_.45rem)_calc(-1_*_var(--featured-gutter))_.45rem] pointer-events-none
    [&_path:first-child]:[fill:#5d0c24] [&_path:last-child]:[fill:none] [&_path:last-child]:[stroke:#f1c66f]
    [&_path:last-child]:[stroke-width:3px] [&_path:last-child]:[vector-effect:non-scaling-stroke]
  `,
  servicesCardHeading: `
    services-card-heading grid [grid-template-columns:auto_auto_minmax(0,_1fr)] items-center
    [gap:clamp(.4rem,_.85vw,_.95rem)]
  `,
  servicesNumber: `
    services-number text-[color:var(--services-antique)]
    [font:700_clamp(1.9rem,_2.75vw,_3rem)/.9_var(--font-display)] lining-nums
  `,
  servicesIcon: "services-icon w-[clamp(1.65rem,_2.65vw,_2.85rem)] h-auto text-[color:#a26619]",
  servicesDescription: `
    services-description mt-[.55rem] pr-[3rem] text-[color:var(--services-ink)]
    text-[length:clamp(.95rem,_1.14vw,_1.17rem)] leading-[1.26]
  `,
  servicesLink: `
    services-link text-[color:inherit] cursor-pointer [&::after]:absolute [&::after]:z-2 [&::after]:inset-0
    [&::after]:content-['']
  `,
  servicesSection: `
    services-section scroll-mt-20 [--services-ink:#242424] [--services-antique:#925712] relative overflow-hidden
    py-section-y
    [background:radial-gradient(ellipse_at_top,_#fff9f0,_transparent_67%),_linear-gradient(140deg,_#efe5d6,_#faf7f2_25%,_#faf7f2_74%,_#efe5d6)]
    [&::before]:absolute [&::before]:w-[clamp(9rem,_28vw,_30rem)] [&::before]:[aspect-ratio:1]
    [&::before]:[border:2px_solid_#ba863d40] [&::before]:[border-radius:50%] [&::before]:content-['']
    [&::before]:pointer-events-none [&::before]:top-0 [&::before]:left-0
    [&::before]:[transform:translate(-48%,_-83%)] [&::after]:absolute [&::after]:w-[clamp(9rem,_28vw,_30rem)]
    [&::after]:[aspect-ratio:1] [&::after]:[border:2px_solid_#ba863d40] [&::after]:[border-radius:50%]
    [&::after]:content-[''] [&::after]:pointer-events-none [&::after]:right-0 [&::after]:bottom-0
    [&::after]:[transform:translate(48%,_83%)]
  `,
  servicesCorner: `
    services-corner absolute top-[.5rem] right-[-1%] w-[clamp(3rem,_13vw,_13rem)] h-auto text-[color:#a86e2526]
    [transform:rotate(20deg)] pointer-events-none
  `,
  servicesInner: "services-inner relative w-[min(100%_-_clamp(2rem,_6.5vw,_7rem),_106rem)] mx-auto",
  servicesHeading: `
    services-heading mx-auto mb-section-gap text-center [&_h2]:mt-[.4rem]
    [&_h2]:text-section-title [&_h2]:font-bold [&_h2]:tracking-[-.025em]
    [&_h2]:leading-[.97] [&_h2]:text-balance [&_h2_span]:block [&_h2_span]:mt-[.13em]
    [&_h2_span]:text-[color:#6b371b] [&_h2_span]:text-[length:.84em]
  `,
  servicesEyebrow: `
    services-eyebrow services-heading-copy inline-flex items-center gap-[.85rem]
    text-[length:clamp(.82rem,_1.25vw,_1.18rem)] [font-weight:650] tracking-[.1em] uppercase
    [&::before]:w-[clamp(2rem,_4.6vw,_4.6rem)] [&::before]:h-[2px] [&::before]:[background:#ad701b]
    [&::before]:content-['']
  `,
  servicesDivider: "services-divider flex items-center justify-center gap-[.7rem] mt-[1rem] text-[color:#a76913]",
  servicesRule: "services-rule w-[clamp(2.15rem,_5vw,_5rem)] h-[1px] [background:currentColor]",
  servicesGrid: `
    services-grid grid [grid-template-columns:minmax(0,_1fr)] [gap:clamp(.9rem,_1.35vw,_1.5rem)]
    min-[40rem]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]
    min-[65rem]:[grid-template-columns:minmax(0,_36fr)_repeat(2,_minmax(0,_32fr))] min-[65rem]:auto-rows-fr
  `,
  servicesItemFeatured: `
    services-item services-item--featured min-w-0 [&_.services-card]:[border-color:#c89942]
    [&_.services-card]:[background:linear-gradient(145deg,_#700d2b,_#4a071d_70%)]
    [&_.services-card]:text-[color:#fff9ef] [&_.services-media]:flex-1
    [&_.services-media]:min-h-[clamp(12rem,_20vw,_20.5rem)] [&_.services-media]:[aspect-ratio:auto]
    [&_.services-photo]:[inset-block:-6%] [&_.services-body]:[--featured-gutter:clamp(1.2rem,_3.45vw,_3.9rem)]
    [&_.services-body]:[--curve-height:clamp(2.7rem,_5.2vw,_5.5rem)] [&_.services-body]:flex-none
    [&_.services-body]:[padding:.45rem_var(--featured-gutter)_clamp(1.05rem,_1.7vw,_1.85rem)]
    [&_.services-body]:[background:radial-gradient(ellipse_at_top_left,_#72112c,_#4a071d_77%)]
    [&_.services-card-heading]:[grid-template-columns:auto_1fr] [&_.services-card-heading]:[gap:.6rem_1rem]
    [&_.services-number]:text-[color:#f4c76e] [&_.services-icon]:text-[color:#f4c76e]
    [&_.services-icon]:box-content [&_.services-icon]:pl-[1rem]
    [&_.services-icon]:[border-left:1px_solid_#d4af377d] [&_h3]:[grid-column:1_/_-1] [&_h3]:[padding:0]
    [&_h3]:[border:0] [&_h3]:text-feature-title [&_.services-description]:[padding:0]
    [&_.services-description]:text-[color:#fff9ef] [&_.services-action]:static [&_.services-action]:inline-flex
    [&_.services-action]:w-[auto] [&_.services-action]:min-h-[2.75rem] [&_.services-action]:h-auto
    [&_.services-action]:gap-[.8rem] [&_.services-action]:mt-[.95rem]
    [&_.services-action]:[padding:.52rem_1.15rem]
    [&_.services-action]:[background:linear-gradient(110deg,_#f0b84e,_#ffdf91,_#e6aa40)]
    [&_.services-action]:text-[color:#3f0b14] [&_.services-action]:font-semibold min-[40rem]:[grid-column:1_/_-1]
    min-[65rem]:[grid-column:1] min-[65rem]:[grid-row:span_2]
  `,
  servicesItem: "services-item min-w-0",
};

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SERVICES = [
  {
    id: "corporate",
    name: "Corporate Coffee & Tea Management",
    description: "Machines, trained beverage manpower, consumables, daily counter operations, restocking and servicing.",
    icon: Coffee,
    image: corporateImage,
    featured: true,
    enquiry: ENQUIRY_SERVICES.corporate,
  },
  {
    id: "rental",
    name: "Beverage Machine Rental with Consumable Supply",
    description: "Machine placement on rent, consumable supply, maintenance and breakdown support.",
    icon: Container,
    image: machineImage,
    target: "#machines",
  },
  {
    id: "wholesale",
    name: "Wholesale Distribution of Beverages & Snacks",
    description: "Coffee powder, tea, packaged milk, milk powder and snacks supplied to retail channels.",
    icon: PackageOpen,
    image: wholesaleImage,
    target: "#products",
  },
  {
    id: "canteen",
    name: "Canteen Management",
    description: "Menu planning, procurement, staff, daily operations, hygiene, quality control and restocking.",
    icon: ConciergeBell,
    image: canteenImage,
    enquiry: ENQUIRY_SERVICES.canteen,
  },
  {
    id: "events",
    name: "Events & Catering",
    description: "Menu and food service, beverage counters, trained staff, logistics, guest flow and cleanup.",
    icon: Wine,
    image: eventsImage,
    target: "#events",
  },
];

function ServiceCard({ service, index, onEnquire }) {
  const { id, name, description, icon: Icon, image, featured, enquiry, target } = service;
  const titleId = `service-${id}-title`;
  const actionId = `service-${id}-action`;
  const action = (
    <span id={actionId} className={styles.servicesAction}>
      {featured ? "Explore Service" : <span className="sr-only">{enquiry ? "Enquire about" : "Explore"}</span>}
      <ArrowRight size={19} aria-hidden="true" />
    </span>
  );

  return (
    <li className={featured ? styles.servicesItemFeatured : styles.servicesItem}>
      <article className={styles.servicesCard}>
        <div className={styles.servicesMedia}>
          <div className={styles.servicesMask}>
            <div className={styles.servicesPhoto}>
              <img src={image} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
        <div className={styles.servicesBody}>
          {featured && (
            <svg className={styles.servicesCurve} viewBox="0 0 600 92" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 74C88 0 196 3 310 45S507 107 600 52V92H0Z" />
              <path d="M0 74C88 0 196 3 310 45S507 107 600 52" />
            </svg>
          )}
          <div className={styles.servicesCardHeading}>
            <span className={styles.servicesNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <Icon className={styles.servicesIcon} aria-hidden="true" strokeWidth={1.45} />
            <h3 id={titleId}>{name}</h3>
          </div>
          <p className={styles.servicesDescription}>{description}</p>
          {enquiry ? (
            <button type="button" className={styles.servicesLink} aria-labelledby={`${actionId} ${titleId}`} onClick={onEnquire}>
              {action}
            </button>
          ) : (
            <a className={styles.servicesLink} href={target} aria-labelledby={`${actionId} ${titleId}`}>
              {action}
            </a>
          )}
        </div>
      </article>
    </li>
  );
}

export default function ServicesSection() {
  const section = useRef(null);
  const { requestEnquiry } = useEnquiry();

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const heading = context.selector(".services-heading")[0];
      gsap.timeline({ scrollTrigger: { trigger: heading, start: "top 88%", once: true } })
        .from(context.selector(".services-heading-copy"), { autoAlpha: 0, y: 20, duration: 0.6, stagger: 0.1, ease: "power2.out" })
        .from(context.selector(".services-rule"), { scaleX: 0, duration: 0.55, ease: "power2.out" }, "-=0.3");

      context.selector(".services-card").forEach((card, index) => {
        gsap.timeline({
          delay: index * 0.08,
          scrollTrigger: { trigger: card, start: "top 94%", once: true },
          defaults: { ease: "power2.out" },
        })
          .from(card.closest(".services-item"), { opacity: 0, y: 22, duration: 0.55 })
          .from(card.querySelector(".services-mask"), { clipPath: "inset(0 0 100% 0)", duration: 0.8 }, 0.04)
          .from(card.querySelectorAll(".services-number, .services-icon, h3, .services-description, .services-action"),
            { opacity: 0, y: 9, duration: 0.4, stagger: 0.07 }, 0.2);
      });

      const featured = context.selector(".services-item--featured")[0];
      gsap.fromTo(featured.querySelector(".services-photo"), { yPercent: -4 }, {
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: featured, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    return () => media.revert();
  }, { scope: section });

  return (
    <section ref={section} id="services" className={styles.servicesSection} aria-labelledby="services-title">
      <Bean className={styles.servicesCorner} aria-hidden="true" strokeWidth={0.5} />
      <div className={styles.servicesInner}>
        <div className={styles.servicesHeading}>
          <p className={styles.servicesEyebrow}>Our Services</p>
          <h2 id="services-title" className="services-heading-copy">
            One Partner. Connected Services.
            <span>Practical Hospitality Operations.</span>
          </h2>
          <div className={styles.servicesDivider} aria-hidden="true">
            <span className={styles.servicesRule} /><Bean size={23} /><span className={styles.servicesRule} />
          </div>
        </div>
        <ul className={styles.servicesGrid}>
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} onEnquire={() => requestEnquiry(service.enquiry)} />
          ))}
        </ul>
      </div>
    </section>
  );
}

