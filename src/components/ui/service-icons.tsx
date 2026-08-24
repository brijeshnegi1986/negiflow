import type { SVGProps } from "react";

const shared: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 28 28",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": "true",
};

export function IconWorkflow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...shared} {...props}>
      <path
        d="M14 5A9 9 0 1 1 6.2 9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6.2 9.5L2.8 9.9M6.2 9.5L4.9 12.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="5" r="1.9" className="fill-amber" />
      <circle cx="23" cy="14" r="1.7" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="14" cy="23" r="1.7" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function IconAgent(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...shared} {...props}>
      <circle cx="14" cy="15" r="8" stroke="currentColor" strokeWidth="1.3" strokeDasharray="1 4.2" />
      <line x1="14" y1="15" x2="14" y2="6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="14" cy="15" r="3.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="14" cy="6" r="2" className="fill-amber" />
    </svg>
  );
}

export function IconChain(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...shared} {...props}>
      <circle cx="4.5" cy="14" r="2" stroke="currentColor" strokeWidth="1.4" />
      <line x1="6.7" y1="14" x2="11" y2="14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="13.2" cy="14" r="2" stroke="currentColor" strokeWidth="1.4" />
      <line x1="15.4" y1="14" x2="18.3" y2="14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="20.5" cy="14" r="2.1" className="fill-amber" />
      <path
        d="M22.4 14C25 14 25 8 25 8M22.4 14C25 14 25 20 25 20"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="25" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="25" cy="20" r="1.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function IconTools(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...shared} {...props}>
      <path d="M14 5L23 20H5L14 5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="14" cy="5" r="2" className="fill-amber" />
      <circle cx="23" cy="20" r="2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="5" cy="20" r="2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
