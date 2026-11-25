// Flat line drawings of each product type, drawn in code so there are no photos to license.
// `tone` is the product's color; outlines use the current text color.

type Props = { kind: string; tone: string; className?: string; label?: string };

const light = "var(--art-light)";

function shapes(kind: string, t: string) {
  switch (kind) {
    case "drill":
      return (
        <>
          <path d="M14 18h26a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H30l-3 16h-9l3-16h-7z" fill={t} />
          <rect x="16" y="46" width="14" height="8" rx="2" fill={light} />
          <path d="M46 23h6v4h-6M52 25h6" />
        </>
      );
    case "saw":
      return (
        <>
          <circle cx="30" cy="36" r="16" fill={light} />
          <path d="M30 20a16 16 0 0 1 16 16H14a16 16 0 0 1 16-16z" fill={t} />
          <path d="M22 20l6-8h14l4 8" />
          <circle cx="30" cy="36" r="3" />
        </>
      );
    case "sander":
      return (
        <>
          <ellipse cx="32" cy="46" rx="20" ry="6" fill={light} />
          <path d="M16 44c0-12 7-24 16-24s16 12 16 24z" fill={t} />
          <path d="M24 28h16" />
        </>
      );
    case "battery":
      return (
        <>
          <rect x="14" y="22" width="36" height="26" rx="4" fill={t} />
          <rect x="22" y="16" width="20" height="6" rx="1" fill={light} />
          <path d="M20 40h4M28 40h4M36 40h4" />
        </>
      );
    case "hammer":
      return (
        <>
          <rect x="29" y="22" width="6" height="34" rx="2" fill={light} />
          <path d="M14 14h26l6 4v6H14z" fill={t} />
          <path d="M46 18c4 0 6 3 6 6" />
        </>
      );
    case "screwdriver":
      return (
        <>
          <rect x="26" y="8" width="12" height="22" rx="5" fill={t} />
          <path d="M32 30v20l-3 6h6l-3-6" />
          <path d="M29 14v10M35 14v10" />
        </>
      );
    case "wrench":
      return (
        <>
          <path d="M22 50l18-18" strokeWidth="7" stroke={t} />
          <path d="M38 14a10 10 0 1 0 12 12l-6-2-2-6z" fill={light} />
          <circle cx="19" cy="53" r="2" />
        </>
      );
    case "pliers":
      return (
        <>
          <path d="M28 8l4 22 4-22" fill={light} />
          <circle cx="32" cy="30" r="4" fill={light} />
          <path d="M30 33l-8 23h6l6-20M34 33l8 23h-6l-4-12" fill={t} />
        </>
      );
    case "tape":
      return (
        <>
          <rect x="12" y="16" width="34" height="34" rx="8" fill={t} />
          <circle cx="29" cy="33" r="7" fill={light} />
          <path d="M46 44h10v4H46" />
        </>
      );
    case "level":
      return (
        <>
          <rect x="6" y="26" width="52" height="12" rx="2" fill={t} />
          <rect x="26" y="28" width="12" height="8" rx="4" fill={light} />
          <path d="M32 28v8" />
        </>
      );
    case "square":
      return (
        <>
          <path d="M12 12v40h40z" fill={t} />
          <path d="M20 28v16h16z" fill={light} />
        </>
      );
    case "toolbox":
      return (
        <>
          <rect x="8" y="24" width="48" height="28" rx="3" fill={t} />
          <path d="M24 24v-6h16v6" />
          <path d="M8 34h48" />
          <rect x="28" y="31" width="8" height="6" rx="1" fill={light} />
        </>
      );
    case "bin":
      return (
        <>
          <path d="M12 22h40l-4 30H16z" fill={t} />
          <rect x="10" y="16" width="44" height="6" rx="2" fill={light} />
          <path d="M26 32h12" />
        </>
      );
    case "screws":
      return (
        <>
          <rect x="12" y="18" width="40" height="34" rx="3" fill={t} />
          <rect x="18" y="12" width="28" height="6" rx="1" fill={light} />
          <path d="M22 28h6M26 28v14l2 4 2-4V28M38 28h6M42 28v14l2 4" />
        </>
      );
    case "anchor":
      return (
        <>
          <path d="M26 10h12l-2 40-4 6-4-6z" fill={t} />
          <path d="M28 20h8M28 28h8M29 36h6" />
        </>
      );
    case "hinge":
      return (
        <>
          <rect x="10" y="14" width="20" height="36" rx="2" fill={t} />
          <rect x="34" y="14" width="20" height="36" rx="2" fill={light} />
          <rect x="29" y="12" width="6" height="40" rx="3" fill={light} />
          <circle cx="20" cy="24" r="2" />
          <circle cx="20" cy="40" r="2" />
          <circle cx="44" cy="24" r="2" />
          <circle cx="44" cy="40" r="2" />
        </>
      );
    case "latch":
      return (
        <>
          <rect x="8" y="24" width="30" height="16" rx="2" fill={t} />
          <rect x="38" y="28" width="18" height="8" rx="2" fill={light} />
          <path d="M22 24v-6h6v6" />
        </>
      );
    case "handle":
      return (
        <>
          <path d="M10 40V28h6v6h32v-6h6v12z" fill={t} />
        </>
      );
    case "hook":
      return (
        <>
          <rect x="24" y="8" width="16" height="12" rx="2" fill={light} />
          <path d="M32 20v18a10 10 0 0 1-20 0v-4" strokeWidth="5" stroke={t} />
        </>
      );
    case "bracket":
      return (
        <>
          <path d="M14 10h8v36h32v8H14z" fill={t} />
          <path d="M22 30l16 16" />
        </>
      );
    case "paintcan":
      return (
        <>
          <path d="M14 18h36v32a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill={light} />
          <rect x="14" y="28" width="36" height="16" fill={t} />
          <ellipse cx="32" cy="18" rx="18" ry="4" fill={light} />
          <path d="M14 18c0-10 36-10 36 0" />
        </>
      );
    case "brush":
      return (
        <>
          <rect x="28" y="6" width="8" height="22" rx="3" fill={light} />
          <rect x="22" y="28" width="20" height="8" fill={t} />
          <path d="M22 36h20l-2 18H24z" fill={t} />
        </>
      );
    case "roller":
      return (
        <>
          <rect x="10" y="12" width="40" height="14" rx="6" fill={t} />
          <path d="M50 19h6v14H32v8" />
          <rect x="29" y="41" width="6" height="16" rx="2" fill={light} />
        </>
      );
    case "putty":
      return (
        <>
          <path d="M18 34h28l4 20H14z" fill={light} />
          <rect x="26" y="8" width="12" height="26" rx="4" fill={t} />
        </>
      );
    case "masking":
      return (
        <>
          <circle cx="32" cy="32" r="20" fill={t} />
          <circle cx="32" cy="32" r="9" fill="var(--paper)" />
          <path d="M44 48l12 8" />
        </>
      );
    case "sandpaper":
      return (
        <>
          <rect x="14" y="14" width="34" height="40" rx="2" fill={light} transform="rotate(-8 31 34)" />
          <rect x="18" y="12" width="34" height="40" rx="2" fill={t} />
        </>
      );
    case "trowel":
      return (
        <>
          <path d="M32 6c10 6 12 18 0 30C20 24 22 12 32 6z" fill={t} />
          <path d="M32 36v6" />
          <rect x="28" y="42" width="8" height="16" rx="3" fill={light} />
        </>
      );
    case "shears":
      return (
        <>
          <path d="M30 8l2 22 6-20" fill={light} />
          <path d="M30 32l-10 24h6l7-20M34 32l10 24h-6l-5-14" fill={t} />
          <circle cx="32" cy="31" r="3" />
        </>
      );
    case "gloves":
      return (
        <>
          <path d="M20 56V30l-6-8 4-3 6 6V12a3 3 0 0 1 6 0v10V9a3 3 0 0 1 6 0v13-9a3 3 0 0 1 6 0v12-6a3 3 0 0 1 6 0v19c0 10-4 18-10 18z" fill={t} />
          <path d="M20 46h24" />
        </>
      );
    case "hose":
      return (
        <>
          <circle cx="30" cy="32" r="18" fill="none" strokeWidth="7" stroke={t} />
          <circle cx="30" cy="32" r="10" />
          <path d="M44 44l10 10" />
          <rect x="50" y="50" width="8" height="8" rx="2" fill={light} />
        </>
      );
    case "wateringcan":
      return (
        <>
          <path d="M16 24h26v28H16z" fill={t} />
          <path d="M42 30l14-12M54 14l4 6" />
          <path d="M16 30c-8 0-8 14 0 14" />
          <ellipse cx="29" cy="24" rx="13" ry="3" fill={light} />
        </>
      );
    case "sprinkler":
      return (
        <>
          <rect x="12" y="40" width="40" height="10" rx="3" fill={t} />
          <path d="M32 40V30" />
          <path d="M20 22l4 6M32 16v8M44 22l-4 6" />
        </>
      );
    case "pot":
      return (
        <>
          <path d="M14 22h36l-6 32H20z" fill={t} />
          <rect x="12" y="18" width="40" height="6" rx="2" fill={light} />
          <path d="M32 18c0-8 6-10 10-10M32 18c0-6-4-9-8-9" />
        </>
      );
    case "soilbag":
      return (
        <>
          <path d="M16 12h32l2 42H14z" fill={t} />
          <rect x="22" y="26" width="20" height="14" rx="2" fill={light} />
          <path d="M16 18h32" />
        </>
      );
    case "bulb":
      return (
        <>
          <path d="M32 8a16 16 0 0 1 9 29v5H23v-5A16 16 0 0 1 32 8z" fill={t} />
          <rect x="24" y="42" width="16" height="10" rx="2" fill={light} />
          <path d="M28 56h8" />
        </>
      );
    case "lamp":
      return (
        <>
          <path d="M20 12h24l8 20H12z" fill={t} />
          <path d="M32 32v18" />
          <rect x="20" y="50" width="24" height="6" rx="2" fill={light} />
        </>
      );
    case "shelf":
      return (
        <>
          <path d="M14 8v48M50 8v48" />
          <rect x="12" y="14" width="40" height="4" fill={t} />
          <rect x="12" y="30" width="40" height="4" fill={t} />
          <rect x="12" y="46" width="40" height="4" fill={t} />
          <rect x="18" y="20" width="10" height="10" fill={light} />
          <rect x="34" y="36" width="12" height="10" fill={light} />
        </>
      );
    case "spray":
      return (
        <>
          <path d="M22 26h20l2 30H20z" fill={t} />
          <path d="M26 26v-8h14l6 4h-8v4" fill={light} />
          <path d="M50 18h4M50 24h4" />
        </>
      );
    case "broom":
      return (
        <>
          <path d="M32 6v30" />
          <path d="M20 36h24l6 20H14z" fill={t} />
          <path d="M22 44v10M32 44v10M42 44v10" />
        </>
      );
    case "bucket":
      return (
        <>
          <path d="M14 22h36l-4 32H18z" fill={t} />
          <path d="M14 22c0-14 36-14 36 0" />
          <ellipse cx="32" cy="22" rx="18" ry="3" fill={light} />
        </>
      );
    case "faucet":
      return (
        <>
          <path d="M20 54V22a10 10 0 0 1 20 0v8" strokeWidth="6" stroke={t} />
          <rect x="12" y="52" width="40" height="6" rx="2" fill={light} />
          <path d="M14 30h12" />
          <path d="M40 36v4" />
        </>
      );
    case "showerhead":
      return (
        <>
          <path d="M8 12h22l10 10" strokeWidth="5" stroke={t} />
          <path d="M30 30l14-14 8 8-14 14z" fill={t} />
          <path d="M34 44l-4 4M40 46l-2 6M46 42l4 4" />
        </>
      );
    case "pipe":
      return (
        <>
          <rect x="6" y="26" width="34" height="12" fill={t} />
          <rect x="38" y="22" width="10" height="20" rx="2" fill={light} />
          <rect x="48" y="26" width="10" height="12" fill={t} />
        </>
      );
    case "valve":
      return (
        <>
          <rect x="8" y="30" width="48" height="12" rx="2" fill={t} />
          <rect x="24" y="24" width="16" height="24" rx="4" fill={light} />
          <path d="M32 24v-8h14" />
        </>
      );
    default:
      return <rect x="12" y="12" width="40" height="40" rx="4" fill={t} />;
  }
}

export default function ProductArt({ kind, tone, className, label }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes(kind, tone)}
    </svg>
  );
}
