import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';

/**
 * UN SDG 16 Emblem: White dove carrying an olive branch perched on a gavel.
 */
export function Sdg16DoveGavelEmblem({ className = 'w-48 h-44' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Olive branch */}
      <path
        d="M158 64C165 44 176 26 186 12"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <ellipse cx="164" cy="36" rx="5.5" ry="10" transform="rotate(-24 164 36)" fill="#FFFFFF" />
      <ellipse cx="177" cy="40" rx="5.5" ry="10" transform="rotate(30 177 40)" fill="#FFFFFF" />
      <ellipse cx="172" cy="22" rx="5" ry="9" transform="rotate(-18 172 22)" fill="#FFFFFF" />
      <ellipse cx="184" cy="26" rx="5" ry="9" transform="rotate(28 184 26)" fill="#FFFFFF" />
      <ellipse cx="187" cy="12" rx="4.5" ry="8" transform="rotate(14 187 12)" fill="#FFFFFF" />

      {/* Dove silhouette */}
      <path
        d="M42 48C56 54 78 62 96 76C92 58 84 42 74 30C96 36 116 54 126 76C132 62 142 54 152 54C162 54 168 62 170 66L179 68L170 74C166 96 148 118 118 124C94 129 70 124 44 128C32 130 22 126 16 118C32 114 48 106 58 96C42 90 30 74 28 52C32 48 37 46 42 48Z"
        fill="#FFFFFF"
      />

      {/* Dove legs standing on gavel handle */}
      <rect x="92" y="121" width="4.5" height="22" fill="#FFFFFF" />
      <rect x="103" y="121" width="4.5" height="22" fill="#FFFFFF" />

      {/* Horizontal Gavel */}
      <rect x="20" y="143" width="12" height="16" rx="5" fill="#FFFFFF" />
      <rect x="34" y="145" width="114" height="12" rx="4" fill="#FFFFFF" />
      <rect x="142" y="128" width="44" height="46" rx="4" fill="#FFFFFF" />
      <rect x="136" y="120" width="56" height="10" rx="5" fill="#FFFFFF" />
      <rect x="136" y="172" width="56" height="10" rx="5" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Flying Blue Dove with Olive Branch (used on Login, Sign-up, and Header).
 */
export function FlyingDoveEmblem({
  className = 'w-24 h-24',
  tone = 'blue',
}: {
  className?: string;
  tone?: 'blue' | 'white' | 'soft';
}) {
  const bodyFill =
    tone === 'white' ? '#FFFFFF' : tone === 'soft' ? 'rgba(255,255,255,0.45)' : '#00689D';
  const leafFill =
    tone === 'white' ? '#E2E8F0' : tone === 'soft' ? 'rgba(134, 239, 172, 0.7)' : '#5D9B37';

  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Olive twig */}
      <path
        d="M84 44C91 34 98 24 104 14"
        stroke={leafFill}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse cx="90" cy="26" rx="3.2" ry="6" transform="rotate(-24 90 26)" fill={leafFill} />
      <ellipse cx="99" cy="29" rx="3.2" ry="6" transform="rotate(30 99 29)" fill={leafFill} />
      <ellipse cx="97" cy="17" rx="3" ry="5.5" transform="rotate(-10 97 17)" fill={leafFill} />
      <ellipse cx="105" cy="20" rx="3" ry="5.5" transform="rotate(30 105 20)" fill={leafFill} />

      {/* Dove wings and body */}
      <path
        d="M24 22C36 28 48 38 56 50C54 34 48 20 42 10C56 16 68 30 74 48C78 40 84 36 90 36C96 36 100 41 102 44L107 46L101 50C98 66 86 82 65 86C48 89 32 85 16 88C10 89 5 85 2 79C14 76 26 70 34 62C22 57 14 45 14 27C16 23 20 20 24 22Z"
        fill={bodyFill}
      />
    </svg>
  );
}

/**
 * Compact Brand Icon used in desktop rail and navigation.
 */
export function BrandEmblem({ size = 40, inverse = false }: { size?: number; inverse?: boolean }) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-2xl flex items-center justify-center shrink-0 ${
        inverse ? 'bg-white text-[#00689D]' : 'bg-[#00689D] text-white'
      }`}
    >
      <FlyingDoveEmblem
        className="w-3/4 h-3/4"
        tone={inverse ? 'blue' : 'white'}
      />
    </div>
  );
}

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = 'Justice Connect',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-gradient-to-br from-[#00689D] via-[#005582] to-slate-900 flex flex-col items-center justify-center p-6 text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="w-8 h-8 mb-2 opacity-90" />
        <span className="text-xs font-medium tracking-wide opacity-90 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
