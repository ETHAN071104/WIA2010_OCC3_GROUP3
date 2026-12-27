import React from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Film,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import {
  BEFORE_AFTER_CASES,
  BeforeAfterCase,
  DECK_CONFIG,
  PERSONAS,
  SUS_ITEMS,
} from '../data/deckData';
import { MediaDropZone } from './MediaContext';
import {
  BauhausTriad,
  CountUp,
  Reveal,
  SlideShell,
  useSlideAnimation,
} from './MotionPrimitives';

/** Minimal Apple & Play Store badges */
function StoreBadges({ dark = false }: { dark?: boolean }) {
  const pillCls = dark
    ? 'bg-white/15 text-bauhaus-cream border border-bauhaus-cream/30'
    : 'bg-bauhaus-black text-bauhaus-cream';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 ${pillCls}`}>
        <svg className="h-5 w-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
        </svg>
        <span className="text-[16px] font-bold">App Store</span>
      </div>

      <div className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 ${pillCls}`}>
        <svg className="h-5 w-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.525.235-.996.609-1.34zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
        </svg>
        <span className="text-[16px] font-bold">Google Play</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 01 — COVER: SERENE GALLERY BAUHAUS GEOMETRY
   ============================================================================ */
function Slide01Cover() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-bauhaus-cream text-bauhaus-black">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[46%] overflow-hidden"
      >
        <div className="absolute -right-[18%] top-[8%] h-[58cqw] w-[58cqw] max-h-[540px] max-w-[540px] rounded-full bg-bauhaus-blue" />
        <div className="absolute left-[6%] bottom-[12%] h-[28cqw] w-[28cqw] max-h-[260px] max-w-[260px] rounded-full bg-bauhaus-yellow" />
        <div className="absolute left-[14%] top-[16%] h-[15cqw] w-[15cqw] max-h-[145px] max-w-[145px] rounded-full bg-bauhaus-red" />
        <div className="absolute left-[26%] top-0 bottom-0 w-px bg-bauhaus-black/10" />
        <div className="absolute inset-x-0 top-[54%] h-px bg-bauhaus-cream/25" />

        <svg
          className="absolute right-[10%] top-[24%] w-[210px] h-[250px] text-bauhaus-cream/95"
          viewBox="0 0 210 250"
          fill="none"
        >
          <path
            d="M105 220 L105 152 M105 152 L55 128 L34 86 M105 152 L82 96 L74 44 M105 152 L114 88 L116 32 M105 152 L144 98 L156 52 M105 152 L168 124 L184 90"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.7"
          />
          {[
            [105, 220],
            [105, 152],
            [55, 128],
            [34, 86],
            [82, 96],
            [74, 44],
            [114, 88],
            [116, 32],
            [144, 98],
            [156, 52],
            [168, 124],
            [184, 90],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={i < 2 ? 6.5 : 4.8}
              fill={i % 3 === 0 ? 'rgb(var(--bauhaus-yellow))' : 'rgb(var(--bauhaus-cream))'}
            />
          ))}
        </svg>
      </div>

      <div className="slide-scroll relative z-10 px-8 pb-[54px] pt-5 @3xl:px-[64px] @3xl:pb-[52px] @3xl:pt-7">
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BauhausTriad size={11} />
              <span className="mono text-[13px] font-bold uppercase tracking-[0.14em] text-bauhaus-black/85">
                {DECK_CONFIG.course}
              </span>
            </div>
            <span className="mono text-[13px] font-bold uppercase tracking-[0.14em] text-bauhaus-black/85">
              {DECK_CONFIG.institution}
            </span>
          </div>

          <div className="my-auto max-w-[56%] py-3">
            <span className="inline-block rounded-full bg-bauhaus-sand px-4 py-1.5 mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-black">
              Mobile HCI Design &amp; Usability Study
            </span>

            <h1
              className="swiss-hero m-0 mt-5 text-bauhaus-black"
              style={{ fontSize: 'clamp(58px, 7.2cqw, 114px)' }}
            >
              Hijaiyah
              <span className="block">
                Hand<span className="text-bauhaus-red">.</span>
              </span>
            </h1>

            <p className="m-0 mt-5 text-[clamp(24px,2.2cqw,34px)] font-bold leading-[1.28] tracking-[-0.015em] text-bauhaus-black max-w-[28ch]">
              Visual-first UX for{' '}
              <span className="text-bauhaus-blue font-extrabold">continuous Arabic</span>{' '}
              fingerspelling by Deaf learners.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-10 gap-y-2 border-t border-bauhaus-black/15 pt-5">
              <div>
                <div className="mono text-[12px] font-bold uppercase tracking-[0.12em] text-bauhaus-slate">
                  Presenter
                </div>
                <div className="mt-0.5 text-[18px] font-extrabold text-bauhaus-black">
                  {DECK_CONFIG.presenter}
                </div>
              </div>
              <div>
                <div className="mono text-[12px] font-bold uppercase tracking-[0.12em] text-bauhaus-slate">
                  Stakeholder
                </div>
                <div className="mt-0.5 text-[18px] font-extrabold text-bauhaus-black">
                  {DECK_CONFIG.stakeholder}
                </div>
              </div>
              <div>
                <div className="mono text-[12px] font-bold uppercase tracking-[0.12em] text-bauhaus-slate">
                  Live App
                </div>
                <div className="mt-0.5 text-[18px] font-extrabold text-bauhaus-blue">
                  Tahja · iOS &amp; Android
                </div>
              </div>
            </div>
          </div>

          <div className="h-[6px]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 02 — STAKEHOLDER NEEDS (BACKGROUND 1 / 4)
   ============================================================================ */
