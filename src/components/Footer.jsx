import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Building2, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { beverageCategories } from "../data/beverages";
import { BUSINESS, ENQUIRY_SERVICES } from "../utils/constants";
import { scrollToTop } from "../utils/scroll";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HOME_PATH = import.meta.env.BASE_URL;
const COPYRIGHT_YEAR = new Date().getFullYear();
const EXPLORE_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "products", label: "Beverages" },
  { id: "machines", label: "Machines" },
  { id: "events", label: "Events & Catering" },
  { id: "contact", label: "Contact Us" },
];

const SERVICE_LINKS = [
  { id: "service-corporate-title", label: ENQUIRY_SERVICES.corporate },
  { id: "service-rental-title", label: ENQUIRY_SERVICES.rental },
  { id: "service-wholesale-title", label: ENQUIRY_SERVICES.wholesale },
  { id: "service-canteen-title", label: ENQUIRY_SERVICES.canteen },
  { id: "events", label: ENQUIRY_SERVICES.events },
];

const BEVERAGE_LINKS = beverageCategories.map(({ id, title }) => ({
  id: `beverage-tab-${id}`,
  label: title,
}));

const HEADING_CLASS = "font-display text-footer-title leading-none font-bold text-[#f5d78e]";
const COLUMN_CLASS = "relative min-w-0 xl:pl-[clamp(.95rem,1.9vw,2rem)]";
const CONTACT_LINK_CLASS = "block leading-tight [overflow-wrap:anywhere] motion-safe:transition-colors hover:text-[#f5d78e] hover:underline";

function activateBeverageTab(id) {
  const tab = document.getElementById(id);
  if (tab?.getAttribute("aria-selected") === "false") tab.click();
}

function FooterHeading({ id, children }) {
  return (
    <>
      <h2 id={id} className={HEADING_CLASS}>{children}</h2>
      <span aria-hidden="true" className="mt-2 block h-px w-[min(75%,7rem)] bg-linear-to-r from-[#f5d78e] to-[#a96b2a]/35" />
    </>
  );
}

