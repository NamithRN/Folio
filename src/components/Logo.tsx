export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="18" fill="#111111" />
      <path d="M21 47V17h23v7.5H29.5v5.2H41v7.3H29.5V47z" fill="#fff" />
      <circle cx="46.5" cy="44.5" r="5" fill="#ff5a2c" />
    </svg>
  );
}

export function Logo({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      <span className="text-[19px] font-semibold tracking-tight">Folio</span>
    </span>
  );
}
