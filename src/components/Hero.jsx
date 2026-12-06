import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ChevronDown, Mouse, Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import EnquiryButton from "./EnquiryButton";
import { heroScenes } from "./heroScenes";
import { scrollToId } from "../utils/scroll";

const styles = {
  heroScene: `
    hero-scene absolute inset-0 opacity-0 overflow-hidden [&[data-status=previous]]:z-1
    [&[data-status=previous]]:opacity-100 [&[data-status=active]]:z-2 [&[data-status=active]]:opacity-100
    [&[data-status=active]]:animate-hero-crossfade [&[data-status=active][data-opening=true]]:animate-none
    [&:is([data-status=active],_[data-status=previous])_.hero-scene-camera]:animate-hero-push
    [&:is([data-status=active],_[data-status=previous])_.hero-scene-camera[data-camera=pan]]:animate-hero-pan
    [&:is([data-running=false],_[data-status=previous])_.hero-scene-camera]:[animation-play-state:paused]
    [@media(max-width:767px)]:[&:is([data-status=active],_[data-status=previous])_.hero-scene-camera]:animate-none!
    motion-reduce:[&[data-status=active]]:animate-none!
    motion-reduce:[&:is([data-status=active],_[data-status=previous])_.hero-scene-camera]:animate-none!
  `,
  heroSceneCamera: `
    hero-scene-camera absolute inset-0 [&_:is(img,_video)]:absolute [&_:is(img,_video)]:inset-0
    [&_:is(img,_video)]:w-full [&_:is(img,_video)]:h-full [&_:is(img,_video)]:object-cover
    [&_:is(img,_video)]:[object-position:var(--scene-position)] [&_video]:opacity-0
    [&_video]:[transition:opacity_500ms_ease] [&_video[data-ready=true]]:opacity-100
  `,
  heroService: `
    hero-service relative isolate grid min-h-[clamp(5.4rem,_14vh,_8.5rem)] [padding:.6rem_13%_.85rem_14%]
    text-left cursor-pointer [transition:transform_220ms_ease]
    [&:is(:hover,_[aria-pressed=true])_.hero-service-shape]:[border-color:var(--hero-gold)]
    [&[aria-pressed=true]_.hero-service-shape::after]:[box-shadow:inset_0_0_0_1px_var(--hero-gold)]
    [&:hover_.hero-service-shape_img]:[transform:skewX(19deg)_scale(1.43)] [&:hover]:[transform:translateY(-2px)]
    [@media(max-width:767px)]:min-h-[5.4rem] [@media(max-width:767px)]:pb-[.65rem]
  `,
  heroServiceShape: `
    hero-service-shape absolute [z-index:-1] [inset:0_2%] overflow-hidden
    [border:1px_solid_rgb(233_188_96_/_56%)] [border-radius:.9rem] [background:var(--hero-deep)]
    [transform:skewX(-19deg)] [&_img]:absolute [&_img]:inset-0 [&_img]:w-full [&_img]:h-full [&_img]:max-w-none
    [&_img]:object-cover [&_img]:[object-position:center_42%] [&_img]:[transform:skewX(19deg)_scale(1.33)]
    [&_img]:[transition:transform_350ms_ease] [&::after]:absolute [&::after]:inset-0 [&::after]:w-full
    [&::after]:h-full
    [&::after]:[background:linear-gradient(0deg,_rgb(53_6_17_/_98%)_3%,_rgb(53_6_17_/_70%)_38%,_rgb(53_6_17_/_8%)_87%)]
    [&::after]:content-['']
  `,
  heroServiceContent: `
    hero-service-content flex items-center self-end [gap:clamp(.42rem,_1.1vw,_1.05rem)]
    text-[length:clamp(.76rem,_1.26vw,_1.13rem)] font-semibold leading-[1.13]
  `,
  heroServiceIcon: "hero-service-icon flex-none [&_svg]:w-[clamp(1.1rem,_2.2vw,_2.3rem)] [&_svg]:h-auto",
  cinematicHero: `
    cinematic-hero [--hero-deep:#350611] [--hero-gold:#e9bc60] relative isolate min-h-[82svh] overflow-hidden
    pt-[5rem] [background:var(--hero-deep)] text-champagne
  `,
  heroBackground: "hero-background absolute [inset:0_0_-3%]",
  heroScrim: `
    hero-scrim absolute inset-0 pointer-events-none
    [background:linear-gradient(90deg,_rgb(53_6_17_/_95%)_0%,_rgb(53_6_17_/_78%)_24%,_rgb(53_6_17_/_25%)_53%,_transparent_79%),_linear-gradient(0deg,_rgb(53_6_17_/_99%)_0%,_rgb(53_6_17_/_69%)_17%,_transparent_49%)]
    [@media(max-width:767px)]:[background:linear-gradient(90deg,_rgb(53_6_17_/_85%),_rgb(53_6_17_/_32%)_85%),_linear-gradient(0deg,_rgb(53_6_17_/_98%),_transparent_65%)]
  `,
  heroLayout: `
    container-luxe hero-layout relative z-1 grid [grid-template-rows:1fr_auto_auto] min-h-[max(0px,calc(82svh_-_5rem))]
    pt-[clamp(1rem,_2.7vh,_2rem)] pb-[.65rem] [@media(max-width:767px)]:pb-[.8rem]
  `,
  heroCopy: `
    hero-copy self-center pb-[clamp(.75rem,_2.3vh,_1.55rem)]
    [@media(min-width:768px)_and_(max-width:1260px)]:pl-[1.8rem]
  `,
  heroEyebrow: `
    hero-eyebrow text-[color:var(--hero-gold)] text-[length:clamp(.65rem,_1.1vw,_.96rem)] font-semibold
    tracking-[.065em] uppercase
  `,
  heroHeading: `
    hero-heading mt-[.7rem] text-page-title font-semibold tracking-[-.035em]
    leading-[.91]
  `,
  heroTitleMask: "hero-title-mask block overflow-hidden pb-[.12em] [&_>_span]:block",
  heroDescription: "hero-description max-w-[40ch] mt-[.48rem] text-[length:clamp(.95rem,_1.48vw,_1.4rem)] leading-[1.38]",
  heroActions: `
    hero-actions flex flex-wrap gap-[.65rem] mt-[clamp(.9rem,_3vh,_1.7rem)] [&_a]:px-[1.6rem]
    [&_a]:text-[length:.9rem] [&_a]:tracking-[0] [&_a]:normal-case [&_a_+_a]:[border-color:var(--hero-gold)]
    [&_a_+_a]:text-champagne [&_a_+_a:hover]:text-[color:var(--hero-deep)]
    [@media(max-width:767px)]:[&_a]:[padding:.65rem_.85rem] [@media(max-width:767px)]:[&_a]:text-[length:.78rem]
  `,
  heroServiceRail: `
    hero-service-rail relative grid [grid-template-columns:repeat(5,_minmax(0,_1fr))] gap-[.3rem]
    [padding:3px_9px_6px] [scrollbar-width:thin] [scrollbar-color:var(--hero-gold)_transparent]
    [@media(max-width:767px)]:[grid-template-columns:repeat(5,_minmax(8.8rem,_37vw))]
    [@media(max-width:767px)]:overflow-x-auto [@media(max-width:767px)]:[overscroll-behavior-inline:contain]
  `,
  heroScroll: `
    hero-scroll flex flex-col items-center gap-[.15rem] w-fit justify-self-center mt-[clamp(.3rem,_1.6vh,_.9rem)]
    [padding:.25rem_.6rem] text-[length:.83rem] [&_svg:last-child]:animate-hero-scroll-drift
    [@media(max-width:767px)]:[&_svg:first-child]:hidden motion-reduce:[&_svg]:animate-none!
  `,
  heroControls: `
    hero-controls [&_button]:absolute [&_button]:z-3 [&_button]:grid [&_button]:w-[2.8rem] [&_button]:h-[2.8rem]
    [&_button]:place-items-center [&_button]:[border:1px_solid_rgb(233_188_96_/_50%)]
    [&_button]:[border-radius:50%] [&_button]:[background:rgb(53_6_17_/_42%)] [&_button]:text-champagne
    [&_button]:cursor-pointer [&_button]:[transition:background-color_200ms,_color_200ms]
    [&_button:hover]:[background:var(--hero-gold)] [&_button:hover]:text-[color:var(--hero-deep)]
    [@media(max-width:767px)]:[&_button]:w-[2.5rem] [@media(max-width:767px)]:[&_button]:h-[2.5rem]
  `,
  heroPrev: `
    hero-prev top-[43%] left-[.85rem] [@media(max-width:767px)]:top-auto [@media(max-width:767px)]:bottom-[.8rem]
    [@media(max-width:767px)]:left-[1.2rem]
  `,
  heroPlay: `
    hero-play right-[clamp(1.15rem,_5vw,_4.5rem)] bottom-[1.02rem] [@media(max-width:767px)]:bottom-[.8rem]
  `,
  heroNext: `
    hero-next top-[43%] right-[.85rem] [@media(max-width:767px)]:top-auto
    [@media(max-width:767px)]:bottom-[.8rem] [@media(max-width:767px)]:left-[4.05rem]
    [@media(max-width:767px)]:right-auto
  `,
  heroCurve: `
    hero-curve absolute right-0 bottom-0 left-0 w-full h-[clamp(3.2rem,_11vh,_7.1rem)] [fill:none]
    [stroke:rgb(233_188_96_/_75%)] [stroke-width:1.5px] pointer-events-none
    [&_path_+_path]:[stroke:rgb(233_188_96_/_25%)]
  `,
  heroTitleGold: "hero-title-gold text-[color:var(--hero-gold)]",
};

