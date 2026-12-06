import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Bean, Leaf } from "lucide-react";
import { beverageCategories } from "../data/beverages";

const styles = {
  beverageList: `
    beverage-list grid [gap:.35rem_.9rem] text-[color:#242424] leading-[1.24] [&::before]:[grid-column:1_/_-1]
    [&::before]:w-[min(100%,_10rem)] [&::before]:h-[1px] [&::before]:[margin-block:.1rem_.25rem]
    [&::before]:[background:linear-gradient(90deg,_#a66a1c,_#efd7ac)] [&::before]:content-[''] [&_li]:flex
    [&_li]:items-baseline [&_li]:gap-[.5em] [&_li]:min-w-0 [&_li_svg]:[flex:0_0_.82em] [&_li_svg]:self-start
    [&_li_svg]:w-[.82em] [&_li_svg]:h-[.82em] [&_li_svg]:mt-[.2em] [&_li_svg]:text-[color:var(--beverage-gold)]
  `,
  beverageSection: `
    beverage-section scroll-mt-20 [--beverage-gold:#a66a1c] [--beverage-border:#c998507d] relative
    overflow-hidden pt-section-y pb-section-wave
    [background:radial-gradient(ellipse_at_52%_28%,_#fffaf3,_transparent_69%),_linear-gradient(135deg,_#faeee0,_#faf7f2_48%,_#f5e6d6)]
    motion-reduce:[&_*]:transition-none motion-reduce:[&_*::after]:transition-none [&::before]:absolute
    [&::before]:top-0 [&::before]:left-0 [&::before]:w-[clamp(11rem,_21vw,_24rem)]
    [&::before]:[aspect-ratio:1.65] [&::before]:[border-bottom:2px_solid_#cc9b55] [&::before]:[border-radius:50%]
    [&::before]:content-[''] [&::before]:opacity-[.65]
    [&::before]:[transform:translate(-34%,_-70%)_rotate(-29deg)] [&::before]:pointer-events-none
  `,
  beverageLeaf: `
    beverage-leaf absolute w-[clamp(2.5rem,_10vw,_10rem)] h-auto pointer-events-none top-[1rem] left-[-1.25rem]
    text-[color:#6d732e40] [transform:rotate(-28deg)]
  `,
  beverageCornerBean: `
    beverage-corner-bean absolute w-[clamp(2.5rem,_10vw,_10rem)] h-auto pointer-events-none right-[.25rem]
    bottom-[.75rem] text-[color:#93612240] [transform:rotate(35deg)]
  `,
  beverageInner: "beverage-inner relative w-[min(100%_-_clamp(2rem,_5vw,_5.5rem),_108rem)] mx-auto",
  beverageHeading: `
    beverage-heading text-center [&_h2]:mt-[.2em] [&_h2]:text-section-title
    [&_h2]:font-bold [&_h2]:leading-[1] [&_h2]:tracking-[-.025em] [&_h2]:text-balance
  `,
  beverageEyebrow: "beverage-eyebrow flex items-center justify-center [gap:clamp(.35rem,_1vw,_.9rem)]",
  beverageRule: `
    beverage-rule w-[clamp(.75rem,_5vw,_5.8rem)] h-[1px] [background:linear-gradient(90deg,_#a66a1c,_#edcb8c)]
  `,
  beverageLabel: `
    beverage-label flex items-center justify-center [gap:clamp(.35rem,_1vw,_.9rem)]
    text-[length:clamp(.78rem,_1.25vw,_1.22rem)] [font-weight:650] tracking-[.075em] uppercase [&_svg]:w-[1.15em]
    [&_svg]:h-auto [&_svg]:text-[color:var(--beverage-gold)]
  `,
  beverageIntro: `
    beverage-intro max-w-[83ch] [margin:.65rem_auto_0] text-[color:#242424]
    text-[length:clamp(1rem,_1.32vw,_1.33rem)] leading-[1.4] text-pretty
  `,
  beverageTabs: `
    beverage-tabs flex [gap:clamp(.5rem,_.8vw,_.9rem)]
    [margin-block:clamp(1.05rem,_1.8vw,_1.85rem)_clamp(.6rem,_1vw,_1.1rem)] overflow-x-auto
    [padding:.25rem_.25rem_.8rem] min-[43rem]:justify-center
  `,
  beverageTab: `
    beverage-tab relative flex flex-none items-center gap-[.65rem] min-h-[2.75rem]
    [padding:.45rem_clamp(.85rem,_2.35vw,_2.75rem)] [border:1px_solid_#c58b42] [border-radius:99rem]
    [background:#fffaf1] cursor-pointer [font:700_clamp(1.19rem,_1.6vw,_1.62rem)/1.1_var(--font-display)]
    [transition:background-color_.25s_ease,_color_.25s_ease,_border-color_.25s_ease] [&_svg]:w-[1.2em]
    [&_svg]:h-auto [&_svg]:text-[color:var(--beverage-gold)] [&[aria-selected=true]]:[border-color:#ca9140]
    [&[aria-selected=true]]:[background:#4a071d] [&[aria-selected=true]]:text-[color:#faf7f2]
    [&[aria-selected=true]]:[box-shadow:0_.2rem_.35rem_#78431224]
    [&[aria-selected=true]_svg]:text-[color:#efc270] [&[aria-selected=true]::after]:absolute
    [&[aria-selected=true]::after]:top-[calc(100%_-_4px)] [&[aria-selected=true]::after]:left-[calc(50%_-_5px)]
    [&[aria-selected=true]::after]:w-[10px] [&[aria-selected=true]::after]:h-[10px]
    [&[aria-selected=true]::after]:[border-right:1px_solid_#ca9140]
    [&[aria-selected=true]::after]:[border-bottom:1px_solid_#ca9140]
    [&[aria-selected=true]::after]:[background:#4a071d] [&[aria-selected=true]::after]:content-['']
    [&[aria-selected=true]::after]:[transform:rotate(45deg)]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:not([aria-selected=true]):hover]:[background:#f8ead6]
  `,
  beverageFeature: `
    beverage-feature overflow-hidden [border:1px_solid_var(--beverage-border)]
    [border-radius:clamp(1rem,_1.7vw,_1.85rem)] [background:linear-gradient(140deg,_#fffaf1,_#f8ede0)]
    [box-shadow:0_.52rem_1.1rem_-.63rem_#9b591b60] grid [grid-template-columns:minmax(0,_1fr)]
    min-[43rem]:[grid-template-columns:minmax(0,_59fr)_minmax(0,_41fr)]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover_img]:[transform:scale(1.035)]
  `,
  beveragePhotoFrame: `
    beverage-photo-frame relative min-h-[clamp(9.5rem,_42vw,_18rem)] overflow-hidden
    [background:linear-gradient(135deg,_#d7a648,_#f4d28a_62%,_#a5681e)]
    min-[43rem]:[clip-path:ellipse(100%_150%_at_0%_0%)] min-[43rem]:min-h-[clamp(12.5rem,_17vw,_19rem)]
  `,
  beveragePhotoInset: `
    beverage-photo-inset absolute inset-0 bottom-[3px] overflow-hidden [background:#58371e]
    min-[43rem]:[clip-path:ellipse(100%_150%_at_0%_0%)] min-[43rem]:right-[5px] min-[43rem]:bottom-0
  `,
  beveragePhotoReveal: "beverage-photo-reveal absolute inset-0",
  beverageFeatureImage: `
    beverage-feature-image absolute inset-0 grid [grid-template-columns:minmax(0,_1fr)] opacity-0
    [transition:opacity_.48s_ease] [&[data-pair=true]]:[grid-template-columns:1.15fr_1fr]
    [&[data-active=true]]:z-1 [&[data-active=true]]:opacity-100 [&_img]:w-full [&_img]:h-full [&_img]:min-h-0
    [&_img]:object-cover [&_img]:[transition:transform_.55s_ease]
  `,
  beverageFeatureCopy: "beverage-feature-copy grid items-center [padding:clamp(.85rem,_1.65vw,_1.8rem)]",
  beverageFeatureCategory: `
    beverage-feature-category [grid-area:1_/_1] min-w-0 [&[aria-hidden=true]]:invisible [&_h3]:flex
    [&_h3]:items-center [&_h3]:gap-[.5em] [&_h3]:font-bold [&_h3]:leading-[1.04]
    [&_h3]:text-feature-title [&_h3_svg]:flex-none [&_h3_svg]:w-[1.15em]
    [&_h3_svg]:h-auto [&_h3_svg]:text-[color:var(--beverage-gold)] [&_.beverage-list]:mt-[.55rem]
    [&_.beverage-list]:text-[length:clamp(.96rem,_1.22vw,_1.28rem)]
    min-[30rem]:[&_.beverage-list]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]
    min-[43rem]:[&_.beverage-list]:[grid-template-columns:minmax(0,_1fr)]
    min-[65rem]:[&_.beverage-list]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]
    motion-safe:[&[aria-hidden=false]_h3]:animate-beverage-title
    motion-safe:[&[aria-hidden=false]_li]:animate-beverage-item
    motion-safe:[&[aria-hidden=false]_li]:[animation-delay:calc(var(--beverage-item)_*_32ms)]
  `,
  beverageSupport: `
    beverage-support grid [grid-template-columns:minmax(0,_1fr)] [gap:clamp(.8rem,_1.4vw,_1.45rem)]
    mt-[clamp(.8rem,_1.4vw,_1.45rem)] min-[43rem]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]
    min-[65rem]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]
  `,
  beverageCard: `
    beverage-card overflow-hidden [border:1px_solid_var(--beverage-border)]
    [border-radius:clamp(1rem,_1.7vw,_1.85rem)] [background:linear-gradient(140deg,_#fffaf1,_#f8ede0)]
    [box-shadow:0_.52rem_1.1rem_-.63rem_#9b591b60] relative grid
    [grid-template-columns:minmax(0,_40fr)_minmax(0,_60fr)]
    [transition:transform_.25s_ease,_border-color_.25s_ease] [&_h3]:flex [&_h3]:items-center [&_h3]:gap-[.5em]
    [&_h3]:font-bold [&_h3]:leading-[1.04] [&_h3]:mb-[.35rem]
    [&_h3]:text-card-title [&_h3_svg]:flex-none [&_h3_svg]:w-[1.15em]
    [&_h3_svg]:h-auto [&_h3_svg]:text-[color:var(--beverage-gold)]
    [&_.beverage-list]:text-[length:clamp(.87rem,_1.03vw,_1.08rem)] [&:focus-within]:[outline:2px_solid_#925712]
    [&:focus-within]:outline-offset-[3px]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[border-color:#ba7825]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[transform:translateY(-3px)]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover_img]:[transform:scale(1.035)]
  `,
  beverageCardImage: `
    beverage-card-image [&_img]:w-full [&_img]:h-full [&_img]:min-h-0 [&_img]:object-cover
    [&_img]:[transition:transform_.55s_ease] [&_img]:absolute [&_img]:inset-0 relative overflow-hidden
    [border-right:1px_solid_var(--beverage-border)] [background:#e0c4a1] [&_img_+_img]:hidden
    motion-safe:animate-beverage-card
  `,
  beverageCardCopy: "beverage-card-copy [padding:clamp(.8rem,_1.15vw,_1.25rem)] motion-safe:animate-beverage-card",
  beverageCardAction: "beverage-card-action absolute inset-0 w-full cursor-pointer",
  beverageCta: `
    beverage-cta flex justify-center mt-section-gap [&_button]:inline-flex
    [&_button]:items-center [&_button]:gap-[.95rem] [&_button]:min-h-[3rem]
    [&_button]:[padding:.65rem_clamp(1rem,_3vw,_3rem)] [&_button]:[border:1.5px_solid_#c79240]
    [&_button]:[border-radius:99rem] [&_button]:[background:#4a071d] [&_button]:text-[color:#faf7f2]
    [&_button]:text-[length:clamp(1rem,_1.37vw,_1.38rem)] [&_button]:font-medium [&_button]:text-center
    [&_svg]:shrink-0 [&_svg]:text-[color:#edba5e]
  `,
  beverageWave: `
    beverage-wave absolute [inset:auto_0_0] w-full h-[clamp(2rem,_5.6vw,_5.4rem)] pointer-events-none
    [&_path:first-child]:[fill:#4a071d] [&_path:last-child]:[fill:none] [&_path:last-child]:[stroke:#d6a257]
    [&_path:last-child]:[stroke-width:5px]
  `,
};

