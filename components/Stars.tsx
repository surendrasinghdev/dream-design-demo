const star = "M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z";

export function Stars({ rating = 5, className = "h-6" }: { rating?: number; className?: string }) {
  return (
    <svg viewBox="0 0 104 20" className={`w-auto shrink-0 ${className}`} role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${i * 21})`}>
          <path d={star} className="fill-current opacity-25" />
          <path d={star} className="fill-leaf" style={{ clipPath: `inset(0 ${(1 - Math.min(1, Math.max(0, rating - i))) * 100}% 0 0)` }} />
        </g>
      ))}
    </svg>
  );
}
