import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Coffee, Coins, HandHeart, Handshake } from "lucide-react";
import Reveal from "../components/Reveal";
import aboutBrassImage from "../assets/images/about-brass-cups.jpg";

const styles = {
  about: `
    about scroll-mt-20 relative overflow-hidden
    [background:radial-gradient(ellipse_at_6%_3%,_#e9d3b4_0%,_transparent_26%),_radial-gradient(ellipse_at_97%_100%,_#f0dfc3_0%,_transparent_24%),_linear-gradient(120deg,_var(--color-champagne),_var(--color-ivory)_55%,_#fbf4e9)]
  `,
  aboutWave: `
    about-wave absolute [inset:0_0_auto] w-full h-[clamp(1.8rem,_5vw,_4.6rem)] text-maroon pointer-events-none
  `,
  aboutLayout: `
    about-layout [--about-gutter:clamp(1.25rem,_4.4vw,_5rem)] relative grid
    [grid-template-columns:minmax(0,_1fr)] gap-y-section-gap w-[min(100%,_112rem)] mx-auto
    px-[var(--about-gutter)] pt-section-wave pb-section-y
    min-[60rem]:[grid-template-columns:minmax(0,_49fr)_minmax(0,_51fr)]
    min-[60rem]:gap-x-[clamp(1rem,_3vw,_3.2rem)] min-[60rem]:items-center
  `,
  aboutCopy: `
    about-copy relative z-1 [&_h2]:mt-[clamp(.85rem,_1.7vw,_1.8rem)]
    [&_h2]:text-section-title [&_h2]:font-bold [&_h2]:leading-[.91]
    [&_h2]:tracking-[-.035em] [&_h2_span]:block [&_h2_span]:text-[color:#996015]
  `,
  aboutEyebrow: `
    about-eyebrow flex items-center [gap:clamp(.65rem,_1.1vw,_1.1rem)]
    text-[length:clamp(.75rem,_1.18vw,_1.13rem)] font-semibold tracking-[.09em] uppercase
    [&::before]:content-[''] [&::before]:[flex:0_0_clamp(1.75rem,_5vw,_5.25rem)] [&::before]:h-[2px]
    [&::before]:[background:linear-gradient(90deg,_#925715,_#c69038)]
  `,
  aboutIntro: `
    about-intro max-w-[63ch] text-[color:#272326] text-[length:clamp(1rem,_1.36vw,_1.34rem)] leading-[1.47]
    mt-[clamp(.85rem,_1.4vw,_1.35rem)] [&_p_+_p]:mt-[.7em]
  `,
  aboutStory: `
    about-story [&_p]:max-w-[63ch] [&_p]:text-[color:#272326] [&_p]:text-[length:clamp(1rem,_1.36vw,_1.34rem)]
    [&_p]:leading-[1.47] [&_p]:mt-[.9rem] mt-[clamp(.85rem,_1.4vw,_1.35rem)] [&_summary]:inline-flex
    [&_summary]:items-center [&_summary]:gap-[1.25rem] [&_summary]:[padding:.77rem_1.65rem]
    [&_summary]:[border:1px_solid_var(--color-maroon)] [&_summary]:[border-radius:99rem]
    [&_summary]:[background:linear-gradient(110deg,_#490817,_#700d2b_55%,_#490817)] [&_summary]:text-ivory
    [&_summary]:cursor-pointer [&_summary]:text-[length:clamp(1rem,_1.32vw,_1.27rem)] [&_summary]:font-medium
    [&_summary]:list-none [&_summary::-webkit-details-marker]:hidden [&_summary:hover]:[border-color:#cc9a43]
    [&_summary_svg]:[transition:transform_.25s_ease] [&[open]_summary_svg]:[transform:rotate(90deg)]
    motion-reduce:[&_summary_svg]:transition-none
  `,
  aboutVisual: `
    about-visual relative min-w-0 min-h-[12rem] [aspect-ratio:1.65] max-h-[25rem] mx-[-.5rem]
    min-[60rem]:[aspect-ratio:auto] min-[60rem]:self-stretch min-[60rem]:min-h-[clamp(20rem,_26vw,_28rem)]
    min-[60rem]:max-h-[none]
    min-[60rem]:[margin:clamp(-4rem,_-4vw,_-2rem)_calc(-1_*_var(--about-gutter))_0_-2.2rem]
  `,
  aboutPhotoFrame: `
    about-photo-frame absolute inset-0 overflow-hidden [clip-path:url(#about-photo-curve)]
    [background:linear-gradient(135deg,_#c49750,_#f5db9b_42%,_#ad6e22)]
  `,
  aboutPhotoInset: "about-photo-inset absolute [inset:5px_0_9px_7px] overflow-hidden [clip-path:url(#about-photo-curve)]",
  aboutPhotoReveal: `
    about-photo-reveal absolute inset-0 overflow-hidden [&_img]:absolute [&_img]:top-[-6%] [&_img]:w-full
    [&_img]:h-[112%] [&_img]:object-cover [&_img]:[object-position:center_56%]
  `,
  aboutExperiencePosition: `
    about-experience-position absolute right-[3%] bottom-0 max-w-[93%]
    min-[60rem]:right-[clamp(2rem,_8vw,_8.5rem)] min-[60rem]:bottom-[.65rem]
  `,
  aboutExperience: `
    about-experience grid [grid-template-columns:auto_auto_minmax(0,_1fr)] items-center
    [gap:clamp(.45rem,_1.2vw,_1.3rem)] [padding:clamp(.6rem,_1.35vw,_1.35rem)_clamp(.65rem,_2vw,_2rem)]
    [border:2px_solid_transparent] [border-radius:.95rem]
    [background:linear-gradient(118deg,_#6c1329,_#4b0717_68%)_padding-box,_linear-gradient(115deg,_#d7a54d,_#ffe2a2,_#aa6a23,_#f5c873)_border-box]
    [box-shadow:0_14px_30px_-12px_#92571570] text-[color:#f7d083] [&_svg]:w-[clamp(1.25rem,_3.2vw,_3.25rem)]
    [&_svg]:h-auto [&_strong]:[font:700_clamp(2.55rem,_5.5vw,_5.5rem)/.82_var(--font-display)]
    [&_span]:max-w-[19ch] [&_span]:pl-[clamp(.55rem,_1.4vw,_1.35rem)] [&_span]:[border-left:1px_solid_#e3b46180]
    [&_span]:text-ivory [&_span]:text-[length:clamp(.82rem,_1.25vw,_1.22rem)] [&_span]:leading-[1.2]
  `,
  aboutValues: `
    about-values grid pt-[1.2rem] [border-top:1px_solid_#b585443b] [&_li_+_li]:[border-top:1px_solid_#b585443b]
    min-[40rem]:[grid-template-columns:repeat(3,_minmax(0,_1fr))] min-[40rem]:pt-[1.65rem]
    min-[40rem]:[&_li_+_li]:[border-top:0] min-[40rem]:[&_li_+_li]:[border-left:1px_solid_#b5854480]
    min-[60rem]:[grid-column:1_/_-1] min-[60rem]:mt-[.75rem]
  `,
  aboutValue: `
    about-value grid [grid-template-columns:auto_minmax(0,_1fr)] items-start [gap:clamp(.8rem,_1.7vw,_1.75rem)]
    [padding:.95rem_.35rem] [&_svg]:w-[clamp(2.3rem,_4.9vw,_4.9rem)] [&_svg]:h-auto [&_svg]:text-[color:#a96b1b]
    [&_h3]:font-sans [&_h3]:text-card-title [&_h3]:font-[650] [&_h3]:leading-[1.12] [&_p]:mt-[.35rem]
    [&_p]:text-[color:#272326] [&_p]:text-[length:clamp(.92rem,_1.25vw,_1.25rem)] [&_p]:leading-[1.3]
    min-[40rem]:[padding:.15rem_clamp(.65rem,_2vw,_2rem)]
  `,
};

