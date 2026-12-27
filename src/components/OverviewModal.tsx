import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SLIDES } from '../data/deckData';
import { BauhausTriad, EASE_OUT } from './MotionPrimitives';
import { SlideThumbnail } from './SlideThumbnail';

interface OverviewModalProps {
  open: boolean;
  currentIndex: number;
  onSelect: (idx: number) => void;
  onClose: () => void;
}

export function OverviewModal({
  open,
  currentIndex,
  onSelect,
  onClose,
}: OverviewModalProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!open) return;
    buttonRefs.current[currentIndex]?.focus();
  }, [open, currentIndex]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      const focusedIdx = buttonRefs.current.findIndex((b) => b === document.activeElement);
      const base = focusedIdx >= 0 ? focusedIdx : currentIndex;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        buttonRefs.current[Math.min(SLIDES.length - 1, base + 1)]?.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        buttonRefs.current[Math.max(0, base - 1)]?.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        buttonRefs.current[Math.min(SLIDES.length - 1, base + 4)]?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        buttonRefs.current[Math.max(0, base - 4)]?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, currentIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="All slides overview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          className="overview no-print fixed inset-0 z-50 flex flex-col bg-bauhaus-black/[0.97] backdrop-blur-[8px]"
        >
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-5 md:px-10">
            <div className="flex items-center gap-3">
              <BauhausTriad size={14} />
              <h2 className="m-0 font-sans font-bold tracking-[-0.02em] text-[22px] text-bauhaus-cream">
                All {SLIDES.length} Slides · ~10:00 Solo Flow
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-bauhaus-yellow border border-bauhaus-yellow/40 rounded px-2.5 py-1">
                Esc
              </span>
              <button
                type="button"
                onClick={onClose}
                className="icon-btn"
                aria-label="Close overview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-10 md:px-10">
            <div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {SLIDES.map((s, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={s.id}
                    ref={(el) => {
                      buttonRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => {
                      onSelect(idx);
                      onClose();
                    }}
                    className="group text-left bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none"
                  >
                    <div
                      className={`rounded-lg transition-all ${
                        isActive
                          ? 'outline outline-3 outline-offset-2 outline-bauhaus-yellow'
                          : 'group-hover:outline group-hover:outline-2 group-hover:outline-offset-2 group-hover:outline-bauhaus-red'
                      }`}
                    >
                      <SlideThumbnail index={idx} />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 text-[13px]">
                      <div className="flex items-center gap-2">
                        <span className="mono font-bold text-[12px] text-bauhaus-yellow">
                          {s.num}
                        </span>
                        <span className="font-semibold text-bauhaus-cream/90 group-hover:text-bauhaus-cream">
                          {s.label}
                        </span>
                      </div>
                      <span className="mono text-[11px] text-bauhaus-cream/45 tabular">
                        {Math.floor(s.targetSeconds / 60)}:
                        {String(s.targetSeconds % 60).padStart(2, '0')}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
