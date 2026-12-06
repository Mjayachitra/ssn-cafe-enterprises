import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ClipboardList, Coffee, Handshake, RefreshCw, Settings, Wrench } from "lucide-react";
import EnquiryButton from "../components/EnquiryButton";
import coffeeImage from "../assets/images/hero-filter-coffee.jpg";
import assessmentImage from "../assets/images/machine-bean-to-cup.jpg";
import cateringImage from "../assets/images/events-banquet.jpg";
import setupImage from "../assets/images/machine-manual.jpg";
import deliveryImage from "../assets/images/coffee-cappuccino.jpg";
import supportImage from "../assets/images/machine-cold-coffee.jpg";

const styles = {
  workSection: `
    work-section scroll-mt-20 [--work-gold:#f0bd5c] relative overflow-hidden py-section-y
    [background:radial-gradient(ellipse_at_48%_40%,_#640e23,_transparent_70%),_linear-gradient(135deg,_#570a1e,_#3d0615_73%,_#630b24)]
    text-[color:#faf7f2] [&::before]:absolute [&::before]:w-[clamp(12rem,_37vw,_36rem)]
    [&::before]:h-[clamp(6rem,_16vw,_16rem)] [&::before]:[border-top:clamp(2px,_.5vw,_7px)_solid_#d6a35c]
    [&::before]:[border-radius:50%] [&::before]:[box-shadow:0_-1px_#f5d290] [&::before]:content-['']
    [&::before]:opacity-[.8] [&::before]:pointer-events-none [&::before]:top-0 [&::before]:left-0
    [&::before]:[transform:translate(-57%,_3%)_rotate(-25deg)] [&::after]:absolute
    [&::after]:w-[clamp(12rem,_37vw,_36rem)] [&::after]:h-[clamp(6rem,_16vw,_16rem)]
    [&::after]:[border-top:clamp(2px,_.5vw,_7px)_solid_#d6a35c] [&::after]:[border-radius:50%]
    [&::after]:[box-shadow:0_-1px_#f5d290] [&::after]:content-[''] [&::after]:opacity-[.8]
    [&::after]:pointer-events-none [&::after]:right-0 [&::after]:bottom-0
    [&::after]:[transform:translate(51%,_5%)_rotate(-25deg)]
  `,
  workOrnamentLeaves: `
    work-ornament work-ornament--leaves absolute w-[clamp(2.6rem,_7vw,_7rem)] [aspect-ratio:1.6]
    text-[color:#eab565] opacity-[.2] pointer-events-none [&::before]:absolute [&::before]:w-[53%]
    [&::before]:h-[78%] [&::before]:[border:1px_solid_currentColor] [&::before]:content-[''] [&::after]:absolute
    [&::after]:w-[53%] [&::after]:h-[78%] [&::after]:[border:1px_solid_currentColor] [&::after]:content-['']
    top-[1rem] right-[1.2rem] [transform:rotate(-25deg)]
    [&::before]:[background:linear-gradient(25deg,_transparent_48%,_currentColor_50%,_transparent_52%)]
    [&::before]:[border-radius:85%_0_85%_0]
    [&::after]:[background:linear-gradient(25deg,_transparent_48%,_currentColor_50%,_transparent_52%)]
    [&::after]:[border-radius:85%_0_85%_0] [&::after]:right-0 [&::after]:bottom-0
    [&::after]:[transform:rotate(50deg)]
  `,
  workOrnamentBeans: `
    work-ornament work-ornament--beans absolute w-[clamp(2.6rem,_7vw,_7rem)] [aspect-ratio:1.6]
    text-[color:#eab565] opacity-[.2] pointer-events-none [&::before]:absolute [&::before]:w-[53%]
    [&::before]:h-[78%] [&::before]:[border:1px_solid_currentColor] [&::before]:content-[''] [&::after]:absolute
    [&::after]:w-[53%] [&::after]:h-[78%] [&::after]:[border:1px_solid_currentColor] [&::after]:content-['']
    bottom-[.65rem] left-[1rem] [transform:rotate(25deg)]
    [&::before]:[background:linear-gradient(100deg,_transparent_47%,_currentColor_50%,_transparent_53%)]
    [&::before]:[border-radius:50%]
    [&::after]:[background:linear-gradient(100deg,_transparent_47%,_currentColor_50%,_transparent_53%)]
    [&::after]:[border-radius:50%] [&::after]:right-0 [&::after]:bottom-0
    [&::after]:[transform:rotate(-50deg)_scale(.77)]
  `,
  workInner: "work-inner relative w-[min(100%_-_clamp(2.5rem,_13vw,_16rem),_90rem)] mx-auto",
  workHeading: `
    work-heading mb-section-gap text-center [&_h2]:mt-[.12em] [&_h2]:text-[color:#f5e3c8]
    [&_h2]:text-section-title [&_h2]:font-bold [&_h2]:tracking-[-.02em]
    [&_h2]:leading-[.98] [&_h2]:text-balance
  `,
  workEyebrow: `
    work-eyebrow flex items-center justify-center [gap:clamp(.65rem,_1.2vw,_1.3rem)] text-[color:#f6d08a]
    text-[length:clamp(.85rem,_1.42vw,_1.4rem)] [font-weight:650] tracking-[.1em] uppercase
  `,
  workRule: "work-rule w-[clamp(1.65rem,_4vw,_4.25rem)] h-[1px] [background:var(--work-gold)]",
  workTitleMask: "work-title-mask overflow-hidden pb-[.2em]",
  workSubtitle: "work-subtitle mt-[.4em] text-[length:clamp(1rem,_1.43vw,_1.45rem)] leading-[1.4] text-balance",
  workGrid: `
    work-grid [--work-row-gap:1.65rem] [--work-column-gap:clamp(2rem,_4.45vw,_4.75rem)]
    [--work-curve-width:calc(var(--work-column-gap)_/_2)] [--work-card-anchor:70%] grid
    [grid-template-columns:minmax(0,_1fr)] [gap:var(--work-row-gap)_var(--work-column-gap)]
    min-[42rem]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] min-[42rem]:auto-rows-fr
    min-[65rem]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]
  `,
  workStep: `
    work-step [--work-turn:90deg] [--work-reveal:inset(0_0_calc(100%_-_var(--work-progress))_0)] relative min-w-0
    min-[42rem]:[grid-area:var(--work-row)_var(--work-col)]
    min-[42rem]:[--work-turn:var(--work-horizontal-turn,_0deg)]
    min-[42rem]:[--work-reveal:inset(0_calc(100%_-_var(--work-progress))_0_0)]
    min-[42rem]:[&:nth-child(1)]:[--work-row:1] min-[42rem]:[&:nth-child(1)]:[--work-col:1]
    min-[42rem]:[&:nth-child(2)]:[--work-row:1] min-[42rem]:[&:nth-child(2)]:[--work-col:2]
    min-[42rem]:[&:nth-child(3)]:[--work-row:2] min-[42rem]:[&:nth-child(3)]:[--work-col:2]
    min-[42rem]:[&:nth-child(4)]:[--work-row:2] min-[42rem]:[&:nth-child(4)]:[--work-col:1]
    min-[42rem]:[&:nth-child(5)]:[--work-row:3] min-[42rem]:[&:nth-child(5)]:[--work-col:1]
    min-[42rem]:[&:nth-child(6)]:[--work-row:3] min-[42rem]:[&:nth-child(6)]:[--work-col:2]
    min-[42rem]:max-[65rem]:[&:nth-child(3)]:[--work-horizontal-turn:180deg]
    min-[42rem]:max-[65rem]:[&:nth-child(3)]:[--work-reveal:inset(0_0_0_calc(100%_-_var(--work-progress)))]
    min-[42rem]:max-[65rem]:[&:nth-child(3)_.work-connector]:right-[100%]
    min-[42rem]:max-[65rem]:[&:nth-child(3)_.work-connector]:left-auto
    min-[42rem]:max-[65rem]:[&:nth-child(2)_.work-connector]:[--work-turn:90deg]
    min-[42rem]:max-[65rem]:[&:nth-child(2)_.work-connector]:[--work-reveal:inset(0_0_calc(100%_-_var(--work-progress))_0)]
    min-[42rem]:max-[65rem]:[&:nth-child(2)_.work-connector]:w-[var(--work-curve-width)]
    min-[42rem]:max-[65rem]:[&:nth-child(2)_.work-connector]:h-[calc(100%_+_var(--work-row-gap))]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-connector]:[--work-turn:90deg]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-connector]:[--work-reveal:inset(0_0_calc(100%_-_var(--work-progress))_0)]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-connector]:w-[var(--work-curve-width)]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-connector]:h-[calc(100%_+_var(--work-row-gap))]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-connector]:right-[100%]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-connector]:left-auto
    min-[42rem]:max-[65rem]:[&:nth-child(2)_.work-track]:[border:3px_dotted_currentColor]
    min-[42rem]:max-[65rem]:[&:nth-child(2)_.work-track]:[border-left:0]
    min-[42rem]:max-[65rem]:[&:nth-child(2)_.work-track]:[border-radius:0_100vw_100vw_0]
    min-[42rem]:max-[65rem]:[&:nth-child(2)_.work-arrow]:left-[100%]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-track]:[border:3px_dotted_currentColor]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-track]:[border-right:0]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-track]:[border-radius:100vw_0_0_100vw]
    min-[42rem]:max-[65rem]:[&:nth-child(4)_.work-arrow]:left-0 min-[65rem]:[&:nth-child(3)]:[--work-row:1]
    min-[65rem]:[&:nth-child(3)]:[--work-col:3] min-[65rem]:[&:nth-child(4)]:[--work-row:2]
    min-[65rem]:[&:nth-child(4)]:[--work-col:3] min-[65rem]:[&:nth-child(4)]:[--work-horizontal-turn:180deg]
    min-[65rem]:[&:nth-child(4)]:[--work-reveal:inset(0_0_0_calc(100%_-_var(--work-progress)))]
    min-[65rem]:[&:nth-child(5)]:[--work-row:2] min-[65rem]:[&:nth-child(5)]:[--work-col:2]
    min-[65rem]:[&:nth-child(5)]:[--work-horizontal-turn:180deg]
    min-[65rem]:[&:nth-child(5)]:[--work-reveal:inset(0_0_0_calc(100%_-_var(--work-progress)))]
    min-[65rem]:[&:nth-child(6)]:[--work-row:2] min-[65rem]:[&:nth-child(6)]:[--work-col:1]
    min-[65rem]:[&:nth-child(3)_.work-connector]:[--work-turn:90deg]
    min-[65rem]:[&:nth-child(3)_.work-connector]:[--work-reveal:inset(0_0_calc(100%_-_var(--work-progress))_0)]
    min-[65rem]:[&:nth-child(3)_.work-connector]:w-[var(--work-curve-width)]
    min-[65rem]:[&:nth-child(3)_.work-connector]:h-[calc(100%_+_var(--work-row-gap))]
    min-[65rem]:[&:nth-child(3)_.work-track]:[border:3px_dotted_currentColor]
    min-[65rem]:[&:nth-child(3)_.work-track]:[border-left:0]
    min-[65rem]:[&:nth-child(3)_.work-track]:[border-radius:0_100vw_100vw_0]
    min-[65rem]:[&:nth-child(3)_.work-arrow]:left-[100%]
    min-[65rem]:[&:nth-child(4)_.work-connector]:right-[100%]
    min-[65rem]:[&:nth-child(4)_.work-connector]:left-auto
    min-[65rem]:[&:nth-child(5)_.work-connector]:right-[100%]
    min-[65rem]:[&:nth-child(5)_.work-connector]:left-auto
  `,
  workCard: `
    work-card [--work-outline:#c9954d] flex flex-col h-full overflow-hidden
    [border:1px_solid_var(--work-outline)]
    [border-radius:50%_50%_1.4rem_1.4rem_/_clamp(5.5rem,_11vw,_11.5rem)_clamp(5.5rem,_11vw,_11.5rem)_1.4rem_1.4rem]
    [background:linear-gradient(130deg,_#faf7f2,_#f8ecdf)] [box-shadow:0_.72rem_1.3rem_-.6rem_#25020f74]
    text-[color:#4a071d] [transition:transform_.25s_ease,_box-shadow_.25s_ease]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[transform:translateY(-3px)]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[box-shadow:0_0_0_1px_#f9d780,_0_1rem_1.5rem_-.65rem_#25020f9c]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover_img]:[transform:scale(1.045)]
    motion-reduce:transition-none
  `,
  workMedia: `
    work-media relative [aspect-ratio:2.75] overflow-hidden [border-bottom:1px_solid_var(--work-outline)]
    [background:#b28663]
  `,
  workMask: "work-mask absolute inset-0",
  workPhoto: `
    work-photo absolute inset-0 [inset-block:-6%] [&_img]:w-full [&_img]:h-full [&_img]:object-cover
    [&_img]:[object-position:center_52%] [&_img]:[transition:transform_.45s_ease]
    motion-reduce:[&_img]:transition-none
  `,
  workContent: `
    work-content grid [grid-template-columns:auto_minmax(0,_1fr)] items-start [gap:clamp(.65rem,_1.1vw,_1.15rem)]
    [padding:clamp(.75rem,_1.15vw,_1.18rem)_clamp(.85rem,_1.45vw,_1.45rem)]
  `,
  workIcon: `
    work-icon box-content w-[clamp(1.65rem,_3vw,_3.1rem)] h-auto mt-[.15rem] pr-[clamp(.6rem,_1vw,_1.1rem)]
    [border-right:1px_solid_#bf8c48] text-[color:#995910]
  `,
  workCopy: `
    work-copy [&_h3]:text-card-title [&_h3]:font-bold [&_h3]:leading-[1.03]
    [&_p]:mt-[.34em] [&_p]:text-[color:#242424] [&_p]:text-[length:clamp(.92rem,_1.05vw,_1.11rem)]
    [&_p]:leading-[1.28]
  `,
  workNumber: "work-number inline-block [margin-inline-end:.15em] lining-nums",
  workConnector: `
    work-connector [--work-progress:100%] absolute z-1 top-[100%] left-[50%] w-[0] h-[var(--work-row-gap)]
    text-[color:var(--work-gold)] pointer-events-none min-[42rem]:top-[var(--work-card-anchor)]
    min-[42rem]:left-[100%] min-[42rem]:w-[var(--work-column-gap)] min-[42rem]:h-[0]
  `,
  workTrack: `
    work-track absolute inset-0 [border-left:3px_dotted_currentColor] [clip-path:var(--work-reveal)]
    min-[42rem]:[border:0] min-[42rem]:[border-top:3px_dotted_currentColor]
  `,
  workArrow: `
    work-arrow absolute top-[50%] left-[50%] grid w-[1.7rem] h-[1.7rem] place-items-center [border-radius:50%]
    [background:var(--work-gold)] text-[color:#4a071d] [transform:translate(-50%,_-50%)_rotate(var(--work-turn))]
  `,
  workCta: `
    work-cta flex justify-center mt-section-gap [&_a]:gap-[.85rem]
    [&_a]:[padding:.85rem_clamp(1.5rem,_3vw,_3.25rem)]
    [&_a]:[background:linear-gradient(110deg,_#eeb051,_#f7cc77,_#eeb051)]
    [&_a]:text-[length:clamp(1.07rem,_1.4vw,_1.45rem)] [&_a]:tracking-[0] [&_a]:normal-case
    [&_a:hover]:[background:#ffdb8e] motion-reduce:[&_a]:transition-none
  `,
};

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STAGES = [
  {
    title: "Requirement",
    description: "The customer explains the location, service type, audience, footfall, timing and budget.",
    icon: ClipboardList,
    image: coffeeImage,
  },
  {
    title: "Assessment",
    description: "The service team identifies the required machines, manpower, products, supplies and operating responsibilities.",
    icon: Settings,
    image: assessmentImage,
  },
  {
    title: "Proposal",
    description: "A suitable service arrangement, rental or supply plan, canteen scope or event plan is prepared.",
    icon: Handshake,
    image: cateringImage,
  },
  {
    title: "Setup",
    description: "Equipment, supplies, staff and service arrangements are organised according to the agreed scope.",
    icon: Wrench,
    image: setupImage,
  },
  {
    title: "Delivery",
    description: "The agreed beverage, canteen, distribution or catering service is carried out.",
    icon: Coffee,
    image: deliveryImage,
  },
  {
    title: "Ongoing Coordination",
    description: "Replenishment, maintenance, service communication and operational support are managed as applicable to the agreement.",
    icon: RefreshCw,
    image: supportImage,
  },
];

