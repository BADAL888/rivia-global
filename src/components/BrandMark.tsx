interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-6 w-6' }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
      <path
        d="M18 6C14 11.5 12.5 17 12.5 21.5C12.5 25.6421 14.9624 29 18 29C21.0376 29 23.5 25.6421 23.5 21.5C23.5 17 22 11.5 18 6Z"
        stroke="#F3EFE6"
        strokeWidth="1.6"
      />
      <path
        d="M12.5 23C8.5 21.2 6.2 17.8 5.5 13.5C9.4 14.2 12.5 16.3 14.2 19.3"
        stroke="#B9A2EF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M23.5 23C27.5 21.2 29.8 17.8 30.5 13.5C26.6 14.2 23.5 16.3 21.8 19.3"
        stroke="#B9A2EF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="18" cy="21" r="2.2" fill="#D8DF9C" />
    </svg>
  );
}
