import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
}) {
  const reduceMotion = useReducedMotion();
  const centered = align === "center";
  const isLight = tone === "light";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, ease: EASE }}
      className={`max-w-3xl ${centered ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow ? (
        <div
          className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
        >
          <span className="gold-rule" aria-hidden="true" />
          <p
            className={`eyebrow ${isLight ? "text-gold" : "text-antique"}`}
          >
            {eyebrow}
          </p>
          {centered ? (
            <span className="gold-rule" aria-hidden="true" />
          ) : null}
        </div>
      ) : null}

      <h2
        className={`mt-5 font-display text-section-title font-medium leading-[1.06] tracking-[-0.01em] ${
          isLight ? "text-ivory" : "text-maroon"
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-5 text-sm leading-7 text-pretty sm:text-base sm:leading-8 ${
            isLight ? "text-ivory/65" : "text-maroon/65"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
