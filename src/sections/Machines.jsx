import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Bean, Leaf } from "lucide-react";
import EnquiryButton from "../components/EnquiryButton";
import MachineCard from "../components/MachineCard";
import { useEnquiry } from "../context/useEnquiry";
import { machineCategories } from "../data/machines";

const styles = {
  machineSection: `
    machine-section scroll-mt-20 [--machine-gold:#efbe68] [--machine-antique:#9b5e14] [--machine-ivory:#faf7f2]
    relative overflow-hidden py-section-y
    [background:radial-gradient(ellipse_at_52%_33%,_#700d2b_0%,_transparent_67%),_linear-gradient(135deg,_#4a071d,_#300510_72%,_#4a071d)]
    text-[color:var(--machine-ivory)] [&::before]:absolute [&::before]:w-[clamp(13rem,_45vw,_49rem)]
    [&::before]:[aspect-ratio:2] [&::before]:[border-top:clamp(2px,_.45vw,_6px)_solid_#d8a450]
    [&::before]:[border-radius:50%] [&::before]:[box-shadow:0_-1px_#fbe1a4] [&::before]:content-['']
    [&::before]:pointer-events-none [&::before]:top-0 [&::before]:left-0
    [&::before]:[transform:translate(-61%,_5%)_rotate(-24deg)] [&::after]:absolute
    [&::after]:w-[clamp(13rem,_45vw,_49rem)] [&::after]:[aspect-ratio:2]
    [&::after]:[border-top:clamp(2px,_.45vw,_6px)_solid_#d8a450] [&::after]:[border-radius:50%]
    [&::after]:[box-shadow:0_-1px_#fbe1a4] [&::after]:content-[''] [&::after]:pointer-events-none
    [&::after]:right-0 [&::after]:bottom-0 [&::after]:[transform:translate(38%,_77%)_rotate(-20deg)]
  `,
  machineLeaf: `
    machine-leaf absolute w-[clamp(3.5rem,_11vw,_11rem)] h-auto text-[color:#ebb96a48] pointer-events-none
    top-[-.6rem] right-[-1rem] [transform:rotate(-30deg)]
  `,
  machineCornerBean: `
    machine-corner-bean absolute w-[clamp(3.5rem,_11vw,_11rem)] h-auto text-[color:#ebb96a48] pointer-events-none
    bottom-[-.75rem] left-[-.7rem] [transform:rotate(26deg)]
  `,
  machineInner: "machine-inner relative w-[min(100%_-_clamp(2rem,_6.5vw,_7rem),_105rem)] mx-auto",
  machineHeading: `
    machine-heading mb-section-gap text-center [&_h2]:mt-[.13em] [&_h2]:text-[color:#f7e8d5]
    [&_h2]:text-section-title [&_h2]:font-bold [&_h2]:leading-[1]
    [&_h2]:tracking-[-.025em] [&_h2]:text-balance
  `,
  machineHeadingBean: `
    machine-heading-bean w-[clamp(1.2rem,_2vw,_2rem)] h-auto [margin:0_auto_.35rem]
    text-[color:var(--machine-gold)]
  `,
  machineEyebrow: `
    machine-eyebrow flex items-center justify-center [gap:clamp(.6rem,_1.3vw,_1.35rem)] text-[color:#f4ce84]
    text-[length:clamp(.8rem,_1.43vw,_1.47rem)] [font-weight:650] tracking-[.085em] uppercase
  `,
  machineRule: `
    machine-rule w-[clamp(1.35rem,_5.8vw,_6.2rem)] h-[2px] [background:linear-gradient(90deg,_#a86919,_#efbe68)]
    [&:last-child]:[transform:scaleX(-1)]
  `,
  machineIntro: "machine-intro mt-[.55rem] text-[length:clamp(1.02rem,_1.5vw,_1.53rem)] leading-[1.35] text-balance",
  machineGrid: `
    machine-grid grid [grid-template-columns:minmax(0,_1fr)] [gap:clamp(.8rem,_1.3vw,_1.45rem)]
    min-[40rem]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]
    min-[64rem]:[grid-template-columns:repeat(4,_minmax(0,_1fr))]
  `,
  machinePhotoNote: "machine-photo-note mt-[.7rem] text-[color:#f3debf] text-[length:.8rem] text-center",
  machineActions: "machine-actions flex flex-col items-center gap-[.35rem] mt-[clamp(1rem,_1.5vw,_1.6rem)]",
  machineExplore: `
    machine-explore inline-flex items-center justify-center gap-[.85rem] min-h-[3rem]
    [padding:.65rem_clamp(1rem,_3.5vw,_3.75rem)] [border:1px_solid_#f0cb86] [border-radius:99rem]
    [background:linear-gradient(115deg,_#f4cc79,_#ffe197,_#e9ab46)] text-[color:#4a071d]
    [font:700_clamp(1.25rem,_1.65vw,_1.75rem)/1.1_var(--font-display)] [&_svg]:shrink-0
  `,
};

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Machines() {
  const section = useRef(null);
  const { requestEnquiry } = useEnquiry();

  useGSAP(() => {
    const media = gsap.matchMedia(section);
    media.add("(prefers-reduced-motion: no-preference)", ({ selector }) => {
      const heading = selector(".machine-heading")[0];

      gsap.timeline({
        scrollTrigger: { trigger: heading, start: "top 90%", once: true },
        defaults: { ease: "power2.out" },
      })
        .from(selector(".machine-label"), { opacity: 0, duration: 0.34 })
        .from(selector(".machine-rule"), { scaleX: 0, duration: 0.5 }, "<")
        .from(selector(".machine-heading h2, .machine-intro"), { opacity: 0, y: 16, duration: 0.48, stagger: 0.1 }, "-=0.3");

      selector(".machine-card").forEach((card, index) => {
        gsap.timeline({
          delay: index * 0.09,
          scrollTrigger: { trigger: card, start: "top 92%", once: true },
          defaults: { ease: "power2.out" },
        })
          .from(card, { opacity: 0, y: 15, duration: 0.5 })
          .from(card.querySelector(".machine-mask"), { clipPath: "inset(100% 0 0 0)", y: 10, duration: 0.65 }, 0.06)
          .from(card.querySelectorAll(".machine-marker span, .machine-marker svg, h3, .machine-description, .machine-environments"), {
            opacity: 0, y: 8, duration: 0.35, stagger: 0.07,
          }, 0.22);
      });
    });
    return () => media.revert();
  }, { scope: section });

  return (
    <section ref={section} id="machines" className={styles.machineSection} aria-labelledby="machine-title">
      <Leaf className={styles.machineLeaf} aria-hidden="true" strokeWidth={0.7} />
      <Bean className={styles.machineCornerBean} aria-hidden="true" strokeWidth={0.8} />
      <div className={styles.machineInner}>
        <div className={styles.machineHeading}>
          <Bean className={styles.machineHeadingBean} aria-hidden="true" strokeWidth={1.7} />
          <div className={styles.machineEyebrow}>
            <span className={styles.machineRule} aria-hidden="true" />
            <p className="machine-label">Our Machine Collection</p>
            <span className={styles.machineRule} aria-hidden="true" />
          </div>
          <h2 id="machine-title">The Right Equipment for Your Business.</h2>
          <p className={styles.machineIntro}>Commercial beverage equipment for different service environments.</p>
        </div>

        <ol className={styles.machineGrid} aria-label="Machine categories">
          {machineCategories.map((machine, index) => (
            <MachineCard key={machine.id} machine={machine} index={index} />
          ))}
        </ol>


        <div className={styles.machineActions}>
          <button type="button" className={styles.machineExplore} disabled>
            Explore Machine Collection <ArrowRight aria-hidden="true" size={21} />
          </button>
          <EnquiryButton to={null} variant="ghost" icon={ArrowRight}
            onClick={() => requestEnquiry("Coffee Machines")}>
            Enquire About Machines
          </EnquiryButton>
        </div>
      </div>
    </section>
  );
}

