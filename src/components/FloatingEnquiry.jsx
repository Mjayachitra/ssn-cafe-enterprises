import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { scrollToId } from "../utils/scroll";

export default function FloatingEnquiry() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={() => scrollToId("contact")}
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Enquire with SSN Café"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 rounded-full border border-gold bg-gold px-5 py-3.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-dark-maroon shadow-gold transition-colors duration-300 hover:bg-ivory lg:hidden"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          Enquire
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
