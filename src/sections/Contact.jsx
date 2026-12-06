import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bean, Handshake, Leaf, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "../components/ContactForm";
import businessPhoto from "../assets/images/hero-filter-coffee.jpg";
import { BUSINESS } from "../utils/constants";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CONTACT_GROUPS = [
  { label: "Call Us", icon: Phone, links: BUSINESS.phones },
  { label: "Email Us", icon: Mail, links: [{ label: BUSINESS.email, href: BUSINESS.emailHref }] },
  { label: "Location", icon: MapPin, text: "Chennai, Tamil Nadu" },
];

export default function Contact() {
  const section = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia(section);
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const { selector } = context;
      const heading = selector("[data-contact-heading]")[0];
      const photo = selector("[data-contact-photo]")[0];
      const details = selector("[data-contact-details]")[0];
      const form = selector("[data-contact-form]")[0];
      const tagline = selector("[data-contact-tagline]")[0];

      gsap.timeline({ scrollTrigger: { trigger: heading, start: "top 90%", once: true }, defaults: { ease: "power2.out" } })
        .from(selector("[data-contact-label]"), { opacity: 0, duration: 0.34 })
        .from(selector("[data-contact-rule]"), { scaleX: 0, duration: 0.48 }, "<")
        .from(selector("#contact-title, [data-contact-intro]"), { opacity: 0, y: 13, duration: 0.43, stagger: 0.08 }, "-=0.22");

      gsap.timeline({ scrollTrigger: { trigger: photo, start: "top 91%", once: true }, defaults: { ease: "power2.out" } })
        .from(selector("[data-contact-photo-mask]"), { clipPath: "inset(0 100% 0 0)", duration: 0.75 })
        .from(selector("[data-contact-photo-outline]"), { clipPath: "inset(0 100% 0 0)", duration: 0.65 }, 0.1);

      gsap.timeline({ scrollTrigger: { trigger: details, start: "top 94%", once: true }, defaults: { ease: "power2.out" } })
        .from(selector("[data-contact-method]"), { opacity: 0, y: 8, duration: 0.4, stagger: 0.08 })
        .from(selector("[data-contact-method] svg"), { opacity: 0, scale: 0.92, duration: 0.36, stagger: 0.08 }, "<")
        .from(selector("[data-contact-divider]"), { scaleY: 0, duration: 0.35, stagger: 0.08 }, "<");

      let formEntrance;
      const revealForm = context.add(null, () => {
        if (form.contains(document.activeElement)) return;
        formEntrance = gsap.timeline({ defaults: { ease: "power2.out" } })
          .from(form, { opacity: 0, x: 15, duration: 0.45 })
          .from(selector("[data-contact-form-heading]"), { opacity: 0, y: 8, duration: 0.35 }, "-=0.28")
          .from(selector("[data-contact-field]"), { opacity: 0, y: 7, duration: 0.33, stagger: 0.055 }, "-=0.21");
      });
      ScrollTrigger.create({ trigger: form, start: "top 91%", once: true, onEnter: revealForm });
      const finishFormEntrance = () => formEntrance?.progress(1);
      form.addEventListener("focusin", finishFormEntrance);

      gsap.timeline({ scrollTrigger: { trigger: tagline, start: "top 94%", once: true } })
        .from(tagline.querySelector("p"), { opacity: 0, y: 8, duration: 0.39 })
        .from(tagline.querySelectorAll("span"), { scaleX: 0, duration: 0.44 }, "<");

      return () => form.removeEventListener("focusin", finishFormEntrance);
    });

    media.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", ({ selector }) => {
      gsap.fromTo(selector("[data-contact-photo] img"), { yPercent: -2.5 }, {
        yPercent: 2.5, ease: "none",
        scrollTrigger: {
          trigger: selector("[data-contact-photo]")[0], start: "top bottom", end: "bottom top", scrub: true,
        },
      });
    });

    return () => media.revert();
  }, { scope: section });

  return (
    <section ref={section} id="contact" aria-labelledby="contact-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-maroon py-section-y text-[#faf7f2]
        [background:radial-gradient(ellipse_at_50%_36%,#700d2b,transparent_70%),linear-gradient(140deg,#4a071d,#300510_80%,#4a071d)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-[-11%] -top-[clamp(5rem,12vw,12rem)]
        h-[clamp(8rem,18vw,18rem)] rounded-[50%] border-t-[5px] border-[#ecba68]/85" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-[-11%] -bottom-[clamp(4rem,11vw,10rem)]
        h-[clamp(7rem,15vw,14rem)] rounded-[50%] border-b-[5px] border-[#ecba68]/85" />
      <Leaf aria-hidden="true" strokeWidth={0.75}
        className="pointer-events-none absolute top-0 -left-6 hidden size-[clamp(4rem,10vw,10rem)] -rotate-30 text-[#e3cb83]/25 sm:block" />
      <Bean aria-hidden="true" strokeWidth={0.85}
        className="pointer-events-none absolute -bottom-2 right-1 hidden size-[clamp(4rem,8vw,8rem)] rotate-20 text-[#f3c577]/25 sm:block" />

      <div className="relative mx-auto w-[min(100%_-_clamp(2rem,7vw,8rem),104rem)]">
        <div className="grid items-center gap-[clamp(1.15rem,2.35vw,2.5rem)] lg:grid-cols-2">
          <div className="min-w-0">
            <header data-contact-heading className="text-center">
              <Handshake aria-hidden="true" strokeWidth={1.55} className="mx-auto mb-2 size-[clamp(1.65rem,2.7vw,2.85rem)] text-[#f7ca79]" />
              <div className="flex items-center justify-center gap-3 text-[#f7ce83] sm:gap-4">
                <span data-contact-rule aria-hidden="true" className="h-px w-[clamp(1.5rem,5.4vw,5.7rem)] bg-linear-to-r from-[#a86714] to-[#f7ce83]" />
                <p data-contact-label className="text-[clamp(.9rem,1.5vw,1.6rem)] font-semibold tracking-[.105em] uppercase">
                  Partner With Us
                </p>
                <span data-contact-rule aria-hidden="true" className="h-px w-[clamp(1.5rem,5.4vw,5.7rem)] bg-linear-to-l from-[#a86714] to-[#f7ce83]" />
              </div>
              <h2 id="contact-title" className="mx-auto mt-2 max-w-[19ch] text-section-title leading-[.96]
                font-bold tracking-[-.025em] text-balance text-[#fff0da]">
                Let's Build Better Hospitality Together.
              </h2>
              <p data-contact-intro className="mx-auto mt-3 max-w-[59ch] text-[clamp(1.04rem,1.45vw,1.52rem)] leading-snug text-pretty">
                Tell us your food, beverage and hospitality requirements. Let's discuss a service arrangement that suits your business.
              </p>
            </header>

            <div data-contact-photo className="relative mt-[clamp(1.05rem,1.85vw,1.9rem)] aspect-[2.45] overflow-hidden
              rounded-[clamp(1.1rem,2.8vw,2.8rem)] bg-[#50321d] shadow-[0_14px_23px_-15px_#1e020b]">
              <div data-contact-photo-mask className="absolute inset-0 overflow-hidden">
                <img src={businessPhoto} alt="South Indian filter coffee served in rows of metal tumblers"
                  loading="lazy" decoding="async" className="absolute inset-x-0 top-[-4%] h-[108%] w-full object-cover object-[center_48%]" />
              </div>
              <div data-contact-photo-outline aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-[#f0c46f]" />
            </div>

            <address data-contact-details className="mt-[clamp(.9rem,1.35vw,1.35rem)] not-italic">
              <ul className="grid gap-y-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.27fr)_minmax(0,.82fr)]">
                {CONTACT_GROUPS.map(({ label, icon: Icon, links, text }, index) => (
                  <li key={label} data-contact-method className="relative flex min-w-0 items-start gap-2 py-1.5 sm:px-2 xl:gap-3 xl:px-4">
                    {index > 0 && <span data-contact-divider aria-hidden="true" className="absolute inset-y-1 left-0 hidden w-px bg-[#e6b65f]/75 sm:block" />}
                    <Icon aria-hidden="true" strokeWidth={1.55} className="mt-0.5 size-[clamp(1.4rem,2.45vw,2.55rem)] shrink-0 text-[#f7ca79]" />
                    <div className="min-w-0">
                      <p className="font-semibold text-[#f7ce83]">{label}</p>
                      {links?.map(({ label: linkText, href }) => (
                        <a key={href} href={href} className="block text-[clamp(.95rem,1.23vw,1.25rem)] leading-tight font-medium
                          [overflow-wrap:anywhere] hover:underline focus-visible:rounded-sm">{linkText}</a>
                      ))}
                      {text && <p className="text-[clamp(.95rem,1.23vw,1.25rem)] leading-tight font-medium">{text}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </address>
          </div>

          <ContactForm />
        </div>

        <div data-contact-tagline className="mt-section-gap flex items-center justify-center gap-[clamp(.6rem,1.6vw,1.75rem)]">
          <span aria-hidden="true" className="h-px w-[clamp(1.15rem,6vw,6rem)] bg-linear-to-r from-[#9e6228] to-[#f5cd82]" />
          <p className="rounded-full border border-[#efbe67] bg-linear-to-r from-[#efba67] via-[#ffdc91] to-[#efba67]
            px-[clamp(1.05rem,3.65vw,4rem)] py-2.5 text-center font-display text-[clamp(1.35rem,2.15vw,2.4rem)]
            leading-tight font-bold text-maroon">
            Hospitality, Managed Better.
          </p>
          <span aria-hidden="true" className="h-px w-[clamp(1.15rem,6vw,6rem)] bg-linear-to-l from-[#9e6228] to-[#f5cd82]" />
        </div>
      </div>
    </section>
  );
}

