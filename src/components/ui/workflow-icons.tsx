import { siGmail, siHubspot, siClaude, siInstagram, siRss, siReddit, siMedium, siDiscord, siFacebook, siX, siJira, siIntercom, siGooglecalendar } from "simple-icons";

export type NodeIconId =
  | "gmail"
  | "hubspot"
  | "claude"
  | "instagram"
  | "slack"
  | "linkedin"
  | "search"
  | "chat"
  | "knowledge"
  | "check"
  | "globe"
  | "chart"
  | "report"
  | "bulb"
  | "envelope"
  | "extract"
  | "database"
  | "question"
  | "decision"
  | "person"
  | "rss"
  | "reddit"
  | "medium"
  | "discord"
  | "facebook"
  | "x"
  | "bolt"
  | "shield"
  | "jira"
  | "intercom"
  | "calendar"
  | "schedule"
  | "layout";

// Official brand marks (via simple-icons, MIT-licensed) for tools that are named
// as specific real products. Shown at their real brand colour — this only
// signals "NegiFlow can connect to this tool," not a partnership or endorsement.
// LinkedIn, OpenAI and Slack have no mark in this version of simple-icons (each
// was pulled from the package) — those fall through to hand-drawn glyphs below
// instead of a fabricated substitute logo.
const BRAND_ICONS: Partial<Record<NodeIconId, { path: string; hex: string; forceInk?: boolean }>> = {
  gmail: { path: siGmail.path, hex: siGmail.hex },
  hubspot: { path: siHubspot.path, hex: siHubspot.hex },
  claude: { path: siClaude.path, hex: siClaude.hex },
  instagram: { path: siInstagram.path, hex: siInstagram.hex },
  rss: { path: siRss.path, hex: siRss.hex },
  reddit: { path: siReddit.path, hex: siReddit.hex },
  discord: { path: siDiscord.path, hex: siDiscord.hex },
  facebook: { path: siFacebook.path, hex: siFacebook.hex },
  // Medium's and X's marks are pure black — their own dark-mode usage renders
  // them in white/ink rather than literal brand-black, so we do the same
  // rather than showing an invisible black glyph on a dark card.
  medium: { path: siMedium.path, hex: siMedium.hex, forceInk: true },
  x: { path: siX.path, hex: siX.hex, forceInk: true },
  jira: { path: siJira.path, hex: siJira.hex },
  intercom: { path: siIntercom.path, hex: siIntercom.hex },
  calendar: { path: siGooglecalendar.path, hex: siGooglecalendar.hex },
};

export function NodeIcon({
  id,
  active,
  className,
}: {
  id: NodeIconId;
  active: boolean;
  className?: string;
}) {
  const brand = BRAND_ICONS[id];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" className={className} style={{ opacity: active ? 1 : 0.65, transition: "opacity 0.4s ease" }}>
        <path d={brand.path} fill={brand.forceInk ? "var(--ink)" : `#${brand.hex}`} />
      </svg>
    );
  }

  // no accurate official asset available (or not a specific branded product) —
  // kept as a restrained generic glyph in the same visual language throughout
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const cls = active ? `${className} text-ink` : `${className} text-ink-3`;

  switch (id) {
    case "slack":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V16H6a2 2 0 0 1-2-2z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10v6.5M7.5 7.2v.1M12 16.5v-4a2.3 2.3 0 0 1 4.5 0v4M12 12.5v4" />
        </svg>
      );
    case "schedule":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3M8 13.5h2M14 13.5h2M8 16.5h2" />
        </svg>
      );
    case "search":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5L20 20" />
        </svg>
      );
    case "chat":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V16H6a2 2 0 0 1-2-2z" />
          <path d="M8.5 8.5h7M8.5 11.5h4.5" />
        </svg>
      );
    case "knowledge":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M7.5 9h9M7.5 13h9M7.5 17h5.5" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8.5 12.3l2.4 2.4 4.8-5" />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17M12 3.5c2.5 2.4 3.8 5.2 3.8 8.5s-1.3 6.1-3.8 8.5c-2.5-2.4-3.8-5.2-3.8-8.5s1.3-6.1 3.8-8.5Z" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        </svg>
      );
    case "report":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M8.5 8h7M8.5 11.5h7M8.5 15h4.5" />
        </svg>
      );
    case "bulb":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <path d="M9 18h6M10 21h4M8 14a4.5 4.5 0 1 1 8 0c0 1.6-.8 2.4-1.5 3.1-.5.5-.5.9-.5.9H10s0-.4-.5-.9C8.8 16.4 8 15.6 8 14Z" />
        </svg>
      );
    case "envelope":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M4 6.5L12 12l8-5.5" />
        </svg>
      );
    case "extract":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <rect x="5" y="3" width="12" height="16" rx="2" />
          <path d="M8.5 8h5M8.5 11.5h5M16 16l4.5 4.5M20.5 16v4.5H16" />
        </svg>
      );
    case "database":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
          <path d="M4.5 5.5V18c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V5.5M4.5 11.75c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" />
        </svg>
      );
    case "question":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V16H6a2 2 0 0 1-2-2z" />
          <path d="M10.3 9.2a1.8 1.8 0 1 1 2.9 1.4c-.7.5-1.2.9-1.2 1.7" />
          <circle cx="12" cy="14.6" r="0.15" fill="currentColor" stroke="none" />
        </svg>
      );
    case "decision":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <path d="M12 3L21 12L12 21L3 12Z" />
          <path d="M9 12h6" />
        </svg>
      );
    case "person":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <circle cx="12" cy="8" r="3.6" />
          <path d="M4.5 20c1-4 4-6 7.5-6s6.5 2 7.5 6" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <path d="M13 3L5 13.5h5.5L11 21l8-10.5h-5.5L13 3Z" strokeLinejoin="round" />
        </svg>
      );
    case "layout":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <rect x="3.5" y="4" width="17" height="16" rx="1.5" />
          <path d="M3.5 9.5h17M9 9.5V20" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className={cls} {...common}>
          <path d="M12 3.5l7 2.6v5.4c0 4.5-2.9 7.7-7 9-4.1-1.3-7-4.5-7-9V6.1l7-2.6Z" strokeLinejoin="round" />
          <path d="M9 12.2l2 2 4-4.2" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}