function NavigationColumn({ id, title, links, onNavigate }) {
  return (
    <nav aria-labelledby={id} data-footer-column className={COLUMN_CLASS}>
      <FooterHeading id={id}>{title}</FooterHeading>
      <ul data-footer-links className="mt-3 space-y-1.5 text-[clamp(1rem,1.12vw,1.2rem)]">
        {links.map(({ id: target, label }) => (
          <li key={target}>
            <a href={`${HOME_PATH}#${target}`}
              onClick={onNavigate && ((event) => {
                if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
                onNavigate(target);
              })}
              className="group inline-flex min-h-8 w-fit max-w-full items-start gap-2 rounded-sm py-1 leading-tight
                hover:text-[#f5d78e] motion-safe:transition-colors [@media(pointer:coarse)]:min-h-11">
              <ChevronRight aria-hidden="true" strokeWidth={2.2}
                className="mt-[.08em] size-[1.02em] shrink-0 text-[#efbd64] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ContactItem({ icon: Icon, children }) {
  return (
    <li className="group flex min-w-0 items-start gap-2.5 xl:gap-3">
      <span className="grid size-[clamp(2.1rem,3vw,3rem)] shrink-0 place-items-center rounded-lg border border-[#e8b664]
        text-[#f3c776] motion-safe:transition-colors group-hover:bg-[#edba65]/12">
        <Icon aria-hidden="true" strokeWidth={1.6} className="size-[57%]" />
      </span>
      <div className="min-w-0 pt-0.5">{children}</div>
    </li>
  );
}

export default function Footer() {
  const footer = useRef(null);

  useEffect(() => {
    function selectLinkedTab() {
      const id = window.location.hash.slice(1);
      if (BEVERAGE_LINKS.some((link) => link.id === id)) activateBeverageTab(id);
    }

    selectLinkedTab();
    window.addEventListener("hashchange", selectLinkedTab);
    return () => window.removeEventListener("hashchange", selectLinkedTab);
  }, []);

  useGSAP(() => {
    const media = gsap.matchMedia(footer);
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const { selector } = context;
      const grid = selector("[data-footer-grid]")[0];
      let columnsEntrance;

      const revealColumns = context.add(null, () => {
        if (grid.contains(document.activeElement)) return;
        columnsEntrance = gsap.timeline({ defaults: { ease: "power2.out" } });
        selector("[data-footer-column]").forEach((column, index) => {
          const start = index * 0.08;
          columnsEntrance.from(column, { opacity: 0, y: 10, duration: 0.38 }, start);
          const links = column.querySelector("[data-footer-links]");
          if (links) columnsEntrance.from(links, { opacity: 0, y: 5, duration: 0.34 }, start + 0.13);
        });
      });
      ScrollTrigger.create({ trigger: grid, start: "top 93%", once: true, onEnter: revealColumns });
      const finishEntrance = () => columnsEntrance?.progress(1);
      grid.addEventListener("focusin", finishEntrance);
      return () => grid.removeEventListener("focusin", finishEntrance);
    });
    return () => media.revert();
  }, { scope: footer });

  return (
    <footer ref={footer} className="relative isolate overflow-hidden bg-maroon text-[#faf7f2]
      [background:radial-gradient(ellipse_at_50%_27%,#630b23,transparent_72%),linear-gradient(140deg,#4a071d,#300510_82%)]">

      <div className="relative mx-auto w-[min(100%_-_clamp(2rem,5.5vw,6rem),105rem)]">
        <div data-footer-grid className="grid gap-x-[clamp(1rem,1.7vw,1.75rem)] gap-y-5 py-section-gap
          sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[minmax(0,24fr)_minmax(0,15fr)_minmax(0,23fr)_minmax(0,14fr)_minmax(0,24fr)]">
          <div data-footer-column className="min-w-0">
            <a href={`${HOME_PATH}#home`} aria-label="SSN Café Enterprises Home" className="inline-block max-w-full rounded-lg">
              <img src={`${HOME_PATH}ssn-cafe-logo-horizontal.png`} width={1536} height={1024}
                alt="SSN Café Enterprises" loading="lazy" decoding="async"
                className="h-auto w-[clamp(9rem,12vw,12.75rem)] rounded-lg object-contain" />
            </a>
            <p className="mt-3 max-w-[30ch] text-[clamp(1rem,1.12vw,1.2rem)] leading-snug">
              Integrated food, beverage and hospitality management services for workplaces, retail businesses, institutions and events.
            </p>
            <p className="mt-4 inline-flex max-w-full items-center gap-2 rounded-[1.5rem] border border-[#f3ce88]/70
              bg-linear-to-r from-[#f9e8c9] to-[#f3d39a] px-3 py-2.5 font-display text-[clamp(1.14rem,1.35vw,1.43rem)]
              leading-none font-bold italic text-maroon">
              <Building2 aria-hidden="true" strokeWidth={1.55} className="size-[1.45em] shrink-0 text-[#9b5e14]" />
              A sub-brand of Aishwarya Enterprises
            </p>
          </div>

          <NavigationColumn id="footer-explore" title="Explore" links={EXPLORE_LINKS} />
          <NavigationColumn id="footer-services" title="Our Services" links={SERVICE_LINKS} />
          <NavigationColumn id="footer-beverages" title="Beverages" links={BEVERAGE_LINKS} onNavigate={activateBeverageTab} />

          <div data-footer-column className={COLUMN_CLASS}>
            <FooterHeading id="footer-contact">Contact Us</FooterHeading>
            <address data-footer-links aria-labelledby="footer-contact" className="mt-4 text-[clamp(1rem,1.12vw,1.2rem)] not-italic">
              <ul className="space-y-4 sm:space-y-5">
                <ContactItem icon={MapPin}>
                  <span className="leading-tight">{BUSINESS.address.replace(/\.$/, "")}</span>
                </ContactItem>
                <ContactItem icon={Phone}>
                  {BUSINESS.phones.map(({ href, label }) => (
                    <a key={href} href={href} className={CONTACT_LINK_CLASS}>{label}</a>
                  ))}
                </ContactItem>
                <ContactItem icon={Mail}>
                  <a href={BUSINESS.emailHref} className={CONTACT_LINK_CLASS}>{BUSINESS.email}</a>
                </ContactItem>
              </ul>
            </address>
          </div>
        </div>
      </div>

      <div className="relative bg-[#300510]">
        <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none"
          className="pointer-events-none block h-[clamp(1.25rem,3.2vw,3.2rem)] w-full">
          <defs>
            <linearGradient id="footer-wave-gold">
              <stop stopColor="#a46421" />
              <stop offset=".3" stopColor="#f4c872" />
              <stop offset=".54" stopColor="#ffdf9a" />
              <stop offset=".77" stopColor="#bd7d2d" />
              <stop offset="1" stopColor="#f4c872" />
            </linearGradient>
          </defs>
          <path className="fill-[#43071a]" d="M0 0H1440V3C1206 81 920 94 636 69C404 49 210 12 0 48Z" />
          <path d="M0 48C210 12 404 49 636 69C920 94 1206 81 1440 3"
            fill="none" stroke="url(#footer-wave-gold)" strokeWidth="7" />
        </svg>

        <div className="relative mx-auto flex w-[min(100%_-_clamp(2rem,5.5vw,6rem),105rem)] flex-col items-center gap-3
          py-3.5 sm:flex-row sm:justify-between sm:py-4.5">
          <p className="text-center text-[clamp(.93rem,1.2vw,1.23rem)] sm:text-left">
            © {COPYRIGHT_YEAR} {BUSINESS.name}. All rights reserved.
          </p>
          <button type="button" onClick={() => scrollToTop()} aria-label="Back to top"
            className="group grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-[#efbf68]
              bg-maroon text-[#f5d78e] hover:border-[#ffe9b1] hover:bg-burgundy motion-safe:transition-colors sm:size-[3.4rem]">
            <ArrowUp aria-hidden="true" className="size-5 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 sm:size-6" />
          </button>
        </div>
      </div>
    </footer>
  );
}

