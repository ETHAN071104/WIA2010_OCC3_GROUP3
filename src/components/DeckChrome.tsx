import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Presentation,
  Printer,
} from 'lucide-react';
import { SLIDES } from '../data/deckData';
import { EASE_OUT } from './MotionPrimitives';

interface DeckChromeProps {
  index: number;
  dir: 1 | -1;
  total: number;
  isFullscreen: boolean;
  toast: string | null;
  onPrev: () => void;
  onNext: () => void;
  onGoto: (idx: number) => void;
  onToggleOverview: () => void;
  onOpenPresenter: () => void;
  onPrint: () => void;
  onToggleFullscreen: () => void;
}

export function DeckChrome({
  index,
  total,
  isFullscreen,
  toast,
  onPrev,
  onNext,
  onToggleOverview,
  onOpenPresenter,
  onPrint,
  onToggleFullscreen,
}: DeckChromeProps) {
  const [showHint, setShowHint] = useState(true);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
    const id = window.setTimeout(() => setShowHint(false), 3200);
    return () => window.clearTimeout(id);
  }, []);

  const currentSlide = SLIDES[index];
  const progressPct = ((index + 1) / total) * 100;

  return (
    <div className="deck-chrome no-print pointer-events-none fixed inset-0 z-30">
      {/* Subtle 3px Bauhaus progress bar along top edge */}
      <div className="fixed inset-x-0 top-0 h-[3px] bg-bauhaus-black/10">
        <div
          className="h-full bg-bauhaus-red transition-[width] duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Right-side vertical dot rail intentionally omitted so slide content is NEVER obstructed */}

      {/* Quiet, high-contrast bottom-left slide counter pill */}
      <div className="fixed bottom-3.5 left-6 flex items-center gap-2 rounded-full bg-bauhaus-black/90 px-3.5 py-1.5 mono text-[12px] font-semibold text-bauhaus-cream backdrop-blur-md shadow-sm select-none">
        <span className="text-bauhaus-yellow tabular font-bold">{currentSlide.num}</span>
        <span className="text-bauhaus-cream/40">/</span>
        <span className="tabular text-bauhaus-cream/80">{String(total).padStart(2, '0')}</span>
        <span className="mx-1 h-2.5 w-px bg-bauhaus-cream/30 inline-block" aria-hidden="true" />
        <span className="hidden sm:inline text-bauhaus-cream">{currentSlide.label}</span>
      </div>

      {/* Brief auto-dismiss keyboard hint */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="fixed bottom-3.5 left-1/2 -translate-x-1/2 hidden xl:flex items-center rounded-full bg-bauhaus-black/85 px-3.5 py-1.5 mono text-[11.5px] font-medium text-bauhaus-cream backdrop-blur-md"
          >
            {isTouch ? 'Swipe to move' : '↓ / → next slide · O overview · P notes'}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiet circular bottom-right controls */}
      <div className="pointer-events-auto fixed bottom-3.5 right-6 flex items-center gap-1.5">
        <button
          type="button"
          className="icon-btn has-tip"
          onClick={onPrev}
          disabled={index === 0}
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="tip bottom-11 right-0">Previous ↑ / ←</span>
        </button>

        <button
          type="button"
          className="icon-btn has-tip"
          onClick={onNext}
          disabled={index === total - 1}
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4" />
          <span className="tip bottom-11 right-0">Next ↓ / →</span>
        </button>

        <span className="mx-1 h-4 w-px bg-bauhaus-black/15" aria-hidden="true" />

        <button
          type="button"
          className="icon-btn has-tip"
          onClick={onToggleOverview}
          aria-label="All slides overview (O)"
        >
          <LayoutGrid className="h-4 w-4" />
          <span className="tip bottom-11 right-0">Overview (O)</span>
        </button>

        <button
          type="button"
          className="icon-btn has-tip"
          onClick={onOpenPresenter}
          aria-label="Presenter notes (P)"
        >
          <Presentation className="h-4 w-4" />
          <span className="tip bottom-11 right-0">Presenter (P)</span>
        </button>

        <button
          type="button"
          className="icon-btn has-tip"
          onClick={onPrint}
          aria-label="Print or save PDF"
        >
          <Printer className="h-4 w-4" />
          <span className="tip bottom-11 right-0">Print / PDF</span>
        </button>

        <button
          type="button"
          className="icon-btn has-tip"
          onClick={onToggleFullscreen}
          aria-label="Toggle fullscreen (F)"
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          <span className="tip bottom-11 right-0">Fullscreen (F)</span>
        </button>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="toast fixed bottom-16 left-1/2 -translate-x-1/2 rounded-full bg-bauhaus-black px-4 py-2 mono text-[12px] font-medium text-bauhaus-cream shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