gsap.registerPlugin(useGSAP, ScrollTrigger);

function ProductList({ items }) {
  return (
    <ul className={styles.beverageList}>
      {items.map((item, index) => (
        <li key={item} style={{ "--beverage-item": index }}>
          <Bean aria-hidden="true" strokeWidth={2.25} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function BeveragePhoto({ category }) {
  return (
    <>
      <img src={category.image} alt="" loading="lazy" decoding="async" />
      {category.accentImage && (
        <img src={category.accentImage} alt="" loading="lazy" decoding="async" />
      )}
    </>
  );
}

export default function Products() {
  const [selected, setSelected] = useState(0);
  const section = useRef(null);
  const tabs = useRef([]);
  const activeCategory = beverageCategories[selected];

  useGSAP(() => {
    const media = gsap.matchMedia(section);
    media.add("(prefers-reduced-motion: no-preference)", ({ selector }) => {
      gsap.timeline({
        scrollTrigger: { trigger: selector(".beverage-heading")[0], start: "top 89%", once: true },
        defaults: { ease: "power2.out" },
      })
        .from(selector(".beverage-label"), { opacity: 0, duration: 0.32 })
        .from(selector(".beverage-rule"), { scaleX: 0, duration: 0.46 }, "<")
        .from(selector(".beverage-heading h2, .beverage-intro"), { opacity: 0, y: 15, duration: 0.45, stagger: 0.08 }, "-=0.25")
        .from(selector(".beverage-tab"), { opacity: 0, y: 9, duration: 0.32, stagger: 0.065 }, "-=0.20");

      gsap.from(selector(".beverage-photo-reveal"), {
        clipPath: "inset(0 100% 0 0)",
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: { trigger: selector(".beverage-feature")[0], start: "top 90%", once: true },
      });

      gsap.from(selector(".beverage-card"), {
        opacity: 0,
        y: 18,
        duration: 0.48,
        stagger: 0.09,
        ease: "power2.out",
        scrollTrigger: { trigger: selector(".beverage-support")[0], start: "top 91%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: section });

  function activateTab(index, focus = false) {
    setSelected(index);
    if (focus) tabs.current[index]?.focus();
  }

  function handleTabKey(event, index) {
    const count = beverageCategories.length;
    const nextTab = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];

    if (nextTab === undefined) return;
    event.preventDefault();
    activateTab(nextTab, true);
  }

  return (
    <section ref={section} id="products" className={styles.beverageSection} aria-labelledby="beverage-heading">
      <Leaf className={styles.beverageLeaf} aria-hidden="true" strokeWidth={0.75} />
      <Bean className={styles.beverageCornerBean} aria-hidden="true" strokeWidth={0.8} />
      <div className={styles.beverageInner}>
        <div className={styles.beverageHeading}>
          <div className={styles.beverageEyebrow}>
            <span className={styles.beverageRule} aria-hidden="true" />
            <p className={styles.beverageLabel}>Our Beverage <Bean aria-hidden="true" /> Collection</p>
            <span className={styles.beverageRule} aria-hidden="true" />
          </div>
          <h2 id="beverage-heading">We Don't Believe in One-Size-Fits-All.</h2>
          <p className={styles.beverageIntro}>
            Every business has a different space, audience and set of expectations.
            SSN Café Enterprises can tailor the beverage selection to the service
            environment and customer requirement, with options across coffee,
            tea, other beverages and soups.
          </p>
        </div>

        <div className={styles.beverageTabs} role="tablist" aria-label="Beverage categories">
          {beverageCategories.map(({ id, title, icon: Icon }, index) => (
            <button
              key={id}
              ref={(tab) => { tabs.current[index] = tab; }}
              id={`beverage-tab-${id}`}
              type="button"
              role="tab"
              className={styles.beverageTab}
              aria-selected={selected === index}
              aria-controls="beverage-feature"
              tabIndex={selected === index ? 0 : -1}
              onClick={() => activateTab(index)}
              onKeyDown={(event) => handleTabKey(event, index)}
            >
              <Icon aria-hidden="true" strokeWidth={1.55} />
              {title}
            </button>
          ))}
        </div>

        <div id="beverage-feature" className={styles.beverageFeature} role="tabpanel"
          aria-labelledby={`beverage-tab-${activeCategory.id}`} tabIndex={0}>
          <div className={styles.beveragePhotoFrame} aria-hidden="true">
            <div className={styles.beveragePhotoInset}>
              <div className={styles.beveragePhotoReveal}>
                {beverageCategories.map((category, index) => (
                  <div key={category.id} className={styles.beverageFeatureImage}
                    data-active={selected === index} data-pair={Boolean(category.accentImage)}>
                    <BeveragePhoto category={category} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.beverageFeatureCopy}>
            {beverageCategories.map(({ id, title, icon: Icon, items }, index) => (
              <div key={id} className={styles.beverageFeatureCategory} aria-hidden={selected !== index}>
                <h3><Icon aria-hidden="true" strokeWidth={1.45} /> {title}</h3>
                <ProductList items={items} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.beverageSupport}>
          {beverageCategories.filter(({ id }) => id !== activeCategory.id).map((category, slot) => {
            const { id, title, icon: Icon, items } = category;
            return (
              <article className={styles.beverageCard} key={slot}>
                <div key={id + "-image"} className={styles.beverageCardImage}><BeveragePhoto category={category} /></div>
                <div key={id + "-copy"} className={styles.beverageCardCopy}>
                  <h3><Icon aria-hidden="true" strokeWidth={1.5} /> {title}</h3>
                  <ProductList items={items} />
                  <button type="button" className={styles.beverageCardAction}
                    aria-label={`Show ${title} in the featured collection`}
                    onClick={() => activateTab(beverageCategories.indexOf(category), true)} />
                </div>
              </article>
            );
          })}
        </div>

        <div className={styles.beverageCta}>
          <button type="button" disabled>
            Explore Beverage Collection <ArrowRight aria-hidden="true" size={21} />
          </button>
        </div>
      </div>

      <svg className={styles.beverageWave} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 23C155 9 237 83 448 90H0Z M974 90C1140 90 1292 18 1440 22V90Z" />
        <path d="M0 23C155 9 237 83 448 90 M974 90C1140 90 1292 18 1440 22" />
      </svg>
    </section>
  );
}

