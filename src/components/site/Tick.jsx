export default function Tick({ className = "" }) {
  return (
    <span className={`tick ${className}`} aria-hidden="true">
      <span className="tick-fill" />
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
        <path className="tick-path" d="M5.5 12.8 10 17.2 18.8 6.8" pathLength="1" />
      </svg>
    </span>
  );
}
