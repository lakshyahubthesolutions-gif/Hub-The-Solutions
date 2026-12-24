import Link from "./IntentLink";
import { FiArrowUpRight } from "react-icons/fi";

// Arrow that slides out to the top-right while a twin slides in from the
// bottom-left. Needs a `group` class on an ancestor.
export function ArrowSwap({ className = "" }) {
  return (
    <span className={`relative inline-flex h-[1em] w-[1em] overflow-hidden ${className}`}>
      <FiArrowUpRight className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out-expo group-hover:translate-x-full group-hover:-translate-y-full" />
      <FiArrowUpRight className="absolute inset-0 h-full w-full -translate-x-full translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}

const VARIANTS = {
  // plum button -> orchid fill
  primary: {
    root: "bg-plum text-white",
    fill: "bg-orchid",
    label: "",
    icon: "bg-white/15 text-white",
  },
  // outlined button -> plum fill
  ghost: {
    root: "border border-plum/25 text-plum",
    fill: "bg-plum",
    label: "group-hover:text-white",
    icon: "bg-plum/10 text-plum group-hover:bg-white/15 group-hover:text-white",
  },
  // for use on plum backgrounds
  light: {
    root: "bg-white text-plum",
    fill: "bg-lilac",
    label: "",
    icon: "bg-plum text-white",
  },
  // outlined, for use on plum backgrounds
  ghostLight: {
    root: "border border-white/30 text-white",
    fill: "bg-white",
    label: "group-hover:text-plum",
    icon: "bg-white/15 text-white group-hover:bg-plum group-hover:text-white",
  },
};

function PillButton({ href = "#", children, variant = "primary", className = "", ...rest }) {
  const v = VARIANTS[variant] ?? VARIANTS.primary;
  const classes = `group relative inline-flex items-center gap-3 overflow-hidden rounded-xl py-2 pl-6 pr-2 text-[15px] font-medium leading-none ${v.root} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-[101%] rounded-xl transition-transform duration-500 ease-out-expo group-hover:translate-y-0 ${v.fill}`}
      />
      <span className={`relative z-10 transition-colors duration-500 ${v.label}`}>{children}</span>
      <span
        className={`relative z-10 grid h-9 w-9 place-items-center rounded-md text-base transition-colors duration-500 ${v.icon}`}
      >
        <ArrowSwap />
      </span>
    </>
  );

  // In-page links stay plain anchors so the smooth scroller can handle them.
  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...rest}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}

export default PillButton;
