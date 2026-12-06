import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Bean, ChevronRight, Coffee, Leaf } from "lucide-react";
import EnquiryButton from "../components/EnquiryButton";
import { useEnquiry } from "../context/useEnquiry";
import { industries } from "../data/industries";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const tabClassName = `
  group relative grid min-h-12 w-full grid-cols-[auto_auto_minmax(0,1fr)_auto]
  items-center gap-x-2 rounded-2xl border border-[#d4a35f80] bg-[#fdf4e7] px-3 py-2 text-left
  text-maroon shadow-[0_5px_9px_-5px_#a86d3055] motion-safe:transition-colors hover:bg-[#f5e6d0]
  aria-selected:border-[#c4913f] aria-selected:bg-maroon aria-selected:text-ivory
  after:pointer-events-none after:absolute after:top-1/2 after:right-[-0.33rem] after:size-2.5
  after:-translate-y-1/2 after:rotate-45 after:border-r after:border-t after:border-[#c4913f]
  after:bg-maroon after:opacity-0 after:content-[''] motion-safe:after:transition-opacity
  aria-selected:after:opacity-100 xl:gap-x-3 xl:px-5
`;

export default function IndustriesSection() {
  const [selected, setSelected] = useState(0);
  const section = useRef(null);
  const tabs = useRef([]);
  const enquiryDialog = useRef(null);
  const reducedMotion = useReducedMotion();
  const { requestEnquiry } = useEnquiry();
  const active = industries[selected];
  const IndustryIcon = active.icon;

  useGSAP(() => {
    const media = gsap.matchMedia(section);
    media.add("(prefers-reduced-motion: no-preference)", ({ selector }) => {
      const heading = selector("[data-industry-heading]")[0];
      gsap.timeline({ scrollTrigger: { trigger: heading, start: "top 88%", once: true } })
        .from(selector("[data-industry-label]"), { opacity: 0, duration: 0.3 })
        .from(selector("[data-industry-rule]"), { scaleX: 0, duration: 0.45, ease: "power2.out" }, "<")
        .from(selector("[data-industry-intro]"), { opacity: 0, y: 14, stagger: 0.08, duration: 0.45 }, "-=0.25");

      const showcase = selector("[data-industry-showcase]")[0];
      gsap.timeline({
        scrollTrigger: { trigger: showcase, start: "top 90%", once: true },
        defaults: { ease: "power2.out" },
      })
        .from(selector("[data-industry-tab]"), { opacity: 0, x: -12, duration: 0.4, stagger: 0.06 })
        .from(selector("[data-industry-mask]"), { clipPath: "inset(0 100% 0 0)", duration: 0.75 }, 0)
        .from(selector("[data-industry-content]"), { opacity: 0, y: 12, duration: 0.42 }, 0.16);
    });
    return () => media.revert();
  }, { scope: section });

  function handleTabKey(event, index) {
    const count = industries.length;
    const next = {
      ArrowUp: (index + count - 1) % count,
      ArrowDown: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  function openEnquiry() {
    if (active.services.length === 1) {
      requestEnquiry(active.services[0].enquiryType);
      return;
    }
    enquiryDialog.current?.showModal();
  }

  function submitEnquiry(event) {
    event.preventDefault();
    const serviceIndex = new FormData(event.currentTarget).get("service");
    const service = active.services[Number(serviceIndex)];
    if (serviceIndex === "" || serviceIndex === null || !service) return;
    enquiryDialog.current?.close();
    requestEnquiry(service.enquiryType);
  }

  return (
    <section ref={section} id="industries" aria-labelledby="industries-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#faf7f2] pt-section-y pb-section-wave
        [background:radial-gradient(ellipse_at_50%_24%,#fffbf5,transparent_65%),linear-gradient(125deg,#f7e8d4,#faf7f2_50%,#f5e7d6)]">
      <Leaf aria-hidden="true" strokeWidth={0.7}
        className="pointer-events-none absolute -top-2 -right-7 size-24 rotate-[-28deg] text-[#717739]/25 sm:size-40" />
      <Bean aria-hidden="true" strokeWidth={0.85}
        className="pointer-events-none absolute -bottom-5 left-0 size-20 rotate-[-27deg] text-[#a16a29]/35 sm:size-32" />
      <div aria-hidden="true"
        className="pointer-events-none absolute -top-[7.5rem] -left-16 h-40 w-80 -rotate-25 rounded-[50%] border-b-2 border-[#be893e]/75" />

      <div className="relative mx-auto w-[min(100%_-_clamp(2rem,7vw,9rem),100rem)]">
        <header data-industry-heading className="mb-section-gap text-center">
          <Bean aria-hidden="true" className="mx-auto mb-1 size-6 text-[#a96a15]" />
          <div className="flex items-center justify-center gap-2.5 sm:gap-4">
            <span data-industry-rule aria-hidden="true" className="h-px w-[clamp(1.25rem,6vw,6rem)] bg-linear-to-r from-[#a86d1f] to-[#edc47c]" />
            <p data-industry-label className="text-[clamp(.8rem,1.35vw,1.38rem)] font-semibold tracking-[.12em] uppercase">Industries We Serve</p>
            <span data-industry-rule aria-hidden="true" className="h-px w-[clamp(1.25rem,6vw,6rem)] bg-linear-to-l from-[#a86d1f] to-[#edc47c]" />
          </div>
          <h2 id="industries-title" data-industry-intro
            className="mt-1 text-section-title leading-[.98] font-bold tracking-[-.027em] text-balance">
            Hospitality for Every Business Environment.
          </h2>
          <p data-industry-intro className="mx-auto mt-2 max-w-[67ch] text-[clamp(1rem,1.35vw,1.48rem)] text-balance text-[#242424]">
            Explore beverage, canteen, wholesale and catering services by customer environment.
          </p>
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,32fr)_minmax(0,68fr)] xl:gap-7">
          <div className="lg:hidden">
            <label htmlFor="industry-selector" className="mb-1 block text-sm font-semibold">Select your industry</label>
            <select id="industry-selector" className="field-base min-h-12 border-[#b88034]/55"
              value={active.id} onChange={(event) => setSelected(industries.findIndex(({ id }) => id === event.target.value))}>
              {industries.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
          </div>

          <div className="hidden flex-col gap-2 lg:flex" role="tablist" aria-label="Industries" aria-orientation="vertical">
            {industries.map(({ id, label, icon: Icon }, index) => (
              <button key={id} ref={(tab) => { tabs.current[index] = tab; }} data-industry-tab
                id={`industry-tab-${id}`} type="button" role="tab" className={tabClassName}
                aria-selected={selected === index} aria-controls="industry-showcase" tabIndex={selected === index ? 0 : -1}
                onClick={() => setSelected(index)} onKeyDown={(event) => handleTabKey(event, index)}>
                <Icon aria-hidden="true" strokeWidth={1.55} className="size-[clamp(1.6rem,2.65vw,2.7rem)] text-[#a76613] group-aria-selected:text-[#f4c66d]" />
                <span aria-hidden="true" className="font-display text-[clamp(1.3rem,1.8vw,1.85rem)] font-bold lining-nums text-[#9b5d13] group-aria-selected:text-[#f4c66d]">
                  {String(index + 1).padStart(2, "0")} –
                </span>
                <span className="font-display text-[clamp(1.16rem,1.45vw,1.55rem)] leading-[1.06] font-bold">{label}</span>
                <ChevronRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>

          <div id="industry-showcase" data-industry-showcase role="tabpanel" tabIndex={0}
            aria-labelledby={`industry-tab-${active.id}`}
            className="min-w-0 overflow-hidden rounded-[1.5rem] border border-[#dcb477]/45 bg-[#fff9ef] shadow-[0_10px_22px_-12px_#9c642473] sm:rounded-[1.85rem]">
            <div className="group relative h-[clamp(9.75rem,17vw,17rem)] overflow-hidden border-b border-[#d9ad68]/60 bg-[#ae8055]">
              <div data-industry-mask className="absolute inset-0 overflow-hidden" aria-hidden="true">
                {industries.map(({ id, image }) => (
                  <img key={id} src={image} alt="" loading="lazy" decoding="async"
                    data-active={active.id === id}
                    className="absolute inset-0 size-full object-cover opacity-0 data-[active=true]:z-10 data-[active=true]:opacity-100
                      motion-safe:transition-[opacity,scale] motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
                ))}
              </div>
              <span className="absolute right-3 bottom-3 z-20 rounded-full bg-[#300510]/80 px-2.5 py-1 text-xs text-ivory">
                Illustrative photography
              </span>
            </div>

            <div data-industry-content className="relative px-[clamp(1rem,3vw,3.5rem)] pt-5 pb-6 sm:pt-6">
              <Coffee aria-hidden="true" strokeWidth={0.6}
                className="pointer-events-none absolute right-3 bottom-3 hidden size-24 text-[#ae6b2f]/20 xl:block" />
              <motion.div key={active.id} initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.28 }}
                className="grid min-h-20 grid-cols-[auto_minmax(0,1fr)] content-start items-center gap-3 sm:gap-5 lg:min-h-20">
                <IndustryIcon aria-hidden="true" strokeWidth={1.45}
                  className="box-content size-[clamp(2rem,4vw,4.25rem)] shrink-0 border-r border-[#b87b28] pr-3 text-[#a96a15] sm:pr-5" />
                <div>
                  <h3 className="text-feature-title leading-[.99] font-bold tracking-[-.025em]">{active.title}</h3>
                  <p className="mt-1.5 text-[clamp(1rem,1.35vw,1.42rem)] leading-snug text-[#242424]">{active.description}</p>
                </div>
              </motion.div>

              <div className="mx-auto flex max-w-3xl items-center gap-3 text-[#a96a15]" aria-hidden="true">
                <span className="h-px flex-1 bg-linear-to-r from-[#edce9c] to-[#a96a15]" />
                <Bean size={22} />
                <span className="h-px flex-1 bg-linear-to-l from-[#edce9c] to-[#a96a15]" />
              </div>
              <h4 className="mt-2 text-center font-sans text-sm font-semibold tracking-[.15em] text-[#925712] uppercase">Relevant Services</h4>
              <div className="mt-2 flex items-start justify-center">
                <ul className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#deae69]/40
                  bg-[#f8ead5] px-2 sm:flex-row sm:rounded-[1.5rem] sm:divide-x sm:divide-[#c39152]/65">
                  {active.services.map(({ title, icon: ServiceIcon, href }, index) => (
                    <motion.li key={title} initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.24, delay: reducedMotion ? 0 : index * 0.06 }}
                      className="min-w-0 flex-1 max-sm:not-first:border-t max-sm:border-[#c39152]/65">
                      <a href={href}
                        className="flex min-h-12 items-center gap-2 rounded-lg px-2 py-2.5 font-display text-xl leading-[1.03] font-bold
                          hover:text-burgundy focus-visible:-outline-offset-3 sm:min-h-[4.25rem] sm:text-[clamp(1.13rem,1.55vw,1.55rem)]">
                        <ServiceIcon aria-hidden="true" strokeWidth={1.5} className="size-[clamp(1.35rem,2.4vw,2.5rem)] shrink-0 text-[#a96a15]" />
                        {title}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-2 flex justify-center">
                <EnquiryButton to={null} onClick={openEnquiry} variant="dark" icon={ArrowRight}
                  className="min-h-12 border-[#ca9345]! bg-linear-to-r from-[#490817] via-burgundy to-[#490817]
                    px-[clamp(1.35rem,4vw,4.5rem)]! font-display text-[1.45rem]! tracking-normal! normal-case! [&>svg]:text-[#f4c66d]">
                  Enquire Now
                </EnquiryButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      <dialog ref={enquiryDialog} aria-labelledby="industry-enquiry-title"
        className="fixed inset-0 m-auto w-[min(28rem,calc(100%_-_2rem))] rounded-2xl border border-antique/55
          bg-ivory p-6 text-maroon shadow-luxe backdrop:bg-dark-maroon/65">
        <form onSubmit={submitEnquiry}>
          <h3 id="industry-enquiry-title" className="text-feature-title leading-tight font-bold">Choose a service</h3>
          <p className="mt-2 text-sm text-[#242424]">{active.title}</p>
          <label htmlFor="industry-enquiry-service" className="mt-4 mb-1 block text-sm font-semibold">Relevant service</label>
          <select id="industry-enquiry-service" className="field-base" key={active.id} name="service" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            {active.services.map(({ title }, index) => <option key={title} value={index}>{title}</option>)}
          </select>
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => enquiryDialog.current?.close()}
              className="min-h-11 rounded-full px-4 text-sm font-semibold hover:bg-champagne">Cancel</button>
            <EnquiryButton to={null} type="submit" variant="dark" icon={ArrowRight}>Continue to Enquiry</EnquiryButton>
          </div>
        </form>
      </dialog>

      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(2rem,5.5vw,5.5rem)] w-full"
        viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path className="fill-maroon" d="M0 52C161 6 352 68 594 90H0Z M940 90C1100 85 1312 7 1440 31V90Z" />
        <path className="fill-none stroke-[#d6a354] stroke-[5]" d="M0 52C161 6 352 68 594 90 M940 90C1100 85 1312 7 1440 31" />
      </svg>
    </section>
  );
}

