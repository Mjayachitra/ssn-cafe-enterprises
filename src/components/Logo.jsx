import { scrollToId } from "../utils/scroll";

export default function Logo({ className = "" }) {
  return (
    <a
      href="#home"
      onClick={(event) => {
        event.preventDefault();
        scrollToId("home");
      }}
      aria-label="SSN Café Enterprises — Home"
      className={`group relative isolate inline-flex shrink-0 items-center rounded-md ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-2 inset-y-0 -z-10 rounded-full
          [background:radial-gradient(ellipse_at_center,#f0bc6640,transparent_72%)]
          motion-safe:transition-opacity group-hover:opacity-80"
      />
      <img
        src="/ssn-cafe-logo-horizontal.png"
        alt="SSN Café Enterprises"
        className="block h-[3.65rem] w-auto shrink-0 object-contain
          [filter:brightness(1.12)_drop-shadow(0_1px_5px_#efbb634d)]
          sm:h-[4.25rem] xl:h-[4.5rem]"
        width="1536"
        height="1024"
      />
    </a>
  );
}
