const paths = {
  phone: "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.600.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  crew: "M4 21V9l8-6 8 6v12M9 21v-7h6v7",
  cabinet: "M4 3h16v18H4zM12 3v18M9 10v4M15 10v4",
  price: "M12 2l9 9-10 10-9-9V2zM7 7h.01",
  talk: "M4 4h16v12H10l-5 4v-4H4z",
  measure: "M2 8h20v8H2zM6 8v4M10 8v3M14 8v4M18 8v3",
  build: "M14 6l4 4M3 21l9-9M12 4l3-2 7 7-2 3-3-1-4-4z",
  close: "M5 5l14 14M19 5L5 19",
  pause: "M8 5v14M16 5v14",
  play: "M7 4l13 8-13 8z",
  down: "M6 9l6 6 6-6",
  check: "M4 12l5 5L20 6",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
};

export function Icon({ name, className = "size-5" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
