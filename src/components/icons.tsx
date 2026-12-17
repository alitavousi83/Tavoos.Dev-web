import type { SVGProps } from "react";
import {
  siInstagram,
  siTelegram,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";
import type { SocialId } from "../config/site";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ArrowUpRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <g {...stroke}>
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </g>
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <g {...stroke}>
        <path d="M12 20V5" />
        <path d="m6 11 6-6 6 6" />
      </g>
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <g {...stroke}>
        <path d="M12 4v15" />
        <path d="m6 13 6 6 6-6" />
      </g>
    </svg>
  );
}

export function Spark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M12 0c.7 6.9 5.1 11.3 12 12-6.9.7-11.3 5.1-12 12-.7-6.9-5.1-11.3-12-12C6.9 11.3 11.3 6.9 12 0Z"
      />
    </svg>
  );
}

export function Asterisk(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={1.7}>
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
      </g>
    </svg>
  );
}

const interestPaths = {
  ai: (
    <>
      <path d="M16 2.5c.7 7.4 5.6 12.3 13 13-7.4.7-12.3 5.6-13 13-.7-7.4-5.6-12.3-13-13 7.4-.7 12.3-5.6 13-13Z" />
      <circle cx="26.5" cy="26.5" r="2.1" />
      <path d="m16 16 9.4 9.4" />
    </>
  ),
  code: (
    <>
      <path d="m11 9-7 7 7 7M21 9l7 7-7 7" />
      <path d="M18.5 5 13 27" />
    </>
  ),
  design: (
    <>
      <rect x="3" y="5" width="26" height="22" rx="1.5" />
      <path d="M3 11h26M9 17h5M9 21h9" />
      <circle cx="24.5" cy="17.5" r="2.2" />
    </>
  ),
  product: (
    <>
      <path d="M16 3 28 9.5v13L16 29 4 22.5v-13L16 3Z" />
      <path d="m4 9.5 12 6.5 12-6.5M16 16v13" />
    </>
  ),
};

export function InterestIcon({
  name,
  ...props
}: IconProps & { name: keyof typeof interestPaths }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <g {...stroke}>{interestPaths[name]}</g>
    </svg>
  );
}

const socialIcons: Record<SocialId, SimpleIcon> = {
  instagram: siInstagram,
  youtube: siYoutube,
  telegram: siTelegram,
};

export function SocialGlyph({
  id,
  ...props
}: IconProps & { id: SocialId }) {
  const icon = socialIcons[id];
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={icon.title} {...props}>
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}
