import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import EnquiryButton from "./EnquiryButton";
import { BUSINESS } from "../utils/constants";
import { heroScenes } from "./heroScenes";
import { scrollToId } from "../utils/scroll";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Our Services", id: "products" },
  { label: "Machines", id: "machines" },
  { label: "Industries", id: "why-us" },
  { label: "Contact", id: "contact" },
];

const EASE = [0.22, 1, 0.36, 1];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleNav = useCallback(
    (id) => {
      setMenuOpen(false);

      if (menuOpen) {
        window.setTimeout(() => scrollToId(id), 260);
      } else {
        scrollToId(id);
      }
    },
    [menuOpen],
  );

  const handleMobileEnquiry = useCallback(() => {
    setMenuOpen(false);
    window.setTimeout(() => scrollToId("contact"), 260);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/15 bg-dark-maroon/95 shadow-[0_14px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            : "border-b border-gold/20 bg-[#350611]"
        }`}
      >
        <div className="container-luxe flex h-20 items-center justify-between gap-4">
          <div className="flex shrink-0 items-center gap-4 2xl:gap-6">
            <Logo />
           
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 xl:flex 2xl:gap-7"
          >
            {NAV_ITEMS.map((item) => item.id === "products" ? (
              <details className="relative" key={item.id}>
                <summary className="flex cursor-pointer list-none items-center gap-1 whitespace-nowrap py-2 text-sm text-ivory hover:text-gold [&::-webkit-details-marker]:hidden">
                  Our Services <ChevronDown size={13} aria-hidden="true" />
                </summary>
                <div className="absolute left-0 top-full grid w-64 gap-1 rounded-lg border border-gold/25 bg-[#350611] p-2 shadow-lg">
                  <a className="rounded px-3 py-2 text-sm text-ivory hover:bg-maroon hover:text-gold" href="#products"
                    onClick={(event) => { event.currentTarget.closest("details").open = false; }}>
                    All services
                  </a>
                  {heroScenes.map((scene) => (
                    <a key={scene.id} className="rounded px-3 py-2 text-sm text-ivory hover:bg-maroon hover:text-gold" href={scene.target}
                      onClick={(event) => { event.currentTarget.closest("details").open = false; }}>
                      {scene.name}
                    </a>
                  ))}
                </div>
              </details>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="group relative whitespace-nowrap py-2 text-sm font-medium text-ivory transition-colors hover:text-gold 2xl:text-base"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-500 group-hover:w-full ${item.id === "home" && !scrolled ? "w-full" : "w-0"}`}
                />
              </button>
            ))}
          </nav>

          <div className="hidden items-center xl:flex">
            <EnquiryButton to="#contact" size="sm" className="!normal-case !tracking-normal !text-sm">
              Enquire Now
            </EnquiryButton>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-ivory transition-colors duration-300 hover:border-gold hover:text-gold xl:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold/70"
        />
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-40 overflow-y-auto bg-dark-maroon/98 backdrop-blur-xl xl:hidden"
          >
            <div className="container-luxe flex min-h-[100svh] flex-col pb-10 pt-28 sm:pt-32">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, index) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.08 + index * 0.055,
                      ease: EASE,
                    }}
                    className="group flex items-center justify-between border-b border-gold/10 py-4 text-left"
                  >
                    <span className="font-display text-[1.8rem] font-medium text-ivory transition-colors duration-300 group-hover:text-gold sm:text-4xl">
                      {item.label}
                    </span>
                    <span className="text-[0.62rem] tracking-[0.3em] text-gold/45">
                      0{index + 1}
                    </span>
                  </motion.button>
                ))}
              </nav>

              <div className="mt-auto space-y-5 border-t border-gold/15 pt-8">
                <EnquiryButton
                  to={null}
                  size="md"
                  className="w-full"
                  onClick={handleMobileEnquiry}
                >
                  Enquire Now
                </EnquiryButton>

                <div className="grid gap-3 text-sm text-ivory/65">
                  {BUSINESS.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="inline-flex items-center gap-3 transition-colors hover:text-gold"
                    >
                      <Phone aria-hidden="true" className="h-4 w-4 text-gold" />
                      {phone.label}
                    </a>
                  ))}
                  <a
                    href={BUSINESS.emailHref}
                    className="inline-flex items-center gap-3 break-all transition-colors hover:text-gold"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4 text-gold" />
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}


