import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { scrollToId } from "../utils/scroll";

const EASE = [0.22, 1, 0.36, 1];

const VARIANTS = {
  gold: "border border-gold bg-gold text-dark-maroon hover:bg-ivory hover:shadow-gold",
  outline:
    "border border-gold/45 bg-transparent text-gold hover:bg-gold hover:text-dark-maroon",
  outlineDark:
    "border border-maroon/30 bg-transparent text-maroon hover:border-maroon hover:bg-maroon hover:text-ivory",
  light: "border border-ivory bg-ivory text-maroon hover:border-gold hover:bg-gold hover:text-dark-maroon",
  dark: "border border-maroon bg-maroon text-ivory hover:bg-burgundy",
  ghost: "border border-transparent bg-transparent text-gold hover:text-ivory",
};

const SIZES = {
  sm: "px-5 py-3 text-[0.64rem]",
  md: "px-6 py-3.5 text-[0.69rem]",
  lg: "px-8 py-4 text-[0.71rem]",
};

export default function EnquiryButton({
  children = "Enquire Now",
  to = "#contact",
  href,
  onClick,
  variant = "gold",
  size = "md",
  className = "",
  icon: Icon = ArrowUpRight,
  showIcon = true,
  type = "button",
  disabled = false,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const classes = `group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold uppercase tracking-[0.22em] transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  const motionProps = {
    whileHover: reduceMotion ? undefined : { y: -2 },
    whileTap: reduceMotion ? undefined : { scale: 0.97 },
    transition: { duration: 0.35, ease: EASE },
  };

  const content = (
    <>
      <span>{children}</span>
      {showIcon ? (
        <Icon
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        className={classes}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    );
  }

  if (to) {
    if (to.startsWith("#")) {
      const handleClick = (event) => {
        event.preventDefault();
        scrollToId(to.slice(1));
        onClick?.(event);
      };

      return (
        <motion.a
          href={to}
          onClick={handleClick}
          className={classes}
          {...motionProps}
          {...rest}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <motion.a
        href={to}
        onClick={onClick}
        className={classes}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  );
}
