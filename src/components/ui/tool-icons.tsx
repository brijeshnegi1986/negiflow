import { siN8n, siZapier, siMake, siNotion, siAirtable, siGooglesheets, siGmail, siHubspot, siClaude, siAsana, siTrello, siGooglecalendar } from "simple-icons";

export type ToolId =
  | "n8n"
  | "zapier"
  | "make"
  | "notion"
  | "airtable"
  | "sheets"
  | "gmail"
  | "hubspot"
  | "claude"
  | "asana"
  | "trello"
  | "calendar";

export const TOOLS: { id: ToolId; label: string }[] = [
  { id: "gmail", label: "Gmail" },
  { id: "calendar", label: "Google Calendar" },
  { id: "sheets", label: "Google Sheets" },
  { id: "hubspot", label: "HubSpot" },
  { id: "notion", label: "Notion" },
  { id: "airtable", label: "Airtable" },
  { id: "asana", label: "Asana" },
  { id: "trello", label: "Trello" },
  { id: "zapier", label: "Zapier" },
  { id: "make", label: "Make" },
  { id: "n8n", label: "n8n" },
  { id: "claude", label: "Claude" },
];

// Real brand marks only (via simple-icons, MIT-licensed) — shown at their
// correct brand colour purely to signal "NegiFlow can connect to this
// tool," not a partnership or endorsement.
const BRAND_ICONS: Record<ToolId, { path: string; hex: string }> = {
  n8n: { path: siN8n.path, hex: siN8n.hex },
  zapier: { path: siZapier.path, hex: siZapier.hex },
  make: { path: siMake.path, hex: siMake.hex },
  notion: { path: siNotion.path, hex: siNotion.hex },
  airtable: { path: siAirtable.path, hex: siAirtable.hex },
  sheets: { path: siGooglesheets.path, hex: siGooglesheets.hex },
  gmail: { path: siGmail.path, hex: siGmail.hex },
  hubspot: { path: siHubspot.path, hex: siHubspot.hex },
  claude: { path: siClaude.path, hex: siClaude.hex },
  asana: { path: siAsana.path, hex: siAsana.hex },
  trello: { path: siTrello.path, hex: siTrello.hex },
  calendar: { path: siGooglecalendar.path, hex: siGooglecalendar.hex },
};

export function ToolIcon({ id, className }: { id: ToolId; className?: string }) {
  const brand = BRAND_ICONS[id];
  const isBlackMark = brand.hex.toUpperCase() === "000000";
  return (
    <svg viewBox="0 0 24 24" className={className}>
      {isBlackMark && <rect x="0" y="0" width="24" height="24" rx="5" fill="#ffffff" />}
      <path d={brand.path} fill={isBlackMark ? "#000000" : `#${brand.hex}`} />
    </svg>
  );
}