gsap.registerPlugin(useGSAP, ScrollTrigger);

function SceneMedia({ scene, active, previous, running, reduced, sequence }) {
  const video = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = video.current;
    if (!media) return;

    if (!active || !running) {
      media.pause();
      return;
    }
    media.play().catch(() => {
      // The photograph remains visible when playback is unavailable.
    });
    return () => media.pause();
  }, [active, running]);

  const status = active ? "active" : previous ? "previous" : "idle";

  return (
    <div
      className={styles.heroScene}
      data-status={status}
      data-running={running}
      data-opening={active && sequence === 0}
      style={{ "--scene-position": scene.position, "--scene-duration": `${scene.duration}s` }}
    >
      <div key={sequence} className={styles.heroSceneCamera} data-camera={scene.camera}>
        <img src={scene.poster ?? scene.image} alt="" fetchPriority={scene === heroScenes[0] ? "high" : "low"} />
        {scene.video && !reduced && (active || previous) && (
          <video
            ref={video}
            src={scene.video}
            poster={scene.poster ?? scene.image}
            data-ready={ready}
            onPlaying={() => setReady(true)}
            onEmptied={() => setReady(false)}
            onError={() => setReady(false)}
            preload="none"
            muted
            playsInline
            loop
          />
        )}
      </div>
    </div>
  );
}

