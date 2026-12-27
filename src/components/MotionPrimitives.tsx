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

/** Eye-comfort instant crisp display — zero low-opacity stutter */
export function Reveal({ children, className = '' }: RevealProps) {
  return (
    <div data-reveal="" className={className}>
      {children}
    </div>
  );
}

interface CountUpProps {
  value: string;
  className?: string;
}

/** Steady, non-flickering numeral display for sensitive eyesight */
export function CountUp({ value, className = '' }: CountUpProps) {
  return (
    <span className={`tabular ${className}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {value}
    </span>
  );
}

/** Refined Bauhaus Triad emblem (Red Circle + Yellow Triangle + Cobalt Square) */
export function BauhausTriad({ size = 10 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 select-none shrink-0" aria-hidden="true">
      <span
        className="block rounded-full bg-bauhaus-red"
        style={{ width: size, height: size }}
      />
      <svg width={size + 2} height={size} viewBox="0 0 16 14" fill="none" className="block">
        <polygon points="8,0 16,14 0,14" fill="rgb(var(--bauhaus-yellow))" />
      </svg>
      <span
        className="block rounded-[1px] bg-bauhaus-blue"
        style={{ width: size, height: size }}
      />
    </span>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BauhausTriad size={10} />
      <span className="mono text-[12.5px] font-bold uppercase tracking-[0.14em] leading-none text-bauhaus-black/85">
        {DECK_CONFIG.company}
      </span>
    </div>
  );
}

interface SlideShellProps {
  num?: string;
  eyebrow?: string;
  /** Unified top-level title anchored consistently on every slide */
  title?: React.ReactNode;
  titleAlign?: 'left' | 'right';
  titleRight?: React.ReactNode;
  topSlot?: React.ReactNode;
  background?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * 100% consistent warm archival Bauhaus gradient canvas across ALL slides —
 * zero sudden dark/light background shocks and zero bottom-left source bloatware.
 */
export function SlideShell({
  num,
  eyebrow,
  title,
  titleAlign = 'left',
  titleRight,
  topSlot,
  background,
  children,
}: SlideShellProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bauhaus-canvas text-bauhaus-black">
      {background}
      <div className="slide-scroll relative z-10 px-8 pb-[52px] pt-5 @3xl:px-[64px] @3xl:pb-[50px] @3xl:pt-7">
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col">
          {/* Clean Top Eyebrow Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-bauhaus-black/15 pb-2.5">
            {topSlot ?? (
              <>
                <p className="eyebrow m-0 flex items-center gap-2.5 !text-bauhaus-black/80">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-bauhaus-red" />
                  <span className="text-bauhaus-black font-extrabold">{num}</span>
                  <span>{eyebrow}</span>
                </p>
                <Wordmark />
              </>
            )}
          </div>

          {/* Unified Top Title Anchor (consistent Y position on every content slide) */}
          {title && (
            <div
              className={`mt-4 flex flex-wrap items-baseline gap-4 ${
                titleAlign === 'right' ? 'justify-end text-right' : 'justify-between'
              }`}
            >
              <h2 className="swiss-title m-0 text-bauhaus-black">{title}</h2>
              {titleRight && <div className="shrink-0">{titleRight}</div>}
            </div>
          )}

          {/* Spacious Body Stage */}
          <div className="my-auto py-3">
            <div className="slide-grid">{children}</div>
          </div>

          <div className="h-[6px]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
