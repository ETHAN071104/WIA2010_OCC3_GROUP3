import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { DECK_CONFIG, SLIDES } from '../data/deckData';
import { BauhausTriad } from './MotionPrimitives';
import { SlideThumbnail } from './SlideThumbnail';

interface PresenterViewProps {
  index: number;
  total: number;
  syncPulse: boolean;
  onPrev: () => void;
  onNext: () => void;
}

function formatMMSS(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function formatSingleMin(sec: number) {
  const m = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

export function PresenterView({
  index,
  total,
  syncPulse,
  onPrev,
  onNext,
}: PresenterViewProps) {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [noteSize, setNoteSize] = useState(20);
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  );
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    document.title = DECK_CONFIG.presenterTitle;
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!hasNavigated) {
      setHasNavigated(true);
      return;
    }
    setRunning(true);
  }, [index]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        setRunning((r) => !r);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        setRunning(false);
        setElapsed(0);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const currentSlide = SLIDES[index];
  const isOvertime = elapsed > DECK_CONFIG.targetTotalSeconds;
  const pct = Math.min(100, (elapsed / DECK_CONFIG.targetTotalSeconds) * 100);

  return (
    <div className="presenter presenter-grid">
      {/* Top Bar */}
      <header className="presenter-top flex items-center justify-between gap-4 border-b border-bauhaus-cream/20 pb-3">
        <div className="flex items-center gap-3">
          <BauhausTriad size={12} />
          <h1 className="m-0 mono text-[15px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-cream">
            {DECK_CONFIG.presenterTitle}
          </h1>
        </div>
        <div className="mono text-[13px] text-bauhaus-cream/70 tabular">
          <span className="font-bold text-bauhaus-yellow">{currentSlide.num}</span> /{' '}
          {String(total).padStart(2, '0')} · {currentSlide.label}
        </div>
        <div className="flex items-center gap-3 mono text-[13px] text-bauhaus-cream/70 tabular">
          <span
            title="Live deck sync"
            className="h-2.5 w-2.5 rounded-full bg-bauhaus-red transition-opacity duration-500"
            style={{ opacity: syncPulse ? 1 : 0.2 }}
          />
          <span>{clock}</span>
        </div>
      </header>

      {/* Current slide */}
      <section className="presenter-cur flex flex-col gap-2">
        <div className="mono text-[11px] font-bold uppercase tracking-[0.16em] text-bauhaus-yellow">
          NOW ON STAGE
        </div>
        <div className="fit-box">
          <div className="thumb-fit rounded-lg outline outline-2 outline-offset-2 outline-bauhaus-yellow">
            <SlideThumbnail index={index} />
          </div>
        </div>
      </section>

      {/* Next slide */}
      <section className="presenter-next flex flex-col gap-2">
        <div className="mono text-[11px] font-bold uppercase tracking-[0.16em] text-bauhaus-cream/60">
          UP NEXT
        </div>
        <div className="fit-box">
          {index + 1 < total ? (
            <div className="thumb-fit rounded-lg border border-bauhaus-cream/20">
              <SlideThumbnail index={index + 1} />
            </div>
          ) : (
            <div className="thumb-fit aspect-video rounded-lg border border-bauhaus-cream/20 bg-bauhaus-cream/5 flex items-center justify-center mono text-[13px] text-bauhaus-cream/50">
              End of deck — Open for Q&amp;A
            </div>
          )}
        </div>
      </section>

      {/* Timer card */}
      <section className="presenter-timer rounded-lg border border-bauhaus-cream/20 bg-white/5 p-4 flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <div className="flex items-baseline gap-3">
            <span
              className={`font-sans font-black text-[52px] leading-none tabular ${
                isOvertime ? 'text-bauhaus-red' : 'text-bauhaus-cream'
              }`}
            >
              {formatMMSS(elapsed)}
            </span>
            <span className="mono text-[13px] text-bauhaus-cream/65 tabular">
              / {formatMMSS(DECK_CONFIG.targetTotalSeconds)}
            </span>
          </div>
          <span className="rounded bg-bauhaus-yellow px-2.5 py-1 mono text-[11px] font-bold text-bauhaus-black tabular">
            Target ~ {formatSingleMin(currentSlide.targetSeconds)}
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-bauhaus-cream/15">
          <div
            className={`h-full transition-all duration-300 ${
              isOvertime ? 'bg-bauhaus-red' : 'bg-bauhaus-blue'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="icon-btn"
              aria-label={running ? 'Pause timer (T)' : 'Start timer (T)'}
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setElapsed(0);
              }}
              className="icon-btn"
              aria-label="Reset timer (R)"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={index === 0}
              className="icon-btn"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={index === total - 1}
              className="icon-btn"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Speaker notes */}
      <section className="presenter-notes flex flex-col rounded-lg border border-bauhaus-cream/20 bg-white/5 overflow-hidden">
        <div className="flex items-center justify-between border-b border-bauhaus-cream/15 px-5 py-2.5">
          <span className="mono text-[11px] font-bold uppercase tracking-[0.16em] text-bauhaus-yellow">
            Solo Delivery Script &amp; Transitions
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setNoteSize((s) => Math.max(15, s - 2))}
              className="rounded border border-bauhaus-cream/30 bg-bauhaus-black px-2.5 py-1 mono text-[12px] font-bold text-bauhaus-cream hover:border-bauhaus-yellow hover:text-bauhaus-yellow cursor-pointer"
            >
              A−
            </button>
            <button
              type="button"
              onClick={() => setNoteSize((s) => Math.min(30, s + 2))}
              className="rounded border border-bauhaus-cream/30 bg-bauhaus-black px-2.5 py-1 mono text-[12px] font-bold text-bauhaus-cream hover:border-bauhaus-yellow hover:text-bauhaus-yellow cursor-pointer"
            >
              A+
            </button>
          </div>
        </div>
        <div
          className="flex-1 overflow-y-auto px-5 py-3.5 space-y-2.5 text-bauhaus-cream/92 leading-[1.55]"
          style={{ fontSize: `${noteSize}px` }}
        >
          {currentSlide.notes.map((line, i) => {
            const isTransition = line.startsWith('TRANSITION →');
            return (
              <p
                key={i}
                className={`m-0 ${
                  isTransition
                    ? 'rounded bg-bauhaus-blue/30 border-l-4 border-bauhaus-yellow px-3 py-1.5 font-medium text-bauhaus-yellow'
                    : ''
                }`}
              >
                {line}
              </p>
            );
          })}
        </div>
      </section>
    </div>
  );
}