function HeroServicePanel({ scene, active, onSelect }) {
  const Icon = scene.icon;

  return (
    <button
      type="button"
      className={styles.heroService}
      aria-pressed={active}
      onClick={onSelect}
    >
      <span className={styles.heroServiceShape} aria-hidden="true">
        <img src={scene.image} alt="" decoding="async" />
      </span>
      <span className={styles.heroServiceContent}>
        <span className={styles.heroServiceIcon}>
          <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span>{scene.name}</span>
      </span>
    </button>
  );
}

export default function Hero() {
  const section = useRef(null);
  const serviceRail = useRef(null);
  const sceneClock = useRef(null);
  const reduced = Boolean(useReducedMotion());
  const [selection, setSelection] = useState({ index: 0, previous: -1, sequence: 0 });
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [allowReducedPlayback, setAllowReducedPlayback] = useState(false);
  const { index, previous, sequence } = selection;
  const running = inView && pageVisible && !paused && (!reduced || allowReducedPlayback);
  const scene = heroScenes[index];

  function selectScene(next) {
    setPaused(false);
    setSelection((current) => {
      const nextIndex = typeof next === "function" ? next(current.index) : next;
      if (nextIndex === current.index) return current;
      return { index: nextIndex, previous: current.index, sequence: current.sequence + 1 };
    });
  }

  function step(amount) {
    selectScene((current) => (current + amount + heroScenes.length) % heroScenes.length);
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(section.current);
    function syncVisibility() {
      setPageVisible(!document.hidden);
    }
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    const timer = gsap.delayedCall(scene.duration, () => {
      setSelection((current) => ({
        index: (current.index + 1) % heroScenes.length,
        previous: current.index,
        sequence: current.sequence + 1,
      }));
    }).pause();
    sceneClock.current = timer;
    return () => timer.kill();
  }, [scene, sequence]);

  useEffect(() => {
    sceneClock.current?.paused(!running);
  }, [running, scene, sequence]);

  useEffect(() => {
    const rail = serviceRail.current;
    const panel = rail?.children[index];
    if (!panel || rail.scrollWidth <= rail.clientWidth) return;
    if (panel.offsetLeft < rail.scrollLeft || panel.offsetLeft + panel.offsetWidth > rail.scrollLeft + rail.clientWidth) {
      rail.scrollTo({ left: panel.offsetLeft - (rail.clientWidth - panel.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
    }
  }, [index, reduced]);

  useGSAP(() => {
    if (reduced) return;

    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from("[data-hero-intro]", { opacity: 0, y: 12, duration: 0.55 })
      .from("[data-hero-title]", { yPercent: 115, duration: 0.9, stagger: 0.12 }, "-=0.3")
      .from("[data-hero-reveal]", { opacity: 0, y: 14, duration: 0.6, stagger: 0.1 }, "-=0.4");

    const scroll = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: section.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    scroll
      .to(".hero-background", { yPercent: 13, duration: 1 }, 0)
      .to(".hero-copy", { opacity: 0.28, y: -28, duration: 0.66 }, 0.34);
  }, { scope: section, dependencies: [reduced], revertOnUpdate: true });

  const playbackPaused = paused || (reduced && !allowReducedPlayback);

  function togglePlayback() {
    if (playbackPaused && reduced) setAllowReducedPlayback(true);
    setPaused(!playbackPaused);
  }

  return (
    <section ref={section} id="home" className={styles.cinematicHero} aria-label="SSN Café Enterprises hospitality services">
      <div className={styles.heroBackground} aria-hidden="true">
        {heroScenes.map((item, position) => (
          <SceneMedia
            key={item.id}
            scene={item}
            active={position === index}
            previous={position === previous}
            sequence={position === index || position === previous ? sequence - Number(position === previous) : -1}
            running={running}
            reduced={reduced}
          />
        ))}
      </div>
      <div className={styles.heroScrim} aria-hidden="true" />

      <div className={styles.heroLayout}>
        <div className={styles.heroCopy}>
          <p data-hero-intro className={styles.heroEyebrow}>
            Trusted Hospitality Partner · Chennai, Tamil Nadu
          </p>
          <h1 className={styles.heroHeading}>
            {["Powering Every Cup,", "Every Space,", "Every Occasion."].map((line, position) => (
              <span className={styles.heroTitleMask} key={line}>
                <span data-hero-title className={position === 2 ? styles.heroTitleGold : undefined}>{line}</span>
              </span>
            ))}
          </h1>
          <p data-hero-reveal className={styles.heroDescription}>
            Your single service partner for food, beverage and hospitality management.
          </p>
          <div data-hero-reveal className={styles.heroActions}>
            <EnquiryButton to="#products">Explore Our Services</EnquiryButton>
            <EnquiryButton to="#contact" variant="outline" showIcon={false}>Partner With Us</EnquiryButton>
          </div>
        </div>

        <div className="hero-services" role="region" aria-label="Service previews">
          <div ref={serviceRail} className={styles.heroServiceRail} role="group" aria-label="Choose a service">
            {heroScenes.map((item, position) => (
              <HeroServicePanel key={item.id} scene={item} active={position === index} onSelect={() => selectScene(position)} />
            ))}
          </div>
        </div>

        <a
          href="#about"
          className={styles.heroScroll}
          onClick={(event) => {
            event.preventDefault();
            scrollToId("about");
          }}
        >
          <Mouse size={29} strokeWidth={1.45} aria-hidden="true" />
          Scroll to Explore
          <ChevronDown size={19} aria-hidden="true" />
        </a>
      </div>
      <div className={styles.heroControls} role="group" aria-label="Scene playback">
        <button type="button" className={styles.heroPrev} aria-label="Previous service" onClick={() => step(-1)}>
          <ChevronLeft size={21} aria-hidden="true" />
        </button>
        <button type="button" className={styles.heroPlay} aria-label={playbackPaused ? "Play scenes" : "Pause scenes"} onClick={togglePlayback}>
          {playbackPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
        <button type="button" className={styles.heroNext} aria-label="Next service" onClick={() => step(1)}>
          <ChevronRight size={21} aria-hidden="true" />
        </button>
      </div>
      <svg className={styles.heroCurve} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 10C235-22 266 95 500 97S1115 75 1260 34Q1356 4 1440 6" vectorEffect="non-scaling-stroke" />
        <path d="M0 11C255-34 268 86 533 98S1094 73 1251 49Q1373 21 1440 36" vectorEffect="non-scaling-stroke" />
      </svg>
    </section>
  );
}