function Slide02StakeholderNeeds() {
  const rules = [
    {
      dot: 'bg-bauhaus-blue',
      title: '100% visual, one clear task',
      detail: 'No audio cues; pausable sessions without rushing.',
    },
    {
      dot: 'bg-bauhaus-red',
      title: 'Word prompt = AI label',
      detail: 'Keep target word locked during recording.',
    },
    {
      dot: 'bg-bauhaus-yellow',
      title: 'Honest feedback first',
      detail: 'Never show fake AI accuracy before training.',
    },
  ];

  return (
    <SlideShell
      num="02"
      eyebrow="STAKEHOLDER NEEDS · MR. ELGILANNI"
      title={
        <>
          From a <span className="text-bauhaus-red">smart glove</span> to a phone camera.
        </>
      }
      variant="cream"
      footnote="Source: Stakeholder discovery interview with Mr. Elgilanni (Appendix B) [1]."
    >
      <div className="col-span-12 @3xl:col-span-6 flex flex-col justify-center gap-6">
        <div className="flex items-stretch gap-3">
          <div className="flex-1 rounded-3xl bg-bauhaus-sand p-5">
            <div className="mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-red">
              Earlier FYP
            </div>
            <div className="mt-1.5 text-[24px] font-extrabold text-bauhaus-black">
              Smart Glove
            </div>
            <p className="m-0 mt-1.5 text-[19px] font-semibold leading-[1.35] text-bauhaus-slate">
              28 signs with PRISMA — too costly to scale.
            </p>
          </div>

          <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black">
              <ArrowRight className="h-5 w-5 stroke-[2.8]" />
            </div>
          </div>

          <div className="flex-1 rounded-3xl bg-bauhaus-blue p-5 text-bauhaus-cream">
            <div className="mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-yellow">
              New Direction
            </div>
            <div className="mt-1.5 text-[24px] font-extrabold text-bauhaus-cream">
              Phone Camera
            </div>
            <p className="m-0 mt-1.5 text-[19px] font-semibold leading-[1.35] text-bauhaus-cream">
              MediaPipe hand points — zero extra hardware.
            </p>
          </div>
        </div>

        <div className="border-l-4 border-bauhaus-blue pl-5">
          <div className="mono text-[13px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-blue">
            Stakeholder Success Goal
          </div>
          <p className="m-0 mt-1 text-[22px] font-extrabold leading-[1.32] text-bauhaus-black">
            Deaf learners finish independently with few retries.
          </p>
        </div>
      </div>

      <div className="col-span-12 @3xl:col-span-5 @3xl:col-start-8 flex flex-col justify-center">
        <div className="divide-y divide-bauhaus-black/15">
          {rules.map((r) => (
            <div key={r.title} className="py-5 first:pt-0 last:pb-0">
              <div className="flex items-start gap-4">
                <span className={`mt-2.5 h-4 w-4 shrink-0 rounded-full ${r.dot}`} />
                <div>
                  <h3 className="m-0 text-[24px] font-extrabold text-bauhaus-black">{r.title}</h3>
                  <p className="m-0 mt-1 text-[20px] font-semibold leading-[1.35] text-bauhaus-slate">
                    {r.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 03 — EXISTING GAPS (BACKGROUND 2 / 4)
   ============================================================================ */
function Slide03Problem() {
  const gaps = [
    {
      num: '01',
      color: 'bg-bauhaus-red',
      title: 'Hardware gloves exclude learners',
      desc: 'Requires buying special sensors instead of everyday phones.',
    },
    {
      num: '02',
      color: 'bg-bauhaus-blue',
      title: 'Qur’an apps rely on audio',
      desc: 'Tarteel & TajweedMate grade voice — zero visual feedback.',
    },
    {
      num: '03',
      color: 'bg-bauhaus-yellow',
      title: 'Static models miss transitions',
      desc: 'Single-letter photos ignore continuous movement between letters.',
    },
  ];

  return (
    <SlideShell
      num="03"
      eyebrow="EXISTING GAPS"
      title={
        <>
          Why current tools <span className="text-bauhaus-red">fall short.</span>
        </>
      }
      variant="cream"
      footnote="Sources: Stakeholder interview [1] & comparative app benchmark [3]."
    >
      <div className="col-span-12 flex flex-col justify-center">
        <div className="grid grid-cols-1 @3xl:grid-cols-3 gap-7">
          {gaps.map((g) => (
            <div key={g.num} className="flex flex-col rounded-3xl bg-bauhaus-sand/70 p-7">
              <div className="flex items-center gap-3">
                <span className={`h-5 w-5 rounded-full ${g.color}`} />
                <span className="mono text-[14px] font-extrabold text-bauhaus-slate">{g.num}</span>
              </div>
              <h3 className="m-0 mt-5 text-[27px] font-extrabold leading-[1.18] tracking-[-0.02em] text-bauhaus-black">
                {g.title}
              </h3>
              <p className="m-0 mt-3 text-[21px] font-semibold leading-[1.38] text-bauhaus-slate">
                {g.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 04 — LIVE PRODUCT: QUICK TAHJA INTRO (BACKGROUND 3 / 4)
   ============================================================================ */
function Slide04TahjaLive() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell
      num="04"
      eyebrow="LIVE RESEARCH APP · TAHJA"
      title={
        <>
          Meet <span className="text-bauhaus-blue">Tahja</span> — live on iOS &amp; Android.
        </>
      }
      variant="cream"
      footnote="Official Tahja visual. HijaiyahHand documents our HCI redesign informing Tahja [4, 7]."
    >
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center gap-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-bauhaus-blue/15 px-4 py-1.5 mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-blue">
          <Smartphone className="h-4 w-4" />
          Real Shipped Build
        </span>

        <p className="m-0 text-[24px] font-bold leading-[1.35] text-bauhaus-black">
          Our research build <span className="text-bauhaus-blue">Tahja</span> is already live for
          real Deaf testers to download.
        </p>

        <p className="m-0 text-[20px] font-semibold leading-[1.4] text-bauhaus-slate">
          HijaiyahHand is our HCI UX design guiding Tahja’s next iteration.
        </p>

        <StoreBadges />
      </div>

      <div className="col-span-12 @3xl:col-span-7 flex flex-col items-center justify-center">
        <div className="w-full overflow-hidden rounded-[24px] bg-bauhaus-black shadow-[0_20px_50px_rgba(20,21,25,0.18)]">
          <MediaDropZone
            slotId="tahja-official-poster"
            accept="image/*"
            defaultSrc="./media/tahja-poster.jpg"
            defaultAlt="Tahja official poster — Menuju bahasa isyarat berterusan"
            hideUploadUntilHover
            isStatic={isStatic}
            className="aspect-[1198/655] w-full"
            mediaClassName="h-full w-full object-contain"
            placeholder={null}
          />
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 05 — TWO CLEAR GOALS (BACKGROUND 4 / 4)
   ============================================================================ */
function Slide05TwoGoals() {
  return (
    <SlideShell
      num="05"
      eyebrow="PROJECT GOALS"
      title={
        <>
          Two clear goals: <span className="text-bauhaus-yellow">learning &amp; data.</span>
        </>
      }
      variant="dark"
      footnote="Source: Stakeholder interview & project scope [1, Sec. 1.1–1.2]."
      background={
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-[340px] w-[340px] rounded-full bg-bauhaus-blue/30"
        />
      }
    >
      <div className="col-span-12 flex flex-col gap-6">
        <div className="grid grid-cols-1 @xl:grid-cols-2 gap-7">
          <div className="rounded-3xl bg-bauhaus-blue p-8 text-bauhaus-cream">
            <div className="mono text-[14px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-yellow">
              Goal 01 · For Learners
            </div>
            <h3 className="m-0 mt-3 text-[32px] font-extrabold leading-[1.12] text-bauhaus-cream">
              Accessible Visual Learning
            </h3>
            <p className="m-0 mt-3 text-[22px] font-semibold leading-[1.38] text-bauhaus-cream">
              Practise all <strong>28 Hijaiyah letters</strong> and continuous word transitions
              without sound.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-8 text-bauhaus-cream border border-bauhaus-cream/20">
            <div className="mono text-[14px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-yellow">
              Goal 02 · For AI Research
            </div>
            <h3 className="m-0 mt-3 text-[32px] font-extrabold leading-[1.12] text-bauhaus-cream">
              Labelled Continuous Data
            </h3>
            <p className="m-0 mt-3 text-[22px] font-semibold leading-[1.38] text-bauhaus-cream">
              <strong>Limited public datasets</strong> exist — gather consented word recordings to
              train future AI.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-bauhaus-yellow px-6 py-4 text-bauhaus-black">
          <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-bauhaus-red" />
          <p className="m-0 text-[22px] font-extrabold leading-[1.3]">
            Why precision matters: one misread letter changes a Qur’anic verse.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 06 — RESEARCH → DESIGN (1 / 2)
   ============================================================================ */
function Slide06ResearchDesign1() {
  const rows = [
    {
      stat: '98.3%',
      circleBg: 'bg-bauhaus-red text-bauhaus-cream',
      finding: 'Deaf or hard of hearing',
      sub: '57 / 58 respondents',
      decision: '100% Visual-First UI',
      decisionSub: 'Every cue & error works without audio.',
    },
    {
      stat: '72.9%',
      circleBg: 'bg-bauhaus-blue text-bauhaus-cream',
      finding: 'Aged 45 or above',
      sub: '43 / 59 respondents',
      decision: 'Larger Arabic Text & Calm Pace',
      decisionSub: 'Readable controls with zero countdown rush.',
    },
  ];

  return (
    <SlideShell
      num="06"
      eyebrow="USER RESEARCH → DESIGN DECISIONS (1 / 2 · N = 59)"
      title={
        <>
          Research directly drove <span className="text-bauhaus-blue">visual rules.</span>
        </>
      }
      variant="cream"
      footnote="Source: User needs survey, N = 59 (56 BM, 3 EN) [2]."
    >
      <div className="col-span-12 flex flex-col gap-5">
        <div className="grid grid-cols-12 items-center gap-4 px-2">
          <div className="col-span-6 mono text-[13px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-slate">
            Research Finding
          </div>
          <div className="col-span-1" />
          <div className="col-span-5 mono text-[13px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-blue">
            Design Decision
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {rows.map((r) => (
            <div
              key={r.stat}
              className="grid grid-cols-12 items-center gap-4 rounded-3xl bg-bauhaus-sand/75 p-5"
            >
              <div className="col-span-6 flex items-center gap-5">
                <div
                  className={`flex h-[116px] w-[116px] shrink-0 items-center justify-center rounded-full text-[32px] font-extrabold tabular ${r.circleBg}`}
                >
                  <CountUp value={r.stat} />
                </div>
                <div>
                  <div className="text-[26px] font-extrabold leading-tight text-bauhaus-black">
                    {r.finding}
                  </div>
                  <div className="mt-1 mono text-[14px] font-bold text-bauhaus-slate">{r.sub}</div>
                </div>
              </div>

              <div className="col-span-1 flex justify-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black">
                  <ArrowRight className="h-6 w-6 stroke-[2.8]" />
                </div>
              </div>

              <div className="col-span-5 rounded-2xl bg-white px-6 py-4">
                <div className="text-[25px] font-extrabold leading-tight text-bauhaus-blue">
                  {r.decision}
                </div>
                <div className="mt-1 text-[19px] font-semibold leading-[1.35] text-bauhaus-slate">
                  {r.decisionSub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 07 — RESEARCH → DESIGN (2 / 2)
   ============================================================================ */
function Slide07ResearchDesign2() {
  const rows = [
    {
      stat: '57.9%',
      circleBg: 'bg-bauhaus-yellow text-bauhaus-black',
      finding: 'Sign continuously',
      sub: '33 / 57 respondents',
      decision: 'Whole-Word Recording',
      decisionSub: 'Separate natural takes from letter drills.',
    },
    {
      stat: '51.7%',
      circleBg: 'bg-bauhaus-black text-bauhaus-cream',
      finding: 'Hold phone in one hand',
      sub: '30 / 58 respondents',
      decision: 'Support Handheld Use',
      decisionSub: 'Do not assume a desk stand only.',
    },
  ];

  return (
    <SlideShell
      num="07"
      eyebrow="USER RESEARCH → DESIGN DECISIONS (2 / 2 · N = 59)"
      title={
        <>
          Signing habits shaped <span className="text-bauhaus-red">recording &amp; ergonomics.</span>
        </>
      }
      variant="cream"
      footnote="Source: User needs survey, N = 59 [2]. Top Malay requests: BM UI (42), BIM videos (31), Captions (29), Text size (27)."
    >
      <div className="col-span-12 flex flex-col gap-5">
        <div className="grid grid-cols-12 items-center gap-4 px-2">
          <div className="col-span-6 mono text-[13px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-slate">
            Research Finding
          </div>
          <div className="col-span-1" />
          <div className="col-span-5 mono text-[13px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-red">
            Design Decision
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {rows.map((r) => (
            <div
              key={r.stat}
              className="grid grid-cols-12 items-center gap-4 rounded-3xl bg-bauhaus-sand/75 p-5"
            >
              <div className="col-span-6 flex items-center gap-5">
                <div
                  className={`flex h-[116px] w-[116px] shrink-0 items-center justify-center rounded-full text-[32px] font-extrabold tabular ${r.circleBg}`}
                >
                  <CountUp value={r.stat} />
                </div>
                <div>
                  <div className="text-[26px] font-extrabold leading-tight text-bauhaus-black">
                    {r.finding}
                  </div>
                  <div className="mt-1 mono text-[14px] font-bold text-bauhaus-slate">{r.sub}</div>
                </div>
              </div>

              <div className="col-span-1 flex justify-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black">
                  <ArrowRight className="h-6 w-6 stroke-[2.8]" />
                </div>
              </div>

              <div className="col-span-5 rounded-2xl bg-white px-6 py-4">
                <div className="text-[25px] font-extrabold leading-tight text-bauhaus-red">
                  {r.decision}
                </div>
                <div className="mt-1 text-[19px] font-semibold leading-[1.35] text-bauhaus-slate">
                  {r.decisionSub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 08 — PERSONAS & CRITICAL SELF-REFLECTION
   ============================================================================ */
function Slide08Personas() {
  return (
    <SlideShell
      num="08"
      eyebrow="PERSONAS & SELF-CRITIQUE"
      title={
        <>
          Three learners — and <span className="text-bauhaus-blue">one age gap.</span>
        </>
      }
      variant="cream"
      footnote="Source: Fictional design personas [4]."
    >
      <div className="col-span-12 flex flex-col gap-6">
        <div className="grid grid-cols-1 @3xl:grid-cols-3 gap-7">
          {PERSONAS.map((p) => (
            <div key={p.id} className="flex flex-col rounded-3xl bg-bauhaus-sand/65 p-6">
              <div className="flex items-center gap-4">
                <div className="relative h-[78px] w-[78px] shrink-0">
                  <img
                    src={p.avatar}
                    alt={p.name}
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full ring-2 ring-bauhaus-cream ${p.dotColor}`}
                  />
                </div>
                <div>
                  <h3 className="m-0 text-[23px] font-extrabold text-bauhaus-black">
                    {p.name}, {p.age}
                  </h3>
                  <div className="mt-0.5 text-[16px] font-bold text-bauhaus-slate">{p.role}</div>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-bauhaus-black/15 pt-4">
                <p className="m-0 text-[19px] font-semibold leading-[1.35] text-bauhaus-slate">
                  {p.pain}
                </p>
                <p className="m-0 text-[21px] font-extrabold leading-[1.3] text-bauhaus-blue">
                  → {p.response}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-bauhaus-yellow/45 px-6 py-4">
          <span className="h-4 w-4 shrink-0 rounded-full bg-bauhaus-red" />
          <p className="m-0 text-[20px] font-bold leading-[1.35] text-bauhaus-black">
            <strong className="mono text-[14px] font-extrabold uppercase tracking-[0.08em] mr-2.5 text-bauhaus-red">
              Self-Critique
            </strong>
            72.9% of survey users were 45+, yet personas are 28–42 → Round Two recruits older
            learners.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 09 — ARCHITECTURE: TWO ISOLATED ROUTES + ENLARGED PHONE
   ============================================================================ */
function Slide09Architecture() {
  const routeA = ['Language', 'Consent', 'Calibrate', 'Fixed Word', 'Save'];
  const routeB = ['Skip Consent', 'Dictionary', 'Slow-Mo', 'Warm-Up', 'Sandbox'];

  return (
    <SlideShell
      num="09"
      eyebrow="INFORMATION ARCHITECTURE"
      title={
        <>
          Isolating <span className="text-bauhaus-blue">research data</span> from practice.
        </>
      }
      variant="cream"
      footnote="Source: Figma core task flows (19 screens) & stakeholder label rules [1, 4]."
    >
      <div className="col-span-12 @3xl:col-span-8 flex flex-col justify-center gap-5">
        <p className="m-0 text-[22px] font-bold leading-[1.35] text-bauhaus-black">
          The word on screen <span className="text-bauhaus-blue">is the AI training label</span> —
          free editing must never alter it.
        </p>

        <div className="rounded-3xl bg-bauhaus-blue p-5 text-bauhaus-cream">
          <div className="flex items-center justify-between gap-2">
            <span className="mono text-[14px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-yellow">
              Route A · Research Recording (Locked Prompt)
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-5 gap-2.5">
            {routeA.map((step, i) => (
              <div
                key={step}
                className="rounded-2xl bg-white/15 px-3 py-3 text-[16.5px] font-extrabold leading-tight text-bauhaus-cream"
              >
                <div className="mono text-[12px] font-bold text-bauhaus-yellow">0{i + 1}</div>
                <div className="mt-1">{step}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-bauhaus-sand p-5 text-bauhaus-black">
          <div className="flex items-center justify-between gap-2">
            <span className="mono text-[14px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-black">
              Route B · Free Practice (Zero Data Risk)
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-5 gap-2.5">
            {routeB.map((step, i) => (
              <div
                key={step}
                className="rounded-2xl bg-white px-3 py-3 text-[16.5px] font-extrabold leading-tight text-bauhaus-black"
              >
                <div className="mono text-[12px] font-bold text-bauhaus-red">0{i + 1}</div>
                <div className="mt-1">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-span-12 @3xl:col-span-4 flex flex-col items-center justify-center">
        <div className="h-[395px] w-[225px] overflow-hidden rounded-[28px] bg-bauhaus-black p-1.5 shadow-[0_20px_50px_rgba(20,21,25,0.18)]">
          <img
            src="./media/report/image12.jpg"
            alt="Continuous recording screen showing locked Arabic prompt Kataba"
            className="h-full w-full rounded-[22px] object-cover object-top"
          />
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 10 — VISUAL DESIGN & ACCESSIBILITY CRAFT
   ============================================================================ */
function Slide10DesignSystem() {
  return (
    <SlideShell
      num="10"
      eyebrow="VISUAL DESIGN & ACCESSIBILITY"
      title={
        <>
          Visual clarity is the <span className="text-bauhaus-yellow">primary channel.</span>
        </>
      }
      variant="dark"
      footnote="Source: Prototype color & accessibility audit [Sec. 5.1–5.3]."
    >
      <div className="col-span-12 @3xl:col-span-6 flex flex-col justify-center gap-6">
        <div className="flex items-center justify-between gap-6 rounded-3xl bg-bauhaus-green p-6 text-white">
          <div>
            <div className="mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-yellow">
              Primary CTA · #316D54
            </div>
            <div className="mt-1 text-[26px] font-extrabold">High-Contrast Action</div>
            <p className="m-0 mt-1 text-[19px] font-semibold text-white">
              One main button per screen — no audio.
            </p>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-[48px] font-extrabold leading-none tabular text-bauhaus-yellow">
              6.1:1
            </div>
            <div className="mt-1 mono text-[12px] font-extrabold uppercase text-white">
              WCAG AA
            </div>
          </div>
        </div>

        <div>
          <div className="mono text-[14px] font-bold uppercase tracking-[0.12em] text-bauhaus-cream mb-3">
            Triple-Coded Status · Color + Icon + Label
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-bauhaus-green px-5 py-2.5 text-[18px] font-extrabold text-white">
              <CheckCircle2 className="h-5 w-5" /> Hand Detected
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-bauhaus-yellow px-5 py-2.5 text-[18px] font-extrabold text-bauhaus-black">
              <RotateCcw className="h-5 w-5" /> Retry
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-bauhaus-red px-5 py-2.5 text-[18px] font-extrabold text-white">
              <span className="h-3 w-3 rounded-full bg-white" /> REC 00:04
            </span>
          </div>
        </div>
      </div>

      <div className="col-span-12 @3xl:col-span-5 @3xl:col-start-8 flex flex-col justify-center">
        <div className="rounded-3xl bg-bauhaus-cream p-8 text-bauhaus-black">
          <div className="flex items-center justify-between gap-2">
            <span className="mono text-[13px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-blue">
              Arabic RTL + Rumi
            </span>
            <span className="rounded-full bg-bauhaus-red/15 px-4 py-1 mono text-[13px] font-extrabold text-bauhaus-red">
              ← Read Right to Left
            </span>
          </div>

          <div
            dir="rtl"
            className="my-6 text-center font-sans text-[86px] font-extrabold leading-none text-bauhaus-black"
          >
            كَتَبَ
          </div>

          <div className="border-t border-bauhaus-black/15 pt-4">
            <div className="text-[24px] font-extrabold text-bauhaus-black">Ka · ta · ba</div>
            <div className="text-[18px] font-semibold text-bauhaus-slate">
              Large glyphs built for 45+ learners.
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 11 — FIELD EVALUATION 1 / 2: IN-PERSON KLSD HERO SPREAD
   ============================================================================ */
function Slide11FieldInPerson() {
  const { isStatic } = useSlideAnimation();
  const counts = [
    { val: '19', label: 'Screens audited', color: 'text-bauhaus-red' },
    { val: '8', label: 'Deaf signers logged', color: 'text-bauhaus-blue' },
    { val: '5', label: 'SUS surveys', color: 'text-bauhaus-black' },
    { val: '9', label: 'KLSD insights', color: 'text-bauhaus-red' },
  ];

  return (
    <SlideShell
      num="11"
      eyebrow="FIELD EVALUATION · 1 OF 3 · IN-PERSON (KLSD)"
      title={
        <>
          Tested with <span className="text-bauhaus-blue">real Deaf signers.</span>
        </>
      }
      variant="cream"
      footnote="Source: Dec 21–26, 2026 evaluation on Tahja build & Figma prototype [6–9]."
    >
      <div className="col-span-12 @3xl:col-span-6 flex flex-col justify-center gap-6">
        <p className="m-0 text-[22px] font-bold leading-[1.35] text-bauhaus-slate">
          Four real evaluation methods — not just peer review.
        </p>

        <div className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-bauhaus-black/15 pt-6">
          {counts.map((c) => (
            <div key={c.label}>
              <div className={`text-[48px] font-extrabold leading-none tabular ${c.color}`}>
                <CountUp value={c.val} />
              </div>
              <div className="mt-1.5 text-[20px] font-bold text-bauhaus-black">{c.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-12 @3xl:col-span-5 @3xl:col-start-8 flex flex-col items-center justify-center">
        <div className="relative flex flex-col items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-5 h-[165px] w-[165px] rounded-full bg-bauhaus-yellow/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 bottom-8 h-[105px] w-[105px] rounded-full bg-bauhaus-blue/85"
          />
          <div className="relative z-10 h-[370px] aspect-[3/4] overflow-hidden rounded-[24px] shadow-[0_22px_55px_rgba(20,21,25,0.18)]">
            <MediaDropZone
              slotId="field-photo-1"
              accept="image/*"
              defaultSrc="./media/report/image24.jpg"
              defaultAlt="In-person testing with Deaf participant at KLSD"
              hideUploadUntilHover
              isStatic={isStatic}
              className="h-full w-full bg-bauhaus-sand"
              mediaClassName="h-full w-full object-cover"
              placeholder={null}
            />
          </div>
          <div className="relative z-10 mt-3 text-[17px] font-bold text-bauhaus-black">
            KLSD Visit · Mounted-phone session
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 12 — FIELD EVALUATION 2 / 2: REMOTE ONLINE BRIEFING
   ============================================================================ */
function Slide12FieldRemote() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell
      num="12"
      eyebrow="FIELD EVALUATION · 2 OF 3 · REMOTE SESSION"
      title={
        <>
          Remote testing in <span className="text-bauhaus-red">BM &amp; BIM.</span>
        </>
      }
      titleRight={
        <span className="text-[20px] font-extrabold text-bauhaus-black">
          Surfaced Google Play invite friction early.
        </span>
      }
      variant="cream"
      footnote="Source: Remote Bahasa Melayu & Malaysian Sign Language (BIM) briefing [7]."
    >
      <div className="col-span-12 flex justify-center">
        <div className="h-[400px] aspect-[1600/726] max-w-full overflow-hidden rounded-[24px] bg-bauhaus-black shadow-[0_22px_55px_rgba(20,21,25,0.18)]">
          <MediaDropZone
            slotId="field-photo-2"
            accept="image/*"
            defaultSrc="./media/report/image27.jpeg"
            defaultAlt="Remote online Bahasa Melayu and BIM briefing"
            hideUploadUntilHover
            isStatic={isStatic}
            className="h-full w-full"
            mediaClassName="h-full w-full object-cover"
            placeholder={null}
          />
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 13 — FIELD EVALUATION 3 / 3: REAL USER TESTING CLIPS FROM TAHJA
   ============================================================================ */
function Slide13LiveTestingClips() {
  const { isStatic } = useSlideAnimation();

  const clips = [
    {
      label: 'Clip 01 · 13.3s',
      src: './media/testing-clip-1.mp4',
      poster: './media/testing-clip-1-poster.jpg',
      alt: 'KLSD participant signing continuously in Tahja (Clip 01)',
    },
    {
      label: 'Clip 02 · 15.0s',
      src: './media/testing-clip-2.mp4',
      poster: './media/testing-clip-2-poster.jpg',
      alt: 'KLSD participant signing continuously in Tahja (Clip 02)',
    },
  ];

  const cues = [
    {
      dot: 'bg-bauhaus-red',
      title: 'Full face in frame',
      desc: 'Directly explains why Deaf signers requested Hand-Only privacy.',
    },
    {
      dot: 'bg-bauhaus-yellow',
      title: 'Continuous hand flow',
      desc: 'Real signing moves smoothly between Arabic letters without pauses.',
    },
    {
      dot: 'bg-bauhaus-blue',
      title: '13.3s & 15.0s takes',
      desc: 'Watch stop timing & 15s limit leading into our video audit.',
    },
  ];

  return (
    <SlideShell
      num="13"
      eyebrow="FIELD EVALUATION · 3 OF 3 · REAL FOOTAGE"
      title={
        <>
          Real user recordings <span className="text-bauhaus-yellow">from Tahja.</span>
        </>
      }
      variant="dark"
      footnote="Authentic KLSD usability testing clips recorded directly inside Tahja (Dec 2026) [7, 9]."
    >
      {/* Left 7 cols: Both 9:16 portrait clips cleanly side-by-side */}
      <div className="col-span-12 @3xl:col-span-7 flex items-center justify-center gap-6">
        {clips.map((clip) => (
          <div key={clip.label} className="flex flex-col items-center gap-2.5">
            <span className="rounded-full bg-white/15 px-4 py-1 mono text-[13px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-yellow">
              {clip.label}
            </span>
            <div className="h-[390px] aspect-[9/16] overflow-hidden rounded-[22px] bg-black shadow-[0_22px_55px_rgba(0,0,0,0.45)] ring-2 ring-bauhaus-cream/20">
              {isStatic ? (
                <img
                  src={clip.poster}
                  alt={clip.alt}
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  src={clip.src}
                  poster={clip.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover bg-black"
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Right 5 cols: 3 Crisp Observations Connecting Footage to Findings */}
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center">
        <div className="mono text-[13.5px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-yellow mb-4">
          What to Watch For
        </div>
        <div className="divide-y divide-bauhaus-cream/15">
          {cues.map((c) => (
            <div key={c.title} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-start gap-3.5">
                <span className={`mt-2 h-3.5 w-3.5 shrink-0 rounded-full ${c.dot}`} />
                <div>
                  <h3 className="m-0 text-[23px] font-extrabold text-bauhaus-cream">{c.title}</h3>
                  <p className="m-0 mt-1 text-[19px] font-semibold leading-[1.35] text-bauhaus-cream/90">
                    {c.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 14 — KEY FINDING 01: 75% COMPLETED → 25% ERROR-FREE
   ============================================================================ */
function Slide14KeyFindingCompletion() {
  const failures = [
    {
      dot: 'bg-bauhaus-red',
      title: 'Reversed signs',
      detail: 'Signer F finished fastest (2:18) yet reversed 4/4 words + 0.3s empty clip.',
    },
    {
      dot: 'bg-bauhaus-yellow',
      title: 'Repeated recordings',
      detail: 'Signer C repeated 2–6× to timeout; stop cue was unclear.',
    },
    {
      dot: 'bg-bauhaus-blue',
      title: 'Silent data loss',
      detail: 'Signer B logged 0 errors yet lost a clip ending on upload.',
    },
  ];

  return (
    <SlideShell
      num="14"
      eyebrow="KEY FINDING 01 · TASK VIDEO AUDIT (N = 8)"
      title={
        <>
          Completion hid a <span className="text-bauhaus-red">75% error rate.</span>
        </>
      }
      variant="dark"
      footnote="Source: Tahja Task 1 video log (four 2-letter words, 14 errors) [9]."
    >
      <div className="col-span-12 flex flex-col gap-7">
        <div className="flex flex-wrap items-center justify-center gap-6 rounded-3xl bg-white/10 px-8 py-6">
          <div className="flex items-center gap-5">
            <div className="flex h-[126px] w-[126px] shrink-0 items-center justify-center rounded-full bg-bauhaus-blue text-[40px] font-extrabold text-bauhaus-cream tabular">
              75%
            </div>
            <div>
              <div className="text-[28px] font-extrabold text-bauhaus-cream">Completed</div>
              <div className="mono text-[15px] font-bold text-bauhaus-cream/85">6 of 8 signers</div>
            </div>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black mx-2">
            <ArrowRight className="h-6 w-6 stroke-[3]" />
          </div>

          <div className="flex items-center gap-5">
            <div className="flex h-[126px] w-[126px] shrink-0 items-center justify-center rounded-full bg-bauhaus-red text-[40px] font-extrabold text-bauhaus-cream tabular">
              25%
            </div>
            <div>
              <div className="text-[28px] font-extrabold text-bauhaus-yellow">Error-Free</div>
              <div className="mono text-[15px] font-bold text-bauhaus-cream">Only 2 of 8 signers</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 @3xl:grid-cols-3 gap-7">
          {failures.map((f) => (
            <div key={f.title} className="border-t-2 border-bauhaus-cream/25 pt-4">
              <div className="flex items-center gap-3">
                <span className={`h-3.5 w-3.5 rounded-full ${f.dot}`} />
                <h3 className="m-0 text-[24px] font-extrabold text-bauhaus-cream">{f.title}</h3>
              </div>
              <p className="m-0 mt-2 text-[19px] font-semibold leading-[1.38] text-bauhaus-cream/95">
                {f.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 15 — KEY FINDING 02 (EVIDENCE FIRST): SUS ITEM SCORES Q1–Q10
   ============================================================================ */
function Slide15SusQuestions() {
  return (
    <SlideShell
      num="15"
      eyebrow="KEY FINDING 02 · SUS RESPONSES (Q1–Q10)"
      title={
        <>
          SUS item scores <span className="text-bauhaus-blue">(Q1–Q10).</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-bauhaus-black px-4 py-1.5 mono text-[13.5px] font-extrabold text-bauhaus-yellow">
          n = 5 · Adjusted out of 20
        </span>
      }
      variant="cream"
      footnote="Source: Appendix A — Adjusted item scores out of 20 (higher = more favourable) [6]. Next slide: overall score & diagnosis."
    >
      <div className="col-span-12 flex flex-col gap-3.5">
        {SUS_ITEMS.map((item) => {
          const pct = (item.score / 20) * 100;
          const fill =
            item.tone === 'positive'
              ? 'bg-bauhaus-blue'
              : item.tone === 'critical'
                ? 'bg-bauhaus-red'
                : 'bg-bauhaus-black/50';

          return (
            <Reveal key={item.code}>
              <div className="grid grid-cols-12 items-center gap-4">
                <div className="col-span-5 text-[20px] font-bold text-bauhaus-black">
                  <span
                    className={`mr-2.5 mono text-[15.5px] font-extrabold ${
                      item.tone === 'critical' ? 'text-bauhaus-red' : 'text-bauhaus-blue'
                    }`}
                  >
                    {item.code}
                  </span>
                  {item.label}
                </div>
                <div className="col-span-6 h-4 overflow-hidden rounded-full bg-bauhaus-sand">
                  <div className={`h-full rounded-full ${fill}`} style={{ width: `${pct}%` }} />
                </div>
                <div
                  className={`col-span-1 text-right mono text-[18px] font-extrabold tabular ${
                    item.tone === 'critical'
                      ? 'text-bauhaus-red'
                      : item.tone === 'positive'
                        ? 'text-bauhaus-blue'
                        : 'text-bauhaus-black'
                  }`}
                >
                  {item.score}/20
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 16 — KEY FINDING 02 (DIAGNOSIS): SUS 54.0 + TOP 2 COMMUNITY INSIGHTS
   ============================================================================ */
function Slide16SusDiagnosis() {
  const insights = [
    {
      dot: 'bg-bauhaus-red',
      title: 'Hand-only privacy & side posture',
      action: '→ Exclude faces from capture; allow side-of-body framing.',
    },
    {
      dot: 'bg-bauhaus-blue',
      title: 'Static thin diagrams hid motion',
      action: '→ Add bold finger outlines, color arrows & 0.5× slow-mo.',
    },
  ];

  return (
    <SlideShell
      num="16"
      eyebrow="KEY FINDING 02 · SUS VERDICT & DEAF VOICES"
      title={
        <>
          <span className="text-bauhaus-red">Setup &amp; onboarding</span> need improvement.
        </>
      }
      variant="cream"
      footnote="Sources: SUS mean score (n = 5, range 47.5–67.5) [6] & Dec 26 KLSD community session [8]."
    >
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center">
        <div className="rounded-3xl bg-bauhaus-black p-8 text-bauhaus-cream">
          <div className="flex items-center justify-between">
            <span className="mono text-[14px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-yellow">
              Mean SUS Score
            </span>
            <span className="rounded-full bg-white/15 px-4 py-1 mono text-[14px] font-extrabold text-bauhaus-cream">
              n = 5
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="numeral text-bauhaus-red" style={{ fontSize: '92px' }}>
              54.0
            </span>
            <span className="text-[28px] font-bold text-bauhaus-cream/75">/ 100</span>
          </div>

          <p className="m-0 mt-5 border-t border-bauhaus-cream/20 pt-5 text-[23px] font-extrabold leading-[1.3] text-bauhaus-yellow">
            Setup and onboarding need improvement.
          </p>
          <p className="m-0 mt-2 text-[18px] font-semibold text-bauhaus-cream/90">
            Q3 &amp; Q9 scored high (14/20) — Q10 initial learning effort (6/20) pulled the mean
            down.
          </p>
        </div>
      </div>

      <div className="col-span-12 @3xl:col-span-6 @3xl:col-start-7 flex flex-col justify-center gap-6">
        <div className="mono text-[14px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-blue">
          Top 2 Deaf Community Insights Driving Redesign
        </div>

        <div className="flex flex-col gap-5">
          {insights.map((item) => (
            <div key={item.title} className="rounded-3xl bg-bauhaus-sand/80 p-6">
              <div className="flex items-center gap-3.5">
                <span className={`h-4 w-4 shrink-0 rounded-full ${item.dot}`} />
                <h3 className="m-0 text-[25px] font-extrabold text-bauhaus-black">{item.title}</h3>
              </div>
              <p className="m-0 mt-2.5 pl-7 text-[21px] font-bold leading-[1.35] text-bauhaus-blue">
                {item.action}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDES 16–20 — AUTHENTIC SIDE-BY-SIDE BEFORE & AFTER REDESIGNS (HIJAIYAH V2)
   ============================================================================ */
function BeforeAfterSlide({ item }: { item: BeforeAfterCase }) {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell
      num={item.slideNum}
      eyebrow={`BEFORE & AFTER · ${item.index} OF 05 · HIJAIYAH V2`}
      title={item.title}
      titleRight={
        <span className="rounded-full bg-bauhaus-blue/15 px-4 py-1.5 mono text-[13px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-blue">
          {item.severity}
        </span>
      }
      variant="cream"
      footnote={item.sourceNote}
    >
      {/* Left 7 cols: Direct Pixel-for-Pixel BEFORE → AFTER Side-by-Side Comparison */}
      <div className="col-span-12 @3xl:col-span-7 flex items-center justify-center gap-5">
        {/* BEFORE Phone */}
        <div className="flex flex-col items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full bg-bauhaus-red/15 px-4 py-1 mono text-[13px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-red">
            <span className="h-2.5 w-2.5 rounded-full bg-bauhaus-red" />
            Before
          </span>
          <div className="h-[385px] w-[195px] overflow-hidden rounded-[22px] bg-white p-1 shadow-[0_18px_42px_rgba(20,21,25,0.14)] ring-1 ring-bauhaus-black/15">
            <MediaDropZone
              slotId={`before-${item.id}`}
              accept="image/*"
              defaultSrc={item.beforeSrc}
              defaultAlt={item.beforeAlt}
              hideUploadUntilHover
              isStatic={isStatic}
              className="h-full w-full rounded-[18px] bg-white"
              mediaClassName="h-full w-full object-contain object-center"
              placeholder={null}
            />
          </div>
        </div>

        {/* Center Bauhaus Arrow */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black mt-7">
          <ArrowRight className="h-6 w-6 stroke-[3]" />
        </div>

        {/* AFTER Phone (Prominent Highlight Ring) */}
        <div className="flex flex-col items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full bg-bauhaus-blue px-4 py-1 mono text-[13px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-cream">
            <span className="h-2.5 w-2.5 rounded-full bg-bauhaus-yellow" />
            After · v2
          </span>
          <div className="h-[385px] w-[195px] overflow-hidden rounded-[22px] bg-white p-1 shadow-[0_22px_50px_rgba(26,72,150,0.22)] ring-2 ring-bauhaus-blue">
            <MediaDropZone
              slotId={`after-${item.id}`}
              accept="image/*"
              defaultSrc={item.afterSrc}
              defaultAlt={item.afterAlt}
              hideUploadUntilHover
              isStatic={isStatic}
              className="h-full w-full rounded-[18px] bg-white"
              mediaClassName="h-full w-full object-contain object-center"
              placeholder={null}
            />
          </div>
        </div>
      </div>

      {/* Right 5 cols: Crisp Projection-Readable UX Improvements & Impact */}
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center gap-5">
        <div className="rounded-3xl bg-bauhaus-sand/80 p-6">
          <div className="mono text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-blue mb-3.5">
            Key UI Upgrades
          </div>
          <ul className="m-0 flex flex-col gap-3.5 pl-0 list-none">
            {item.changes.map((c) => (
              <li
                key={c}
                className="flex items-start gap-2.5 text-[20px] font-extrabold leading-[1.3] text-bauhaus-black"
              >
                <Check className="mt-1 h-5 w-5 shrink-0 text-bauhaus-blue stroke-[3]" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-l-4 border-bauhaus-red pl-5">
          <div className="mono text-[13px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-red">
            User Impact
          </div>
          <p className="m-0 mt-1 text-[20px] font-bold leading-[1.35] text-bauhaus-black">
            {item.impact}
          </p>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide17Redesign01() {
  return <BeforeAfterSlide item={BEFORE_AFTER_CASES[0]} />;
}
function Slide18Redesign02() {
  return <BeforeAfterSlide item={BEFORE_AFTER_CASES[1]} />;
}
function Slide19Redesign03() {
  return <BeforeAfterSlide item={BEFORE_AFTER_CASES[2]} />;
}
function Slide20Redesign04() {
  return <BeforeAfterSlide item={BEFORE_AFTER_CASES[3]} />;
}
function Slide21Redesign05() {
  return <BeforeAfterSlide item={BEFORE_AFTER_CASES[4]} />;
}

/* ============================================================================
   SLIDE 22 — PROJECT MONTAGE VIDEO (RESERVED 16:9 CINEMA STAGE)
   ============================================================================ */
function Slide22MontageVideo() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell
      num="22"
      eyebrow="PROJECT MONTAGE · VIDEO SHOWCASE"
      title={
        <>
          HijaiyahHand &amp; Tahja{' '}
          <span className="text-bauhaus-yellow">in action.</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-white/15 px-4 py-1.5 mono text-[13px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-yellow">
          16:9 Video Slot · MP4 / MOV
        </span>
      }
      variant="dark"
      footnote="Drag & drop your montage video directly onto the cinema frame (or save into public/media/montage.mp4)."
      background={
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -bottom-24 h-[280px] w-[280px] rounded-full bg-bauhaus-blue/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-16 h-[180px] w-[180px] rounded-full bg-bauhaus-red/25"
          />
        </>
      }
    >
      <div className="col-span-12 flex justify-center">
        <MediaDropZone
          slotId="montage-video"
          accept="video/*,image/*"
          uploadLabel="DROP VIDEO"
          isStatic={isStatic}
          className="h-[420px] aspect-video max-w-full rounded-[24px] border-2 border-dashed border-bauhaus-yellow/65 bg-black/75 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
          mediaClassName="h-full w-full object-contain bg-black"
          placeholder={
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black">
                <Film className="h-9 w-9 stroke-[2.3]" />
              </div>
              <div className="text-[28px] font-extrabold tracking-[-0.02em] text-bauhaus-cream">
                Montage Video Reserved
              </div>
              <p className="m-0 max-w-[38ch] text-[20px] font-semibold leading-[1.38] text-bauhaus-cream/85">
                Drag &amp; drop your <strong className="text-bauhaus-yellow">.mp4 / .mov</strong>{' '}
                montage here to play with full controls.
              </p>
              <div className="mt-1 flex items-center gap-3 mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-cream/70">
                <span>KLSD Visits</span>
                <span>·</span>
                <span>Continuous Signing</span>
                <span>·</span>
                <span>Prototype Highlights</span>
              </div>
            </div>
          }
        />
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 23 — VALIDATION PROTOCOL & CLOSING TAKEAWAY
   ============================================================================ */
function Slide23Closing() {
  const metrics = [
    { num: '01', title: 'Error-Free Rate', desc: 'Separate from raw finish rate' },
    { num: '02', title: 'RTL Order Accuracy', desc: 'Zero reversed Arabic words' },
    { num: '03', title: 'Playable Uploads', desc: 'Local vs server copy verified' },
    { num: '04', title: 'Independent Save', desc: 'Setup help logged separately' },
  ];

  return (
    <SlideShell
      num="23"
      eyebrow="ROUND TWO VALIDATION & CLOSING"
      title="Four honest metrics for Round Two."
      variant="blue"
      background={
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[10%] -bottom-[22%] h-[420px] w-[420px] rounded-full bg-bauhaus-yellow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[18%] top-[14%] h-[110px] w-[110px] rounded-full bg-bauhaus-red"
          />
        </>
      }
    >
      <div className="col-span-12 @3xl:col-span-6 flex flex-col justify-center gap-5">
        <span className="inline-block w-fit rounded-full bg-white/15 px-4 py-1.5 mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-yellow">
          Next Trial · 5–8 DHH Users (45+ &amp; Handheld)
        </span>

        <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-bauhaus-cream/25 pt-5">
          {metrics.map((m) => (
            <div key={m.num}>
              <div className="mono text-[14px] font-extrabold text-bauhaus-yellow">{m.num}</div>
              <div className="mt-1 text-[23px] font-extrabold text-bauhaus-cream">{m.title}</div>
              <div className="mt-1 text-[18px] font-semibold leading-[1.32] text-bauhaus-cream">
                {m.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-12 @3xl:col-span-5 @3xl:col-start-8 flex flex-col justify-center">
        <div className="rounded-3xl bg-bauhaus-black/95 p-7 text-bauhaus-cream shadow-[0_24px_60px_rgba(0,0,0,0.25)]">
          <div className="mono text-[13px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-yellow">
            Core UX Takeaway
          </div>
          <p className="m-0 mt-3 text-[28px] font-extrabold leading-[1.2] tracking-[-0.02em] text-bauhaus-cream">
            Accessible UX is measured by{' '}
            <span className="text-bauhaus-yellow">reliable outcomes</span> — not finished tasks.
          </p>

          <div className="mt-5">
            <div className="mono text-[12px] font-bold uppercase tracking-[0.12em] text-bauhaus-cream/85 mb-2">
              Download Live App · Tahja
            </div>
            <StoreBadges dark />
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-bauhaus-cream/20 pt-4">
            <div>
              <div className="text-[20px] font-extrabold text-bauhaus-cream">Thank you — Q&amp;A</div>
              <div className="mono text-[13px] font-bold text-bauhaus-cream/90">
                {DECK_CONFIG.presenter} · OCC3 Group 3 · UM
              </div>
            </div>
            <BauhausTriad size={10} />
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

export const SLIDE_COMPONENTS: React.ComponentType[] = [
  Slide01Cover,
  Slide02StakeholderNeeds,
  Slide03Problem,
  Slide04TahjaLive,
  Slide05TwoGoals,
  Slide06ResearchDesign1,
  Slide07ResearchDesign2,
  Slide08Personas,
  Slide09Architecture,
  Slide10DesignSystem,
  Slide11FieldInPerson,
  Slide12FieldRemote,
  Slide13LiveTestingClips,
  Slide14KeyFindingCompletion,
  Slide15SusQuestions,
  Slide16SusDiagnosis,
  Slide17Redesign01,
  Slide18Redesign02,
  Slide19Redesign03,
  Slide20Redesign04,
  Slide21Redesign05,
  Slide22MontageVideo,
  Slide23Closing,
];
