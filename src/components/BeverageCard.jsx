import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEnquiry } from "../context/useEnquiry";

const EASE = [0.22, 1, 0.36, 1];

export default function BeverageCard({ category, index = 0 }) {
  const { requestEnquiry } = useEnquiry();
  const reduceMotion = useReducedMotion();
  const Icon = category.icon;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: EASE }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-antique/20 bg-white/65 shadow-[0_20px_60px_-45px_rgba(38,4,16,0.5)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/55 hover:shadow-luxe"
    >
      {category.image ? (
        <div className="relative h-56 overflow-hidden sm:h-64">
          <img
            src={category.image}
            alt={category.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-dark-maroon/80 via-dark-maroon/10 to-transparent"
          />
          <span className="absolute left-5 top-5 rounded-full border border-gold/35 bg-dark-maroon/50 px-3 py-1 text-[0.58rem] tracking-[0.28em] text-gold/90 backdrop-blur-sm">
            {category.index}
          </span>

          <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/40 bg-dark-maroon/45 text-gold backdrop-blur-sm">
              <Icon aria-hidden="true" className="h-4 w-4" />
            </span>
            <h3 className="font-display text-card-title font-medium text-ivory">
              {category.title}
            </h3>
          </div>
        </div>
      ) : (
        <div className="relative flex h-56 flex-col justify-between overflow-hidden bg-maroon p-6 text-ivory sm:h-64 sm:p-8">
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-10 font-display text-[10rem] leading-none text-gold/[0.06]"
          >
            {category.index}
          </div>
          <span className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/35 text-gold">
            <Icon aria-hidden="true" className="h-5 w-5" />
          </span>
          <div className="relative">
            <p className="eyebrow text-gold/80">Also Available</p>
            <h3 className="mt-2 font-display text-card-title font-medium leading-tight">
              {category.title}
            </h3>
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-sm leading-7 text-maroon/65">{category.description}</p>

        {category.items.length > 0 ? (
          <ul className="mt-6 grid flex-1 grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {category.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[0.83rem] leading-6 text-maroon/80"
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <button
          type="button"
          onClick={() => requestEnquiry(category.enquiryType)}
          className="group/cta mt-7 inline-flex items-center gap-2 self-start border-b border-gold/30 pb-1 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-burgundy transition-colors duration-300 hover:border-gold hover:text-antique"
        >
          Enquire Now
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
          />
        </button>
      </div>
    </motion.article>
  );
}
