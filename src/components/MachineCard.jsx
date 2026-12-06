import { MapPin } from "lucide-react";

const styles = {
  machineCard: `
    machine-card [--machine-paper:#fcf2e6] grid [grid-template-rows:auto_1fr_auto] min-w-0 overflow-hidden
    [border:1.5px_solid_#d4a251] [border-radius:clamp(1rem,_2vw,_2rem)]
    [background:linear-gradient(145deg,_var(--machine-paper),_#f7ead8)] text-[color:#4a071d]
    [box-shadow:0_.6rem_1.1rem_-.65rem_#1d020b9e]
    [transition:transform_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] min-[40rem]:[grid-row:span_3]
    min-[40rem]:grid-rows-subgrid min-[40rem]:gap-y-[0]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[border-color:#f0c471]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[box-shadow:0_.85rem_1.35rem_-.5rem_#21030cc2]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover]:[transform:translateY(-3px)]
    [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:[&:hover_img]:[transform:scale(1.03)]
    motion-reduce:transition-none motion-reduce:[&_img]:transition-none
  `,
  machineMedia: `
    machine-media relative overflow-hidden [aspect-ratio:1.55]
    [background:radial-gradient(ellipse_at_50%_42%,_#e5cbb0,_#9a6b47_86%)]
  `,
  machineMask: `
    machine-mask absolute [inset:.45rem_.4rem_1.15rem] [&_img]:w-full [&_img]:h-full [&_img]:object-contain
    [&_img]:[transition:transform_.45s_ease]
  `,
  machineCurve: `
    machine-curve absolute right-0 bottom-[-1px] left-0 w-full h-[clamp(1.3rem,_2.5vw,_2.6rem)]
    pointer-events-none [&_path:first-child]:[fill:var(--machine-paper)] [&_path:last-child]:[fill:none]
    [&_path:last-child]:[stroke:#d7aa62] [&_path:last-child]:[stroke-width:1.5px]
    [&_path:last-child]:[vector-effect:non-scaling-stroke]
  `,
  machineCopy: `
    machine-copy [padding:.15rem_clamp(.9rem,_1.65vw,_1.75rem)_clamp(.85rem,_1.35vw,_1.45rem)] [&_h3]:mt-[.35em]
    [&_h3]:text-card-title [&_h3]:font-bold [&_h3]:leading-[1.02] [&_h3]:text-pretty
  `,
  machineMarker: `
    machine-marker flex items-center gap-[.7rem] text-[color:var(--machine-antique)] [&_span]:pr-[.7rem]
    [&_span]:[border-right:1px_solid_#c8964e]
    [&_span]:[font:700_clamp(2rem,_2.8vw,_3.2rem)/.9_var(--font-display)] [&_span]:lining-nums
    [&_svg]:w-[clamp(1.5rem,_2.45vw,_2.65rem)] [&_svg]:h-auto
  `,
  machineDescription: `
    machine-description mt-[.55em] text-[color:#242424] text-[length:clamp(1rem,_1.14vw,_1.2rem)] leading-[1.32]
  `,
  machineEnvironments: `
    machine-environments grid [grid-template-columns:auto_minmax(0,_1fr)] content-start gap-[.6rem]
    mx-[clamp(.9rem,_1.65vw,_1.75rem)] [padding:.85rem_0_clamp(.95rem,_1.45vw,_1.5rem)]
    [border-top:1px_solid_#c8964e] text-[length:clamp(.93rem,_1.07vw,_1.15rem)] italic leading-[1.32]
    [&_svg]:w-[1.25em] [&_svg]:h-auto [&_svg]:text-[color:var(--machine-antique)]
  `,
};

export default function MachineCard({ machine, index }) {
  const Icon = machine.icon;

  return (
    <li className={styles.machineCard}>
      <div className={styles.machineMedia}>
        <div className={styles.machineMask}>
          <img src={machine.image} alt={machine.alt} loading="lazy" decoding="async" />
        </div>
        <svg viewBox="0 0 400 36" preserveAspectRatio="none" className={styles.machineCurve} aria-hidden="true">
          <path d="M0 15C49 -10 252 0 400 29V36H0Z" />
          <path d="M0 15C49 -10 252 0 400 29" />
        </svg>
      </div>

      <div className={styles.machineCopy}>
        <div className={styles.machineMarker} aria-hidden="true">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <Icon strokeWidth={1.45} />
        </div>
        <h3>{machine.title}</h3>
        <p className={styles.machineDescription}>{machine.description}</p>
      </div>

      <div className={styles.machineEnvironments}>
        <MapPin aria-hidden="true" strokeWidth={1.75} />
        <p><span className="sr-only">Suitable environments. </span>{machine.environments}</p>
      </div>
    </li>
  );
}

