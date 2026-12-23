interface ProjectPlaceholderProps {
  label: string;
  aspect?: string;
  className?: string;
}

/**
 * Quiet, museum-grade neutral placeholder ready to be replaced
 * with real project photography & deliverables one project at a time.
 */
export function ProjectPlaceholder({
  label,
  aspect = 'aspect-[16/10]',
  className = ''
}: ProjectPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${label} placeholder`}
      className={`w-full ${aspect} bg-[#EAE3D5] border border-[#201C2B]/10 flex items-center justify-center p-6 select-none ${className}`}
    >
      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#201C2B]/45 text-center">
        {label}
      </span>
    </div>
  );
}
