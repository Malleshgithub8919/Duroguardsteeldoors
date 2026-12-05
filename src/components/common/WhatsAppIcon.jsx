const OUTER_RING_PATH =
  'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24z';

const HANDSET_PATH =
  'M16.56 14.07c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.16 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.17-.48-.29z';

export default function WhatsAppIcon({
  size = 18,
  variant = 'brand',
  className = '',
  ...props
}) {
  const isBrand = variant === 'brand';

  return (
    <svg
      aria-hidden="true"
      className={className || undefined}
      height={size}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {isBrand ? (
        <>
          <circle cx="12" cy="12" fill="#25D366" r="12" />
          <g transform="translate(2.64 2.64) scale(0.78)">
            <path d={OUTER_RING_PATH} fill="#FFFFFF" />
            <path d={HANDSET_PATH} fill="#FFFFFF" />
          </g>
        </>
      ) : (
        <>
          <path d={OUTER_RING_PATH} fill="currentColor" />
          <path d={HANDSET_PATH} fill="currentColor" />
        </>
      )}
    </svg>
  );
}
