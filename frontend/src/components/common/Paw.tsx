type PawProps = { className?: string; small?: boolean };

export function Paw({ className = "", small = false }: { className?: string; small?: boolean }) {
  return (
    <svg className={className} width={small ? 34 : 48} height={small ? 34 : 48} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      <ellipse cx="24" cy="30" rx="11" ry="9" />
      <ellipse cx="10.5" cy="21" rx="5.5" ry="7" transform="rotate(-24 10.5 21)" />
      <ellipse cx="20" cy="12" rx="5.5" ry="7" transform="rotate(-7 20 12)" />
      <ellipse cx="30" cy="12" rx="5.5" ry="7" transform="rotate(7 30 12)" />
      <ellipse cx="39" cy="21" rx="5.5" ry="7" transform="rotate(24 39 21)" />
    </svg>
  );
}

