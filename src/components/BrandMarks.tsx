import { assetUrl } from '../utils/assetUrl';

export function ESMonogram({
  className = 'w-9 h-9',
  color = '#901F3B'
}: {
  className?: string;
  color?: string;
}) {
  const isLight = color.toLowerCase() === '#f7f2e8';

  return (
    <span
      className={`inline-flex items-center justify-center border-[1.5px] p-[4px] shrink-0 ${className}`}
      style={{ borderColor: color }}
    >
      <img
        src={assetUrl(
          isLight
            ? '/assets/portfolio/es_logo_light.png'
            : '/assets/portfolio/es_logo_clean.png'
        )}
        alt="ES Monogram"
        className="w-full h-full object-contain block select-none"
        draggable={false}
      />
    </span>
  );
}
