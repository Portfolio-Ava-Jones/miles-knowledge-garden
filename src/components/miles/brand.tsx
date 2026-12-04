export function MilesMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 25V7L16 18 28 7v18M10 25V17M22 25V17"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