export default function HowWeWorkSection() {
  const section = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", ({ selector }) => {
      const heading = selector(".work-heading")[0];
      gsap.timeline({ scrollTrigger: { trigger: heading, start: "top 88%", once: true } })
        .from(selector(".work-label"), { opacity: 0, duration: 0.38 })
        .from(selector(".work-rule"), { scaleX: 0, duration: 0.45, ease: "power2.out" }, "<")
        .from(selector(".work-heading h2"), { yPercent: 100, opacity: 0, duration: 0.55, ease: "power2.out" }, "-=0.22")
        .from(selector(".work-subtitle"), { opacity: 0, y: 12, duration: 0.42 }, "-=0.25");

      const grid = selector(".work-grid")[0];
      const journey = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: { trigger: grid, start: "top 90%", end: "bottom 78%", scrub: 0.35 },
      });

      selector(".work-step").forEach((step, index) => {
        const card = step.querySelector(".work-card");
        const photo = card.querySelector(".work-photo");
        const connector = step.querySelector(".work-connector");
        const start = index * 1.15;

        journey
          .from(card, { opacity: 0, y: 12, duration: 0.26 }, start)
          .from(card.querySelector(".work-mask"), { clipPath: "inset(0 0 100% 0)", duration: 0.46 }, start)
          .from(card.querySelectorAll(".work-number, .work-icon, h3, p"), {
            opacity: 0, y: 7, duration: 0.28, stagger: 0.08,
          }, start + 0.15)
          .fromTo(card, { "--work-outline": "#f9d780" }, {
            "--work-outline": "#c9954d", duration: 0.62,
          }, start + 0.26);

        if (connector) {
          journey
            .fromTo(connector, { "--work-progress": "0%" }, { "--work-progress": "100%", duration: 0.5 }, start + 0.62)
            .from(connector.querySelector(".work-arrow"), { opacity: 0, duration: 0.2 }, start + 0.86);
        }

        gsap.fromTo(photo, { yPercent: -3 }, {
          yPercent: 3,
          ease: "none",
          scrollTrigger: { trigger: step, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    return () => media.revert();
  }, { scope: section });

  return (
    <section ref={section} id="how-we-work" className={styles.workSection} aria-labelledby="work-title">
      <span className={styles.workOrnamentLeaves} aria-hidden="true" />
      <span className={styles.workOrnamentBeans} aria-hidden="true" />
      <div className={styles.workInner}>
        <div className={styles.workHeading}>
          <div className={styles.workEyebrow}>
            <span className={styles.workRule} aria-hidden="true" />
            <p className="work-label">How We Work</p>
            <span className={styles.workRule} aria-hidden="true" />
          </div>
          <div className={styles.workTitleMask}>
            <h2 id="work-title">From Requirement to Delivery</h2>
          </div>
          <p className={styles.workSubtitle}>A simple, coordinated journey to set up and manage your hospitality service.</p>
        </div>

        <ol className={styles.workGrid}>
          {STAGES.map(({ title, description, icon: Icon, image }, index) => (
            <li key={title} className={styles.workStep}>
              <div className={styles.workCard}>
                <div className={styles.workMedia}>
                  <div className={styles.workMask}>
                    <div className={styles.workPhoto}>
                      <img src={image} alt="" loading="lazy" decoding="async" />
                    </div>
                  </div>
                </div>
                <div className={styles.workContent}>
                  <Icon className={styles.workIcon} aria-hidden="true" strokeWidth={1.45} />
                  <div className={styles.workCopy}>
                    <h3><span className={styles.workNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span> {title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              </div>
              {index < STAGES.length - 1 && (
                <div className={styles.workConnector} aria-hidden="true">
                  <span className={styles.workTrack} />
                  <span className={styles.workArrow}><ArrowRight size={15} /></span>
                </div>
              )}
            </li>
          ))}
        </ol>

        <div className={styles.workCta}>
          <EnquiryButton to="#contact" variant="gold" size="lg" icon={ArrowRight}>
            Partner With Us
          </EnquiryButton>
        </div>
      </div>
    </section>
  );
}