const VALUES = [
  {
    icon: HandHeart,
    title: "Genuine Service",
    description: "Understand the customer’s requirements and deliver with care.",
  },
  {
    icon: Coins,
    title: "Affordable Cost",
    description: "Build practical solutions around the customer’s needs and budget.",
  },
  {
    icon: Handshake,
    title: "Long-Term Commitment",
    description: "Build dependable relationships through consistent service.",
  },
];

export default function About() {
  const imageRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <svg className={styles.aboutWave} viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="about-wave-gold">
            <stop stopColor="#a96d19" />
            <stop offset=".22" stopColor="#f9d58a" />
            <stop offset=".45" stopColor="#b77d2b" />
            <stop offset=".65" stopColor="#f8e8c7" />
            <stop offset="1" stopColor="#fff5e6" />
          </linearGradient>
          <clipPath id="about-photo-curve" clipPathUnits="objectBoundingBox">
            <path d="M0,1 C.06,.82 .06,.55 .15,.35 C.25,.10 .46,.015 .70,.01 C.81,.005 .93,.025 1,.085 L1,.82 C.83,.91 .65,.93 .44,.91 C.27,.89 .13,.92 0,1 Z" />
          </clipPath>
        </defs>
        <path d="M0 0H1440V38C1270 -20 1025 19 778 73C599 112 575 90 437 58C246 12 118 41 0 106Z" fill="currentColor" />
        <path d="M0 105C118 41 246 12 437 58C575 90 599 112 778 73C1025 19 1270 -20 1440 38" fill="none" stroke="url(#about-wave-gold)" strokeWidth="3" />
      </svg>

      <div className={styles.aboutLayout}>
        <div className={styles.aboutCopy}>
          <Reveal y={14}>
            <p className={styles.aboutEyebrow}>About SSN Café Enterprises</p>
            <h2 id="about-title">
              Hospitality, <span>Managed Better.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} y={18} className={styles.aboutIntro}>
            <p>
              SSN Café Enterprises is a food, beverage and hospitality management
              business. We bring together people, products, equipment and
              day-to-day operations under one service partner.
            </p>
            <p>
              From corporate coffee counters and beverage machine rental
              to product distribution, institutional canteens and event catering,
              we simplify the way organisations manage their hospitality needs.
            </p>
          </Reveal>

          <Reveal delay={0.18} y={14}>
            <details className={styles.aboutStory}>
              <summary>
                Discover Our Story <ArrowRight aria-hidden="true" size={20} />
              </summary>
              <p>
                Organisations should be able to focus on their core work without
                coordinating every part of their food and beverage operations.
                Dhanasekar K founded SSN Café Enterprises to bring these
                services together, guided by genuine service, affordable cost
                and long-term commitment.
              </p>
            </details>
          </Reveal>
        </div>

        <div ref={imageRef} className={styles.aboutVisual}>
          <div className={styles.aboutPhotoFrame}>
            <div className={styles.aboutPhotoInset}>
              <motion.div
                className={styles.aboutPhotoReveal}
                initial={reduceMotion ? false : { clipPath: "inset(0 0 0 100%)" }}
                whileInView={{ clipPath: "inset(0 0 0 0%)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.img
                  src={aboutBrassImage}
                  alt="South Indian filter coffee served in traditional brass cups"
                  width={1200}
                  height={1800}
                  loading="lazy"
                  decoding="async"
                  style={{ y: reduceMotion ? 0 : imageY }}
                />
              </motion.div>
            </div>
          </div>

          <Reveal className={styles.aboutExperiencePosition} delay={0.22} y={16}>
            <p className={styles.aboutExperience}>
              <Coffee aria-hidden="true" strokeWidth={1.4} />
              <strong>25+</strong>
              <span>Years of founder’s experience in food, beverage and catering</span>
            </p>
          </Reveal>
        </div>

        <ul className={styles.aboutValues} aria-label="Core values">
          {VALUES.map(({ icon: Icon, title, description }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.12} y={16} className={styles.aboutValue}>
                <Icon aria-hidden="true" strokeWidth={1.45} />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

