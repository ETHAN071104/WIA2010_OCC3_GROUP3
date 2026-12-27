import React, { createContext, useContext } from 'react';
import { useReducedMotion } from 'framer-motion';
import { DECK_CONFIG } from '../data/deckData';

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_DRAW: [number, number, number, number] = [0.65, 0, 0.35, 1];

export interface SlideAnimationContextValue {
  active: boolean;
  isStatic: boolean;
  runKey: number;
}

export const SlideAnimationContext = createContext<SlideAnimationContextValue>({
  active: true,
  isStatic: false,
  runKey: 0,
});

export function useSlideAnimation() {
  const ctx = useContext(SlideAnimationContext);
  const reduced = useReducedMotion();
  const isStatic = ctx.isStatic || Boolean(reduced);
  return {
    active: ctx.active,
    isStatic,
    runKey: ctx.runKey,
  };
}

interface RevealProps {
  children: React.ReactNode;
  i?: number;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Eye-comfort instant visibility: eliminates low-opacity fades and distracting
 * staggered motion so sensitive eyes can read every heading and takeaway immediately.
 */
export function Reveal({ children, className = '' }: RevealProps) {
  return (
    <div data-reveal="" className={className}>
      {children}
    </div>
  );
}

interface CountUpProps {
  value: string;
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * Eye-comfort steady numeral display: eliminates rolling number flicker so
 * figures are immediately readable at full contrast from the back row.
 */
export function CountUp({ value, className = '' }: CountUpProps) {
  return (
    <span className={`tabular ${className}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {value}
    </span>
  );
}

/** Pure, refined Bauhaus Triad mark (Red Circle + Ochre Triangle + Cobalt Square) */
export function BauhausTriad({
  size = 10,
  onBlue = false,
}: {
  size?: number;
  onBlue?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 select-none shrink-0" aria-hidden="true">
      <span
        className="block rounded-full bg-bauhaus-red"
        style={{ width: size, height: size }}
      />
      <svg
        width={size + 2}
        height={size}
        viewBox="0 0 16 14"
        fill="none"
        className="block"
      >
        <polygon points="8,0 16,14 0,14" fill="rgb(var(--bauhaus-yellow))" />
      </svg>
      <span
        className={`block rounded-[1px] ${
          onBlue ? 'bg-bauhaus-cream' : 'bg-bauhaus-blue'
        }`}
        style={{ width: size, height: size }}
      />
    </span>
  );
}

export function Wordmark({
  dark = false,
  onBlue = false,
  className = '',
}: {
  dark?: boolean;
  onBlue?: boolean;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BauhausTriad size={10} onBlue={onBlue} />
      <span
        className={`mono text-[12.5px] font-bold uppercase tracking-[0.14em] leading-none ${
          dark ? 'text-bauhaus-cream/90' : 'text-bauhaus-black/85'
        }`}
      >
        {DECK_CONFIG.company}
      </span>
    </div>
  );
}

interface SlideShellProps {
  num?: string;
  eyebrow?: string;
  /** Unified top-left slide title anchored at the exact same vertical position on every slide */
  title?: React.ReactNode;
  /** Optional concise right-aligned tag next to the unified title (e.g., severity badge) */
  titleRight?: React.ReactNode;
  variant?: 'cream' | 'dark' | 'blue';
  topSlot?: React.ReactNode;
  bottomSlot?: React.ReactNode;
  footnote?: string;
  background?: React.ReactNode;
  children: React.ReactNode;
}

export function SlideShell({
  num,
  eyebrow,
  title,
  titleRight,
  variant = 'cream',
  topSlot,
  bottomSlot,
  footnote,
  background,
  children,
}: SlideShellProps) {
  const isDark = variant === 'dark' || variant === 'blue';
  const bgClass =
    variant === 'dark'
      ? 'bg-bauhaus-black text-bauhaus-cream'
      : variant === 'blue'
        ? 'bg-bauhaus-blue text-bauhaus-cream'
        : 'bg-bauhaus-cream text-bauhaus-black';

  return (
    <div className={`relative h-full w-full overflow-hidden ${bgClass}`}>
      {background}
      <div className="slide-scroll relative z-10 px-8 pb-[54px] pt-5 @3xl:px-[64px] @3xl:pb-[52px] @3xl:pt-7">
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col">
          {/* Consistent Top Eyebrow Bar */}
          <div
            className={`flex items-center justify-between gap-4 border-b pb-2.5 ${
              isDark ? 'border-bauhaus-cream/15' : 'border-bauhaus-black/15'
            }`}
          >
            {topSlot ?? (
              <>
                <p
                  className={`eyebrow m-0 flex items-center gap-2.5 ${
                    isDark ? '!text-bauhaus-cream/90' : '!text-bauhaus-black/80'
                  }`}
                >
                  <span
                    className={`inline-block h-2.5 w-2.5 rounded-full ${
                      variant === 'blue' ? 'bg-bauhaus-yellow' : 'bg-bauhaus-red'
                    }`}
                  />
                  <span
                    className={
                      isDark
                        ? 'text-bauhaus-cream font-extrabold'
                        : 'text-bauhaus-black font-extrabold'
                    }
                  >
                    {num}
                  </span>
                  <span>{eyebrow}</span>
                </p>
                <Wordmark dark={isDark} onBlue={variant === 'blue'} />
              </>
            )}
          </div>

          {/* Unified Top-Left Title Anchor — Identical Position Across Every Content Slide */}
          {title && (
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
              <h2
                className={`swiss-title m-0 ${
                  isDark ? 'text-bauhaus-cream' : 'text-bauhaus-black'
                }`}
              >
                {title}
              </h2>
              {titleRight && <div className="shrink-0">{titleRight}</div>}
            </div>
          )}

          {/* Spacious Body Stage */}
          <div className="my-auto py-3">
            <div className="slide-grid">{children}</div>
          </div>

          {/* Small Source-Only Footnote */}
          {bottomSlot ??
            (footnote ? (
              <p
                className={`footnote m-0 ${
                  isDark ? '!text-bauhaus-cream/65' : '!text-bauhaus-black/60'
                }`}
              >
                {footnote}
              </p>
            ) : (
              <div className="h-[6px]" aria-hidden="true" />
            ))}
        </div>
      </div>
    </div>
  );
}
