const base = { width: 34, height: 34, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const IconeMateriais = () => (
  <svg {...base}>
    <rect x="4" y="6" width="6" height="21" rx="1" />
    <rect x="10" y="6" width="6" height="21" rx="1" />
    <path d="M17 7.5l5.2-1.6 5 19.6-5.3 1.5z" />
    <path d="M4 10h6M10 10h6M4 23h6M10 23h6" />
  </svg>
);

export const IconeRiscos = () => (
  <svg {...base}>
    <path d="M16 4a8 8 0 0 0-4.6 14.6c.8.6 1.3 1.5 1.3 2.5V23h6.6v-1.9c0-1 .5-1.9 1.3-2.5A8 8 0 0 0 16 4z" />
    <path d="M13 27h6M13.5 17l2.5-4 2.5 4M16 13v10" />
  </svg>
);

export const IconeQuestoes = () => (
  <svg {...base}>
    <path d="M18 3L7 18h8l-2 11 12-16h-8z" />
  </svg>
);

export const IconeArtefatos = () => (
  <svg {...base}>
    <rect x="3" y="13" width="5" height="5" rx="1" />
    <rect x="21" y="4" width="7" height="6" rx="1" />
    <rect x="21" y="21" width="7" height="6" rx="1" />
    <rect x="14" y="13" width="5" height="5" rx="1" />
    <path d="M8 15.5h6M16.5 13V7h4.5M16.5 18v6h4.5" />
  </svg>
);

export const IconeBusca = () => (
  <svg width="34" height="34" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="14" cy="14" r="9" />
    <path d="M21 21l6 6" />
  </svg>
);

export const IconeChevron = () => (
  <svg width="26" height="16" viewBox="0 0 26 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 3l11 10L24 3" />
  </svg>
);
