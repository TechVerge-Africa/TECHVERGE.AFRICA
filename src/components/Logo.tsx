import Image from 'next/image';

/**
 * Brand lock-up: the TV mark paired with the "TECHVERGE AFRICA" wordmark.
 * `tone="dark"` is for light grounds; `tone="light"` uses white wordmark lettering for navy grounds.
 */
const LOGO_RATIO = 911 / 282; // width / height of /images/logo.png

type LogoProps = {
  /** Base size in px. Minimum 24 px on screens. */
  size?: number;
  /** 'dark' text on light grounds, 'light' text on navy. */
  tone?: 'dark' | 'light';
  priority?: boolean;
};

export default function Logo({ size = 32, tone = 'dark', priority = false }: LogoProps) {
  const height = Math.round(Math.max(size, 24) * 1.35);
  const width = Math.round(height * LOGO_RATIO);
  const src = tone === 'light' ? '/images/logo-light.png' : '/images/logo.png';

  return (
    <Image
      src={src}
      alt=""
      width={width}
      height={height}
      priority={priority}
      className="shrink-0 h-auto"
    />
  );
}
