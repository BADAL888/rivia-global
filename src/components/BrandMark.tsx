import { assetUrl } from '../lib/asset';
interface BrandMarkProps {
  className?: string;
  variant?: 'full' | 'mark';
  alt?: string;
}

export function BrandMark({
  className = 'h-11 w-auto',
  variant = 'full',
  alt = 'Rivia Global',
}: BrandMarkProps) {
  const src =
    variant === 'mark' ? '/images/rivia-logo-mark.png' : '/images/rivia-logo.png';

  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      decoding="async"
      className={`${className} object-contain mix-blend-multiply select-none`}
    />
  );
}
