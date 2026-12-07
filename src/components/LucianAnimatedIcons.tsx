import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/** Stateful Heart icon with gentle pop & gold halo ring (Lucian Icons style) */
export const LucianHeartIcon: React.FC<IconProps & { active?: boolean }> = ({
  size = 16,
  active = false,
  className = '',
}) => (
  <span className={`lucian-icon-heart relative inline-flex items-center justify-center ${active ? 'is-active' : ''} ${className}`}>
    <span className="lucian-icon-heart__ring" aria-hidden="true" />
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={active ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  </span>
);

/** Stateful Copy -> Stroke-Drawn Checkmark icon */
export const LucianCopyCheckIcon: React.FC<IconProps & { copied?: boolean }> = ({
  size = 15,
  copied = false,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {copied ? (
      <path className="lucian-check-path text-emerald-600" d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth={2.5} />
    ) : (
      <>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </>
    )}
  </svg>
);

/** Stateful Download -> Stroke-Drawn Checkmark icon */
export const LucianDownloadCheckIcon: React.FC<IconProps & { downloaded?: boolean }> = ({
  size = 15,
  downloaded = false,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {downloaded ? (
      <path className="lucian-check-path" d="M5 13l4 4L19 7" strokeWidth={2.5} />
    ) : (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </>
    )}
  </svg>
);

/** Stateful 3-bar Equalizer icon for Podcast / Audio playback */
export const LucianEqualizerIcon: React.FC<IconProps & { playing?: boolean }> = ({
  size = 16,
  playing = false,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`${playing ? 'lucian-eq-playing' : ''} ${className}`}
    aria-hidden="true"
  >
    <rect className="lucian-eq-1" x="4" y="10" width="3.5" height="10" rx="1.75" />
    <rect className="lucian-eq-2" x="10.25" y="6" width="3.5" height="14" rx="1.75" />
    <rect className="lucian-eq-3" x="16.5" y="12" width="3.5" height="8" rx="1.75" />
  </svg>
);

/** Warm Heritage Shimmer Skeleton Card for News & Media grids */
export const LucianSkeletonGrid: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" aria-busy="true" aria-label="Đang tải tư liệu">
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="rounded-2xl border border-amber-200/70 bg-white overflow-hidden shadow-xs p-4 space-y-3"
      >
        <div className="h-44 w-full rounded-xl hcm-shimmer" />
        <div className="flex items-center gap-2">
          <div className="h-4 w-20 rounded-full hcm-shimmer" />
          <div className="h-4 w-24 rounded-full hcm-shimmer" />
        </div>
        <div className="h-5 w-11/12 rounded-md hcm-shimmer" />
        <div className="h-4 w-full rounded-md hcm-shimmer" />
        <div className="h-4 w-3/4 rounded-md hcm-shimmer" />
      </div>
    ))}
  </div>
);
