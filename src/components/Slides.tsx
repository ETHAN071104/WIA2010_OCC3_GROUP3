import React from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Film,
  MessageCircleQuestion,
  RotateCcw,
  Smartphone,
  User,
} from 'lucide-react';
import {
  BEFORE_AFTER_CASES,
  BeforeAfterCase,
  DECK_CONFIG,
  PERSONAS,
  PersonaSlideData,
  SUS_ITEMS,
} from '../data/deckData';
import {
  AnimatedMotionSprite,
  AudioQuranSprite,
  CameraHandSprite,
  HardwareCostSprite,
  LimitedDatasetSprite,
  MotionArrowsSprite,
  PrivacyCropSprite,
  RepeatLoopDiagram,
  ReversedOrderDiagram,
  SmartGloveSprite,
  TruncatedUploadDiagram,
  VisualEyeSprite,
} from './BauhausSprites';
import { MediaDropZone } from './MediaContext';
import {
  BauhausTriad,
  CountUp,
  Reveal,
  SlideShell,
  useSlideAnimation,
} from './MotionPrimitives';

/** Minimal Apple & Play Store badges (used ONLY on Slide 04 Tahja showcase) */
function StoreBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="inline-flex items-center gap-2.5 rounded-full bg-bauhaus-black px-5 py-2.5 text-bauhaus-cream">
        <svg className="h-5 w-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
        </svg>
        <span className="text-[16px] font-bold">App Store</span>
      </div>

      <div className="inline-flex items-center gap-2.5 rounded-full bg-bauhaus-black px-5 py-2.5 text-bauhaus-cream">
        <svg className="h-5 w-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.525.235-.996.609-1.34zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
        </svg>
        <span className="text-[16px] font-bold">Google Play</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 01 — COVER: CENTERED FOCAL BAUHAUS COVER (ZERO TINY CORNER BLOATWARE)
   ============================================================================ */
function Slide01Cover() {
  return (
    <div className="relative h-full w-full overflow-hidden bauhaus-canvas text-bauhaus-black">
      {/* Balanced architectural Bauhaus spheres framing the centered focal point */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-bauhaus-blue"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -bottom-28 h-[320px] w-[320px] rounded-full bg-bauhaus-yellow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[13%] bottom-[14%] h-[115px] w-[115px] rounded-full bg-bauhaus-red"
      />

      <div className="slide-scroll relative z-10 flex h-full items-center justify-center px-10 pb-[44px] pt-6">
        <div className="mx-auto flex max-w-[960px] flex-col items-center text-center">
          <div className="inline-flex items-center gap-3 rounded-full bg-bauhaus-black px-6 py-2 text-bauhaus-cream">
            <BauhausTriad size={11} />
            <span className="mono text-[16px] font-extrabold uppercase tracking-[0.12em]">
              {DECK_CONFIG.course}
            </span>
          </div>

          <h1
            className="swiss-hero m-0 mt-7 text-bauhaus-black"
            style={{ fontSize: 'clamp(70px, 8.6cqw, 128px)' }}
          >
            HijaiyahHand<span className="text-bauhaus-red">.</span>
          </h1>

          <p className="m-0 mt-5 text-[clamp(26px,2.5cqw,36px)] font-bold leading-[1.28] text-bauhaus-black max-w-[30ch]">
            Visual-first UX for{' '}
            <span className="text-bauhaus-blue font-extrabold">continuous Arabic</span>{' '}
            fingerspelling.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-10 border-t border-bauhaus-black/15 pt-6">
            <div>
              <div className="mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-slate">
                Presenter
              </div>
              <div className="mt-0.5 text-[21px] font-extrabold text-bauhaus-black">
                {DECK_CONFIG.presenter}
              </div>
            </div>
            <div>
              <div className="mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-slate">
                Stakeholder
              </div>
              <div className="mt-0.5 text-[21px] font-extrabold text-bauhaus-black">
                {DECK_CONFIG.stakeholder}
              </div>
            </div>
            <div>
              <div className="mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-slate">
                Live App
              </div>
              <div className="mt-0.5 text-[21px] font-extrabold text-bauhaus-blue">
                Tahja · iOS &amp; Android
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 02 — STAKEHOLDER NEEDS: SMART GLOVE → PHONE CAMERA SPRITES
   ============================================================================ */
function Slide02StakeholderNeeds() {
  const rules = [
    { dot: 'bg-bauhaus-blue', title: '100% visual, one task per screen' },
    { dot: 'bg-bauhaus-red', title: 'Target word = locked AI label' },
    { dot: 'bg-bauhaus-yellow', title: 'Never fake unvalidated AI scores' },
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
    >
      {/* Left 7 col: Illustrated Glove -> Phone Camera Visual Story */}
      <div className="col-span-12 @3xl:col-span-7 flex items-center justify-center gap-5">
        <div className="flex flex-1 flex-col items-center rounded-3xl bg-white/80 p-6 text-center shadow-sm">
          <SmartGloveSprite className="h-[135px] w-[135px]" />
          <div className="mt-4 text-[26px] font-extrabold text-bauhaus-black">Smart Glove</div>
          <p className="m-0 mt-1.5 text-[19px] font-semibold text-bauhaus-slate">
            Costly hardware to buy
          </p>
        </div>

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black">
          <ArrowRight className="h-7 w-7 stroke-[3]" />
        </div>

        <div className="flex flex-1 flex-col items-center rounded-3xl bg-bauhaus-blue/10 p-6 text-center ring-2 ring-bauhaus-blue">
          <CameraHandSprite className="h-[135px] w-[135px]" />
          <div className="mt-4 text-[26px] font-extrabold text-bauhaus-blue">Phone Camera</div>
          <p className="m-0 mt-1.5 text-[19px] font-semibold text-bauhaus-black">
            MediaPipe · Zero cost
          </p>
        </div>
      </div>

      {/* Right 5 col: 3 Minimal Bold Rules */}
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center">
        <div className="mono text-[14px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-red mb-4">
          3 Stakeholder UX Rules
        </div>
        <div className="flex flex-col gap-4">
          {rules.map((r) => (
            <div
              key={r.title}
              className="flex items-center gap-4 rounded-2xl bg-white/85 px-5 py-4 shadow-sm"
            >
              <span className={`h-4 w-4 shrink-0 rounded-full ${r.dot}`} />
              <span className="text-[22px] font-extrabold leading-tight text-bauhaus-black">
                {r.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 03 — EXISTING GAPS: 3 CUSTOM VECTOR SPRITES (ZERO EMOJIS, ULTRA-BRIEF)
   ============================================================================ */
function Slide03Problem() {
  const gaps = [
    {
      sprite: <HardwareCostSprite className="h-[145px] w-[145px]" />,
      title: 'Hardware Cost',
      sub: 'Smart gloves exclude learners',
      accent: 'text-bauhaus-red',
    },
    {
      sprite: <AudioQuranSprite className="h-[145px] w-[145px]" />,
      title: 'Audio-Only Apps',
      sub: 'Zero visual feedback for Deaf',
      accent: 'text-bauhaus-blue',
    },
    {
      sprite: <AnimatedMotionSprite className="h-[145px] w-[145px]" />,
      title: 'Misses Transitions',
      sub: 'Static photos skip finger flow',
      accent: 'text-bauhaus-black',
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
    >
      <div className="col-span-12 grid grid-cols-1 @3xl:grid-cols-3 gap-7">
        {gaps.map((g) => (
          <div
            key={g.title}
            className="flex flex-col items-center rounded-3xl bg-white/85 p-8 text-center shadow-sm"
          >
            {g.sprite}
            <h3 className={`m-0 mt-5 text-[29px] font-extrabold tracking-[-0.02em] ${g.accent}`}>
              {g.title}
            </h3>
            <p className="m-0 mt-2 text-[20px] font-bold text-bauhaus-slate">{g.sub}</p>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 04 — LIVE PRODUCT: TAHJA (QUIETER SUBTEXT PER FEEDBACK)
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
    >
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center gap-5">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-bauhaus-blue/15 px-4 py-1.5 mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-blue">
          <Smartphone className="h-4 w-4" />
          Real Shipped Build
        </span>

        <p className="m-0 text-[26px] font-extrabold leading-[1.3] text-bauhaus-black">
          Already downloadable for real Deaf testers today.
        </p>

        <p className="m-0 text-[16px] font-semibold leading-[1.4] text-bauhaus-slate">
          HijaiyahHand is our HCI UX design guiding Tahja’s next iteration.
        </p>

        <StoreBadges />
      </div>

      <div className="col-span-12 @3xl:col-span-7 flex flex-col items-center justify-center">
        <div className="w-full overflow-hidden rounded-[24px] bg-bauhaus-black shadow-[0_20px_50px_rgba(20,21,25,0.16)]">
          <MediaDropZone
            slotId="tahja-official-poster"
            accept="image/*"
            defaultSrc="./media/tahja-poster.jpg"
            defaultAlt="Tahja official poster"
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
   SLIDE 05 — TWO CLEAR GOALS (LIGHT PAPER CANVAS + EYE & DATASET SPRITES!)
   ============================================================================ */
function Slide05TwoGoals() {
  return (
    <SlideShell
      num="05"
      eyebrow="PROJECT GOALS"
      title={
        <>
          Two clear goals: <span className="text-bauhaus-blue">learning &amp; data.</span>
        </>
      }
    >
      <div className="col-span-12 flex flex-col gap-6">
        <div className="grid grid-cols-1 @xl:grid-cols-2 gap-7">
          {/* Goal 1 with Visual Eye Sprite */}
          <div className="flex items-start gap-5 rounded-3xl bg-white/90 p-7 shadow-sm ring-2 ring-bauhaus-blue/25">
            <VisualEyeSprite className="h-[112px] w-[112px] shrink-0" />
            <div>
              <div className="mono text-[13px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-blue">
                Goal 01 · Learning
              </div>
              <h3 className="m-0 mt-1.5 text-[29px] font-extrabold leading-[1.15] text-bauhaus-black">
                Visual-First Practice
              </h3>
              <p className="m-0 mt-2 text-[20px] font-semibold leading-[1.35] text-bauhaus-slate">
                Learn all <strong>28 Hijaiyah letters</strong> and continuous signing without sound.
              </p>
            </div>
          </div>

          {/* Goal 2 with Limited Dataset Sprite */}
          <div className="flex items-start gap-5 rounded-3xl bg-white/90 p-7 shadow-sm ring-2 ring-bauhaus-red/25">
            <LimitedDatasetSprite className="h-[112px] w-[112px] shrink-0" />
            <div>
              <div className="mono text-[13px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-red">
                Goal 02 · AI Research
              </div>
              <h3 className="m-0 mt-1.5 text-[29px] font-extrabold leading-[1.15] text-bauhaus-black">
                Limited Public Datasets
              </h3>
              <p className="m-0 mt-2 text-[20px] font-semibold leading-[1.35] text-bauhaus-slate">
                Collect consented continuous word sequences to train future AI.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-bauhaus-yellow px-7 py-4 text-bauhaus-black">
          <span className="h-4 w-4 shrink-0 rounded-full bg-bauhaus-red" />
          <p className="m-0 text-[23px] font-extrabold">
            One misread letter changes the meaning of a Qur’anic verse.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   REUSABLE MINIMALIST CHAPTER DIVIDER SLIDE (PURE BAUHAUS TYPOGRAPHY)
   ============================================================================ */
function ChapterDividerSlide({
  num,
  eyebrow,
  children,
}: {
  num: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <SlideShell
      num={num}
      eyebrow={eyebrow}
      background={
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full bg-bauhaus-blue/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -bottom-24 h-[300px] w-[300px] rounded-full bg-bauhaus-yellow/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[14%] bottom-[16%] h-[88px] w-[88px] rounded-full bg-bauhaus-red/90"
          />
        </>
      }
    >
      <div className="col-span-12 flex flex-col items-center justify-center text-center py-6">
        <BauhausTriad size={14} />
        <h2
          className="swiss-hero m-0 mt-7 text-bauhaus-black whitespace-nowrap"
          style={{ fontSize: 'clamp(64px, 8.0cqw, 120px)' }}
        >
          {children}
        </h2>
      </div>
    </SlideShell>
  );
}

function Slide06DividerUserResearch() {
  return (
    <ChapterDividerSlide num="06" eyebrow="SECTION 01">
      User <span className="text-bauhaus-blue">Research</span>
    </ChapterDividerSlide>
  );
}

/* ============================================================================
   SLIDE 07 — RESEARCH → DESIGN (1 / 2): BIGGER % & BULLETS, NO 57/58 BLOAT, RIGHT TITLE
   ============================================================================ */
function Slide07ResearchDesign1() {
  const rows = [
    {
      stat: '98.3%',
      circleBg: 'bg-bauhaus-red text-bauhaus-cream',
      finding: 'Deaf or hard of hearing',
      decision: '100% Visual-First UI',
      decisionSub: 'Zero audio reliance',
    },
    {
      stat: '72.9%',
      circleBg: 'bg-bauhaus-blue text-bauhaus-cream',
      finding: 'Aged 45 or above',
      decision: 'Larger Arabic Text',
      decisionSub: 'Calm, unhurried pace',
    },
  ];

  return (
    <SlideShell
      num="07"
      eyebrow="USER RESEARCH → DESIGN (1 / 2)"
      titleAlign="right"
      title={
        <>
          Research drove <span className="text-bauhaus-blue">visual rules.</span>
        </>
      }
    >
      <div className="col-span-12 flex flex-col gap-6">
        {rows.map((r) => (
          <div
            key={r.stat}
            className="grid grid-cols-12 items-center gap-4 rounded-3xl bg-white/85 p-5 shadow-sm"
          >
            <div className="col-span-6 flex items-center gap-6">
              <div
                className={`flex h-[142px] w-[142px] shrink-0 items-center justify-center rounded-full text-[38px] font-extrabold tabular ${r.circleBg}`}
              >
                <CountUp value={r.stat} />
              </div>
              <div className="text-[31px] font-extrabold leading-[1.12] text-bauhaus-black">
                {r.finding}
              </div>
            </div>

            <div className="col-span-1 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black">
                <ArrowRight className="h-7 w-7 stroke-[3]" />
              </div>
            </div>

            <div className="col-span-5 rounded-2xl bg-bauhaus-sand/75 px-6 py-5">
              <div className="text-[28px] font-extrabold leading-tight text-bauhaus-blue">
                {r.decision}
              </div>
              <div className="mt-1 text-[20px] font-bold text-bauhaus-slate">{r.decisionSub}</div>
            </div>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 08 — RESEARCH → DESIGN (2 / 2): SAME BOLD HIGH-IMPACT FORMAT
   ============================================================================ */
function Slide08ResearchDesign2() {
  const rows = [
    {
      stat: '57.9%',
      circleBg: 'bg-bauhaus-yellow text-bauhaus-black',
      finding: 'Sign continuously',
      decision: 'Whole-Word Recording',
      decisionSub: 'No forced letter pauses',
    },
    {
      stat: '51.7%',
      circleBg: 'bg-bauhaus-black text-bauhaus-cream',
      finding: 'Hold phone in one hand',
      decision: 'Support Handheld Use',
      decisionSub: 'Not desk stand only',
    },
  ];

  return (
    <SlideShell
      num="08"
      eyebrow="USER RESEARCH → DESIGN (2 / 2)"
      titleAlign="right"
      title={
        <>
          Signing habits shaped <span className="text-bauhaus-red">ergonomics.</span>
        </>
      }
    >
      <div className="col-span-12 flex flex-col gap-6">
        {rows.map((r) => (
          <div
            key={r.stat}
            className="grid grid-cols-12 items-center gap-4 rounded-3xl bg-white/85 p-5 shadow-sm"
          >
            <div className="col-span-6 flex items-center gap-6">
              <div
                className={`flex h-[142px] w-[142px] shrink-0 items-center justify-center rounded-full text-[38px] font-extrabold tabular ${r.circleBg}`}
              >
                <CountUp value={r.stat} />
              </div>
              <div className="text-[31px] font-extrabold leading-[1.12] text-bauhaus-black">
                {r.finding}
              </div>
            </div>

            <div className="col-span-1 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black">
                <ArrowRight className="h-7 w-7 stroke-[3]" />
              </div>
            </div>

            <div className="col-span-5 rounded-2xl bg-bauhaus-sand/75 px-6 py-5">
              <div className="text-[28px] font-extrabold leading-tight text-bauhaus-red">
                {r.decision}
              </div>
              <div className="mt-1 text-[20px] font-bold text-bauhaus-slate">{r.decisionSub}</div>
            </div>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDES 08–10 — INDIVIDUAL PERSONA SLIDES (LARGE EXTENDED PORTRAIT + MINIMAL COPY)
   ============================================================================ */
function PersonaSingleSlide({ p }: { p: PersonaSlideData }) {
  return (
    <SlideShell
      num={p.slideNum}
      eyebrow={`USER PERSONA · ${p.index}`}
      title={
        <>
          {p.name}, <span className={p.accentText}>Age {p.age}</span>
        </>
      }
    >
      {/* Left 5 cols: Huge Extended Persona Portrait */}
      <div className="col-span-12 @3xl:col-span-5 flex items-center justify-center">
        <div className="relative">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -left-5 -bottom-5 h-[140px] w-[140px] rounded-full opacity-80 ${p.accentBg}`}
          />
          <div className="relative z-10 h-[380px] w-[380px] overflow-hidden rounded-[36px] bg-white shadow-[0_24px_60px_rgba(20,21,25,0.16)]">
            <img
              src={p.avatar}
              alt={p.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Right 6 cols: Ultra-brief, giant readable takeaway */}
      <div className="col-span-12 @3xl:col-span-6 @3xl:col-start-7 flex flex-col justify-center gap-6">
        <span className="inline-block w-fit rounded-full bg-bauhaus-black px-5 py-1.5 mono text-[14px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-yellow">
          {p.role}
        </span>

        <p className="m-0 text-[32px] font-extrabold leading-[1.24] tracking-[-0.02em] text-bauhaus-black">
          “{p.summary}”
        </p>

        <div className="flex items-center gap-4 rounded-2xl bg-white/90 px-6 py-5 shadow-sm ring-2 ring-bauhaus-blue/25">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bauhaus-blue text-bauhaus-cream">
            <ArrowRight className="h-6 w-6 stroke-[3]" />
          </div>
          <div>
            <div className="mono text-[13px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-blue">
              Key Feature Needed
            </div>
            <div className="text-[25px] font-extrabold text-bauhaus-black">{p.designFix}</div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide09DividerUserPersona() {
  return (
    <ChapterDividerSlide num="09" eyebrow="SECTION 02">
      User <span className="text-bauhaus-red">Persona</span>
    </ChapterDividerSlide>
  );
}

function Slide10PersonaAiman() {
  return <PersonaSingleSlide p={PERSONAS[0]} />;
}
function Slide11PersonaAishah() {
  return <PersonaSingleSlide p={PERSONAS[1]} />;
}
function Slide12PersonaFaizal() {
  return <PersonaSingleSlide p={PERSONAS[2]} />;
}

/* ============================================================================
   SLIDE 13 — SELF-CRITIQUE: AGE-GAP VISUAL COMPARISON CHART
   ============================================================================ */
function Slide13AgeGapCritique() {
  return (
    <SlideShell
      num="13"
      eyebrow="CRITICAL UX REFLECTION"
      title={
        <>
          One honest gap: <span className="text-bauhaus-red">age representation.</span>
        </>
      }
    >
      <div className="col-span-12 flex flex-col gap-7">
        {/* Visual Comparison Bars */}
        <div className="flex flex-col gap-5 rounded-3xl bg-white/90 p-8 shadow-sm">
          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-[26px] font-extrabold text-bauhaus-black">
                Survey Respondents Aged 45+
              </span>
              <span className="text-[36px] font-extrabold text-bauhaus-blue tabular">72.9%</span>
            </div>
            <div className="mt-3 h-7 w-full overflow-hidden rounded-full bg-bauhaus-sand">
              <div className="h-full rounded-full bg-bauhaus-blue" style={{ width: '72.9%' }} />
            </div>
          </div>

          <div className="pt-2">
            <div className="flex items-baseline justify-between">
              <span className="text-[26px] font-extrabold text-bauhaus-black">
                Current Personas Aged 45+ (Ages 28, 34, 42)
              </span>
              <span className="text-[36px] font-extrabold text-bauhaus-red tabular">0%</span>
            </div>
            <div className="mt-3 h-7 w-full overflow-hidden rounded-full bg-bauhaus-sand ring-2 ring-bauhaus-red/30">
              <div className="h-full rounded-full bg-bauhaus-red" style={{ width: '10px' }} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-bauhaus-yellow px-7 py-5 text-bauhaus-black">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bauhaus-black text-bauhaus-yellow">
            <ArrowRight className="h-6 w-6 stroke-[3]" />
          </div>
          <p className="m-0 text-[24px] font-extrabold">
            Action: Round Two explicitly recruits older 45+ beginners to verify readability &amp; pace.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide14DividerAppArchitecture() {
  return (
    <ChapterDividerSlide num="14" eyebrow="SECTION 03">
      App <span className="text-bauhaus-blue">Architecture</span>
    </ChapterDividerSlide>
  );
}

/* ============================================================================
   SLIDE 15 — MODE 1 OF 2: RESEARCH RECORDING (3 KEY REAL UI SCREENS!)
   ============================================================================ */
function Slide15ModeResearch() {
  const { isStatic } = useSlideAnimation();
  const steps = [
    {
      num: '01',
      label: 'Voluntary Consent',
      slotId: 'mode1-step1',
      src: './media/report/image7.jpg',
    },
    {
      num: '02',
      label: 'Locked-Word Take',
      slotId: 'mode1-step2',
      src: './media/report/image12.jpg',
    },
    {
      num: '03',
      label: 'Review & Save',
      slotId: 'mode1-step3',
      src: './media/report/image13.jpg',
    },
  ];

  return (
    <SlideShell
      num="15"
      eyebrow="APP ARCHITECTURE · MODE 1 OF 2"
      title={
        <>
          Mode 1: <span className="text-bauhaus-blue">Research Recording.</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-bauhaus-blue px-5 py-1.5 mono text-[14px] font-extrabold text-bauhaus-cream">
          Locked AI Label
        </span>
      }
    >
      <div className="col-span-12 flex items-center justify-center gap-6">
        {steps.map((s, idx) => (
          <React.Fragment key={s.num}>
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bauhaus-blue mono text-[14px] font-extrabold text-bauhaus-cream">
                  {s.num}
                </span>
                <span className="text-[22px] font-extrabold text-bauhaus-black">{s.label}</span>
              </div>
              <div className="h-[395px] w-[190px] overflow-hidden rounded-[24px] bg-white p-1.5 shadow-[0_18px_45px_rgba(26,72,150,0.16)] ring-2 ring-bauhaus-blue/30">
                <MediaDropZone
                  slotId={s.slotId}
                  accept="image/*"
                  defaultSrc={s.src}
                  defaultAlt={s.label}
                  hideUploadUntilHover
                  isStatic={isStatic}
                  className="h-full w-full rounded-[18px] bg-white"
                  mediaClassName="h-full w-full object-contain object-center bg-white"
                  placeholder={null}
                />
              </div>
            </div>
            {idx < steps.length - 1 && (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black mt-8">
                <ArrowRight className="h-6 w-6 stroke-[3]" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 16 — MODE 2 OF 2: SELF-PACED PRACTICE (3 KEY REAL UI SCREENS!)
   ============================================================================ */
function Slide16ModePractice() {
  const { isStatic } = useSlideAnimation();
  const steps = [
    {
      num: '01',
      label: '28-Letter Dictionary',
      slotId: 'mode2-step1',
      src: './media/report/image19.jpg',
    },
    {
      num: '02',
      label: '0.5× Motion Guide',
      slotId: 'mode2-step2',
      src: './media/report/image20.jpg',
    },
    {
      num: '03',
      label: 'Free Sandbox',
      slotId: 'mode2-step3',
      src: './media/report/image21.jpg',
    },
  ];

  return (
    <SlideShell
      num="16"
      eyebrow="APP ARCHITECTURE · MODE 2 OF 2"
      title={
        <>
          Mode 2: <span className="text-bauhaus-red">Free Practice.</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-bauhaus-yellow px-5 py-1.5 mono text-[14px] font-extrabold text-bauhaus-black">
          Zero Data Risk · Undo Anytime
        </span>
      }
    >
      <div className="col-span-12 flex items-center justify-center gap-6">
        {steps.map((s, idx) => (
          <React.Fragment key={s.num}>
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bauhaus-red mono text-[14px] font-extrabold text-bauhaus-cream">
                  {s.num}
                </span>
                <span className="text-[22px] font-extrabold text-bauhaus-black">{s.label}</span>
              </div>
              <div className="h-[395px] w-[190px] overflow-hidden rounded-[24px] bg-white p-1.5 shadow-[0_18px_45px_rgba(20,21,25,0.14)] ring-2 ring-bauhaus-red/30">
                <MediaDropZone
                  slotId={s.slotId}
                  accept="image/*"
                  defaultSrc={s.src}
                  defaultAlt={s.label}
                  hideUploadUntilHover
                  isStatic={isStatic}
                  className="h-full w-full rounded-[18px] bg-white"
                  mediaClassName="h-full w-full object-contain object-center bg-white"
                  placeholder={null}
                />
              </div>
            </div>
            {idx < steps.length - 1 && (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black mt-8">
                <ArrowRight className="h-6 w-6 stroke-[3]" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 17 — VISUAL & ACCESSIBILITY CRAFT (LIGHT CANVAS, NO HEX BLOATWARE!)
   ============================================================================ */
function Slide17DesignSystem() {
  return (
    <SlideShell
      num="17"
      eyebrow="VISUAL DESIGN & ACCESSIBILITY"
      title={
        <>
          Built for <span className="text-bauhaus-blue">instant readability.</span>
        </>
      }
    >
      {/* Left 6 cols: Live WCAG Contrast Proof + Triple-Coded Status */}
      <div className="col-span-12 @3xl:col-span-6 flex flex-col justify-center gap-6">
        {/* Clean live button specimen demonstrating 6.1:1 WCAG AA */}
        <div className="rounded-3xl bg-white/90 p-7 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-[46px] font-extrabold leading-none text-bauhaus-green tabular">
                6.1 : 1
              </div>
              <div className="mt-1.5 text-[21px] font-extrabold text-bauhaus-black">
                WCAG AA Verified Contrast
              </div>
            </div>
            <div className="shrink-0 whitespace-nowrap rounded-2xl bg-bauhaus-green px-5 py-3.5 text-[19px] font-extrabold text-white shadow-sm">
              Save &amp; Continue →
            </div>
          </div>
        </div>

        {/* Triple-coded status pills */}
        <div className="rounded-3xl bg-white/90 p-6 shadow-sm">
          <div className="mono text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-slate mb-3.5">
            Triple-Coded Status · Never Color Alone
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

      {/* Right 5 cols: Monumental Arabic RTL Specimen */}
      <div className="col-span-12 @3xl:col-span-5 @3xl:col-start-8 flex flex-col justify-center">
        <div className="rounded-3xl bg-white p-8 shadow-sm ring-2 ring-bauhaus-blue/20">
          <div className="flex items-center justify-between gap-2">
            <span className="mono text-[13px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-blue">
              Arabic RTL + Rumi
            </span>
            <span className="rounded-full bg-bauhaus-red/15 px-4 py-1 mono text-[13px] font-extrabold text-bauhaus-red">
              ← Right to Left
            </span>
          </div>

          <div
            dir="rtl"
            className="my-7 text-center font-sans text-[92px] font-extrabold leading-none text-bauhaus-black"
          >
            كَتَبَ
          </div>

          <div className="border-t border-bauhaus-black/15 pt-4">
            <div className="text-[26px] font-extrabold text-bauhaus-black">Ka · ta · ba</div>
            <div className="text-[19px] font-semibold text-bauhaus-slate">
              Oversized Arabic glyphs for 45+ learners
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide18DividerFieldEvaluation() {
  return (
    <ChapterDividerSlide num="18" eyebrow="SECTION 04">
      Field <span className="text-bauhaus-red">Evaluation</span>
    </ChapterDividerSlide>
  );
}

/* ============================================================================
   SLIDE 19 — FIELD EVALUATION 1 / 3: IN-PERSON KLSD VISITS (2 REAL CENTER PHOTOS!)
   ============================================================================ */
function Slide19FieldInPerson() {
  const { isStatic } = useSlideAnimation();
  const counts = [
    { val: '19', label: 'Screens audited', color: 'text-bauhaus-red' },
    { val: '8', label: 'Deaf signers', color: 'text-bauhaus-blue' },
    { val: '5', label: 'SUS surveys', color: 'text-bauhaus-black' },
    { val: '9', label: 'KLSD insights', color: 'text-bauhaus-red' },
  ];

  return (
    <SlideShell
      num="19"
      eyebrow="FIELD EVALUATION · 1 OF 3 · KLSD DEAF CENTER"
      title={
        <>
          Tested with <span className="text-bauhaus-blue">real Deaf signers.</span>
        </>
      }
    >
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center gap-6">
        <div className="grid grid-cols-2 gap-5">
          {counts.map((c) => (
            <div key={c.label} className="rounded-2xl bg-white/85 p-5 shadow-sm">
              <div className={`text-[46px] font-extrabold leading-none tabular ${c.color}`}>
                <CountUp value={c.val} />
              </div>
              <div className="mt-2 text-[19px] font-extrabold text-bauhaus-black">{c.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right 7 cols: Two Real Physical Deaf Center Visit Photos Side-by-Side */}
      <div className="col-span-12 @3xl:col-span-7 flex items-center justify-center gap-5">
        <div className="flex flex-col items-center gap-2">
          <div className="h-[365px] aspect-[3/4] overflow-hidden rounded-[24px] shadow-[0_18px_45px_rgba(20,21,25,0.16)]">
            <MediaDropZone
              slotId="field-photo-1"
              accept="image/*"
              defaultSrc="./media/report/image24.jpg"
              defaultAlt="Deaf participant signing with mounted phone at KLSD"
              hideUploadUntilHover
              isStatic={isStatic}
              className="h-full w-full"
              mediaClassName="h-full w-full object-cover"
              placeholder={null}
            />
          </div>
          <span className="text-[16px] font-bold text-bauhaus-black">Mounted-phone signing</span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="h-[365px] aspect-[3/4] overflow-hidden rounded-[24px] shadow-[0_18px_45px_rgba(20,21,25,0.16)]">
            <MediaDropZone
              slotId="field-photo-visit2"
              accept="image/*"
              defaultSrc="./media/report/image25.jpeg"
              defaultAlt="Team observing KLSD Deaf center usability session"
              hideUploadUntilHover
              isStatic={isStatic}
              className="h-full w-full"
              mediaClassName="h-full w-full object-cover"
              placeholder={null}
            />
          </div>
          <span className="text-[16px] font-bold text-bauhaus-black">KLSD observation session</span>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 20 — FIELD EVALUATION 2 / 3: REMOTE ONLINE BRIEFING
   ============================================================================ */
function Slide20FieldRemote() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell
      num="20"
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
    >
      <div className="col-span-12 flex justify-center">
        <div className="h-[410px] aspect-[1600/726] max-w-full overflow-hidden rounded-[24px] bg-bauhaus-black shadow-[0_22px_55px_rgba(20,21,25,0.16)]">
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
   SLIDE 21 — FIELD EVALUATION 3 / 3: REAL USER TESTING CLIPS (LIGHT PAPER CANVAS!)
   ============================================================================ */
function Slide21LiveTestingClips() {
  const { isStatic } = useSlideAnimation();

  const clips = [
    {
      label: 'Clip 01 · 13.3s',
      src: './media/testing-clip-1.mp4',
      poster: './media/testing-clip-1-poster.jpg',
      alt: 'KLSD participant signing in Tahja (Clip 01)',
    },
    {
      label: 'Clip 02 · 15.0s',
      src: './media/testing-clip-2.mp4',
      poster: './media/testing-clip-2-poster.jpg',
      alt: 'KLSD participant signing in Tahja (Clip 02)',
    },
  ];

  const cues = [
    {
      dot: 'bg-bauhaus-red',
      title: 'Full face in frame',
      desc: 'Explains why Deaf signers requested Hand-Only privacy.',
    },
    {
      dot: 'bg-bauhaus-yellow',
      title: 'Continuous hand flow',
      desc: 'Signers move naturally between Arabic letters.',
    },
    {
      dot: 'bg-bauhaus-blue',
      title: '13.3s & 15.0s takes',
      desc: 'Highlights stop-timing friction at the 15s limit.',
    },
  ];

  return (
    <SlideShell
      num="21"
      eyebrow="FIELD EVALUATION · 3 OF 3 · REAL FOOTAGE"
      title={
        <>
          Real user recordings <span className="text-bauhaus-blue">from Tahja.</span>
        </>
      }
    >
      <div className="col-span-12 @3xl:col-span-7 flex items-center justify-center gap-6">
        {clips.map((clip) => (
          <div key={clip.label} className="flex flex-col items-center gap-2.5">
            <span className="rounded-full bg-bauhaus-black px-4 py-1 mono text-[13px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-yellow">
              {clip.label}
            </span>
            <div className="h-[390px] aspect-[9/16] overflow-hidden rounded-[22px] bg-black shadow-[0_20px_50px_rgba(20,21,25,0.2)]">
              {isStatic ? (
                <img src={clip.poster} alt={clip.alt} className="h-full w-full object-cover" />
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

      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center">
        <div className="mono text-[14px] font-extrabold uppercase tracking-[0.14em] text-bauhaus-blue mb-4">
          What to Watch For
        </div>
        <div className="flex flex-col gap-4">
          {cues.map((c) => (
            <div key={c.title} className="rounded-2xl bg-white/85 p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${c.dot}`} />
                <h3 className="m-0 text-[23px] font-extrabold text-bauhaus-black">{c.title}</h3>
              </div>
              <p className="m-0 mt-1.5 pl-6 text-[19px] font-semibold leading-[1.35] text-bauhaus-slate">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

function Slide22DividerKeyFindings() {
  return (
    <ChapterDividerSlide num="22" eyebrow="SECTION 05">
      Key <span className="text-bauhaus-red">Findings</span>
    </ChapterDividerSlide>
  );
}

/* ============================================================================
   SLIDE 23 — KEY FINDING 01 (PART 1): VISUAL 8-SIGNER ICON MATRIX + CHART!
   ============================================================================ */
function Slide23FindingChart() {
  const signers = [
    { id: 'B', status: 'clean', label: 'Error-Free' },
    { id: 'E', status: 'clean', label: 'Error-Free' },
    { id: 'A', status: 'error', label: 'With Errors' },
    { id: 'C', status: 'error', label: 'With Errors' },
    { id: 'F', status: 'error', label: 'With Errors' },
    { id: 'G', status: 'error', label: 'With Errors' },
    { id: 'D', status: 'incomplete', label: 'Stopped' },
    { id: 'H', status: 'incomplete', label: 'Stopped' },
  ];

  return (
    <SlideShell
      num="23"
      eyebrow="KEY FINDING 01 · TASK 1 VIDEO AUDIT (8 SIGNERS)"
      title={
        <>
          6 finished — only <span className="text-bauhaus-red">2 were error-free.</span>
        </>
      }
    >
      <div className="col-span-12 flex flex-col gap-7">
        {/* Intuitive 8-Person Visual Icon Array — understood in 2 seconds! */}
        <div className="rounded-3xl bg-white/90 p-7 shadow-sm">
          <div className="grid grid-cols-8 gap-4">
            {signers.map((s) => {
              const cls =
                s.status === 'clean'
                  ? 'bg-bauhaus-green text-white'
                  : s.status === 'error'
                    ? 'bg-bauhaus-red text-white'
                    : 'bg-bauhaus-sand text-bauhaus-slate';
              return (
                <div key={s.id} className="flex flex-col items-center gap-2">
                  <div
                    className={`flex h-[88px] w-[88px] flex-col items-center justify-center rounded-2xl ${cls}`}
                  >
                    <User className="h-9 w-9 stroke-[2.4]" />
                    <span className="mono text-[13px] font-extrabold">{s.id}</span>
                  </div>
                  <span
                    className={`text-[14px] font-extrabold ${
                      s.status === 'clean'
                        ? 'text-bauhaus-green'
                        : s.status === 'error'
                          ? 'text-bauhaus-red'
                          : 'text-bauhaus-slate'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Bar Visual Comparison: 75% Completed vs 25% Error-Free */}
        <div className="grid grid-cols-1 @xl:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white/90 p-6 shadow-sm">
            <div className="flex items-baseline justify-between">
              <span className="text-[24px] font-extrabold text-bauhaus-black">Completed Task 1</span>
              <span className="text-[42px] font-extrabold text-bauhaus-blue tabular">75%</span>
            </div>
            <div className="mt-3 h-6 w-full overflow-hidden rounded-full bg-bauhaus-sand">
              <div className="h-full rounded-full bg-bauhaus-blue" style={{ width: '75%' }} />
            </div>
          </div>

          <div className="rounded-3xl bg-white/90 p-6 shadow-sm ring-2 ring-bauhaus-red">
            <div className="flex items-baseline justify-between">
              <span className="text-[24px] font-extrabold text-bauhaus-red">Truly Error-Free</span>
              <span className="text-[42px] font-extrabold text-bauhaus-red tabular">25%</span>
            </div>
            <div className="mt-3 h-6 w-full overflow-hidden rounded-full bg-bauhaus-sand">
              <div className="h-full rounded-full bg-bauhaus-red" style={{ width: '25%' }} />
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 24 — KEY FINDING 01 (PART 2): 3 VISUAL FAILURE DIAGRAMS (INSTANT GRASP!)
   ============================================================================ */
function Slide24FailureDiagrams() {
  const items = [
    {
      diagram: <ReversedOrderDiagram className="h-[104px] w-full" />,
      title: 'Reversed Signs',
      detail: 'Signer F reversed all 4 words + 0.3s empty clip.',
      accent: 'text-bauhaus-red',
    },
    {
      diagram: <RepeatLoopDiagram className="h-[104px] w-full" />,
      title: 'Repeated Takes',
      detail: 'Signer C repeated 2–6× until 15s timeout.',
      accent: 'text-bauhaus-black',
    },
    {
      diagram: <TruncatedUploadDiagram className="h-[104px] w-full" />,
      title: 'Silent Data Loss',
      detail: 'Signer B lost a clip ending during upload.',
      accent: 'text-bauhaus-blue',
    },
  ];

  return (
    <SlideShell
      num="24"
      eyebrow="KEY FINDING 01 · WHY ERRORS HAPPENED"
      title={
        <>
          Three breakdowns hidden by <span className="text-bauhaus-red">completion rate.</span>
        </>
      }
    >
      <div className="col-span-12 grid grid-cols-1 @3xl:grid-cols-3 gap-6">
        {items.map((it) => (
          <div
            key={it.title}
            className="flex flex-col justify-between rounded-3xl bg-white/90 p-6 shadow-sm"
          >
            <div className="rounded-2xl bg-bauhaus-sand/45 p-3">{it.diagram}</div>
            <div className="mt-5">
              <h3 className={`m-0 text-[27px] font-extrabold ${it.accent}`}>{it.title}</h3>
              <p className="m-0 mt-2 text-[20px] font-semibold leading-[1.35] text-bauhaus-slate">
                {it.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 25 — KEY FINDING 02 (SCORES FIRST): SUS ITEM SCORES Q1–Q10
   ============================================================================ */
function Slide25SusQuestions() {
  return (
    <SlideShell
      num="25"
      eyebrow="KEY FINDING 02 · SUS SCORES (Q1–Q10)"
      title={
        <>
          SUS item scores <span className="text-bauhaus-blue">(Q1–Q10).</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-bauhaus-black px-5 py-1.5 mono text-[14px] font-extrabold text-bauhaus-yellow">
          n = 5 · Out of 20
        </span>
      }
    >
      <div className="col-span-12 flex flex-col gap-4 rounded-3xl bg-white/85 p-7 shadow-sm">
        {SUS_ITEMS.map((item) => {
          const pct = (item.score / 20) * 100;
          const fill =
            item.tone === 'positive'
              ? 'bg-bauhaus-blue'
              : item.tone === 'critical'
                ? 'bg-bauhaus-red'
                : 'bg-bauhaus-black/45';

          return (
            <Reveal key={item.code}>
              <div className="grid grid-cols-12 items-center gap-4">
                <div className="col-span-5 text-[21px] font-extrabold text-bauhaus-black">
                  <span
                    className={`mr-2.5 mono text-[16px] font-extrabold ${
                      item.tone === 'critical' ? 'text-bauhaus-red' : 'text-bauhaus-blue'
                    }`}
                  >
                    {item.code}
                  </span>
                  {item.label}
                </div>
                <div className="col-span-6 h-5 overflow-hidden rounded-full bg-bauhaus-sand">
                  <div className={`h-full rounded-full ${fill}`} style={{ width: `${pct}%` }} />
                </div>
                <div
                  className={`col-span-1 text-right mono text-[19px] font-extrabold tabular ${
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
   SLIDE 26 — KEY FINDING 02 (VERDICT + CUSTOM VISUAL SPRITES!)
   ============================================================================ */
function Slide26SusDiagnosis() {
  return (
    <SlideShell
      num="26"
      eyebrow="KEY FINDING 02 · SUS VERDICT & DEAF VOICES"
      title={
        <>
          <span className="text-bauhaus-red">Setup &amp; onboarding</span> need improvement.
        </>
      }
    >
      {/* Left 5 cols: Visual Gauge + SUS 54.0 */}
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center">
        <div className="flex flex-col items-center rounded-3xl bg-white/90 p-7 text-center shadow-sm ring-2 ring-bauhaus-red/25">
          {/* Clean Semicircle Bauhaus Gauge for 54/100 */}
          <svg className="h-[135px] w-[240px]" viewBox="0 0 240 135" fill="none" aria-hidden="true">
            <path
              d="M24 120 A96 96 0 0 1 216 120"
              stroke="rgb(var(--bauhaus-sand))"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M24 120 A96 96 0 0 1 132 25"
              stroke="rgb(var(--bauhaus-red))"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <text
              x="120"
              y="108"
              textAnchor="middle"
              fill="rgb(var(--bauhaus-red))"
              fontSize="54"
              fontWeight="900"
              fontFamily="Inter, sans-serif"
            >
              54.0
            </text>
          </svg>
          <span className="mt-1 rounded-full bg-bauhaus-black px-4 py-1 mono text-[14px] font-extrabold text-bauhaus-yellow">
            SUS / 100 · n = 5
          </span>
          <p className="m-0 mt-4 text-[22px] font-extrabold leading-[1.3] text-bauhaus-black">
            High confidence once started — onboarding is the bottleneck.
          </p>
        </div>
      </div>

      {/* Right 7 cols: Top 2 Insights with Bespoke Visual Sprites */}
      <div className="col-span-12 @3xl:col-span-7 flex flex-col justify-center gap-5">
        <div className="flex items-center gap-5 rounded-3xl bg-white/90 p-6 shadow-sm">
          <PrivacyCropSprite className="h-[104px] w-[104px] shrink-0" />
          <div>
            <h3 className="m-0 text-[25px] font-extrabold text-bauhaus-black">
              Hand-only privacy &amp; side posture
            </h3>
            <p className="m-0 mt-1.5 text-[21px] font-bold text-bauhaus-blue">
              → Exclude faces; allow side-of-body framing
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 rounded-3xl bg-white/90 p-6 shadow-sm">
          <MotionArrowsSprite className="h-[104px] w-[104px] shrink-0" />
          <div>
            <h3 className="m-0 text-[25px] font-extrabold text-bauhaus-black">
              Static thin diagrams hid motion
            </h3>
            <p className="m-0 mt-1.5 text-[21px] font-bold text-bauhaus-blue">
              → Bold outlines, motion arrows &amp; 0.5× slow-mo
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 27 — PURE MINIMALIST CHAPTER DIVIDER: "Before vs After"
   ============================================================================ */
function Slide27BeforeAfterIntro() {
  return (
    <ChapterDividerSlide num="27" eyebrow="SECTION 06">
      <span className="text-bauhaus-red">Before</span>{' '}
      <span className="font-normal text-bauhaus-slate">vs</span>{' '}
      <span className="text-bauhaus-blue">After</span>
    </ChapterDividerSlide>
  );
}

/* ============================================================================
   SLIDES 23–37 — 3-SLIDE CINEMATIC ZOOM TRILOGY FOR ALL 5 BEFORE & AFTER REDESIGNS
   Beat 1 ('compare'): Side-by-side Before -> After (NO bloatware badge!)
   Beat 2 ('zoom-before'): Really BIG zoom on OLD UI — right bullets UNCHANGED & LOCKED!
   Beat 3 ('zoom-after'):  Really BIG zoom on NEW UI — right bullets UNCHANGED & LOCKED!
   ============================================================================ */
function BeforeAfterTrilogySlide({
  item,
  slideNum,
  mode,
}: {
  item: BeforeAfterCase;
  slideNum: string;
  mode: 'compare' | 'zoom-before' | 'zoom-after';
}) {
  const { isStatic } = useSlideAnimation();
  const modeLabel =
    mode === 'compare'
      ? `REDESIGN ${item.index} OF 05`
      : mode === 'zoom-before'
        ? `REDESIGN ${item.index} OF 05 · BEFORE ZOOM`
        : `REDESIGN ${item.index} OF 05 · AFTER V2 ZOOM`;

  return (
    <SlideShell num={slideNum} eyebrow={modeLabel} title={item.title}>
      {/* Left 7 cols: Either Side-by-Side OR Massive Zoomed Phone */}
      <div className="col-span-12 @3xl:col-span-7 flex items-center justify-center gap-5">
        {mode === 'compare' && (
          <>
            <div className="flex flex-col items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-bauhaus-red/15 px-4 py-1 mono text-[13px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-red">
                <span className="h-2.5 w-2.5 rounded-full bg-bauhaus-red" />
                Before
              </span>
              <div className="h-[395px] w-[200px] overflow-hidden rounded-[22px] bg-white p-1 shadow-[0_18px_42px_rgba(20,21,25,0.14)] ring-1 ring-bauhaus-black/15">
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

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black mt-7">
              <ArrowRight className="h-6 w-6 stroke-[3]" />
            </div>

            <div className="flex flex-col items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-bauhaus-blue px-4 py-1 mono text-[13px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-cream">
                <span className="h-2.5 w-2.5 rounded-full bg-bauhaus-yellow" />
                After · v2
              </span>
              <div className="h-[395px] w-[200px] overflow-hidden rounded-[22px] bg-white p-1 shadow-[0_22px_50px_rgba(26,72,150,0.22)] ring-2 ring-bauhaus-blue">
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
          </>
        )}

        {mode === 'zoom-before' && (
          <div className="flex flex-col items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-bauhaus-red px-5 py-1.5 mono text-[14px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-cream">
              Before · Enlarged View
            </span>
            <div className="h-[470px] w-[240px] overflow-hidden rounded-[26px] bg-white p-1.5 shadow-[0_24px_60px_rgba(200,42,30,0.2)] ring-2 ring-bauhaus-red">
              <img
                src={item.beforeSrc}
                alt={item.beforeAlt}
                className="h-full w-full rounded-[20px] object-contain object-center bg-white"
              />
            </div>
          </div>
        )}

        {mode === 'zoom-after' && (
          <div className="flex flex-col items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-bauhaus-blue px-5 py-1.5 mono text-[14px] font-extrabold uppercase tracking-[0.1em] text-bauhaus-cream">
              After · v2 Enlarged View
            </span>
            <div className="h-[470px] w-[240px] overflow-hidden rounded-[26px] bg-white p-1.5 shadow-[0_24px_60px_rgba(26,72,150,0.24)] ring-2 ring-bauhaus-blue">
              <img
                src={item.afterSrc}
                alt={item.afterAlt}
                className="h-full w-full rounded-[20px] object-contain object-center bg-white"
              />
            </div>
          </div>
        )}
      </div>

      {/* Right 5 cols: 100% IDENTICAL, UNMOVED across all 3 beats! */}
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center gap-5">
        <div className="rounded-3xl bg-white/85 p-6 shadow-sm">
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

const REDESIGN_TRILOGY_COMPONENTS: React.ComponentType[] = BEFORE_AFTER_CASES.flatMap(
  (item, idx) => {
    const base = 28 + idx * 3;
    const CompareSlide = () => (
      <BeforeAfterTrilogySlide item={item} slideNum={String(base).padStart(2, '0')} mode="compare" />
    );
    const ZoomBeforeSlide = () => (
      <BeforeAfterTrilogySlide
        item={item}
        slideNum={String(base + 1).padStart(2, '0')}
        mode="zoom-before"
      />
    );
    const ZoomAfterSlide = () => (
      <BeforeAfterTrilogySlide
        item={item}
        slideNum={String(base + 2).padStart(2, '0')}
        mode="zoom-after"
      />
    );
    return [CompareSlide, ZoomBeforeSlide, ZoomAfterSlide];
  }
);

/* ============================================================================
   SLIDE 43 — PROJECT MONTAGE VIDEO (EMBEDDED FULL HD 1080P VIDEO ON WARM CANVAS!)
   ============================================================================ */
function Slide43MontageVideo() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell
      num="43"
      eyebrow="PROJECT MONTAGE · VIDEO"
      title={
        <>
          HijaiyahHand &amp; Tahja <span className="text-bauhaus-blue">in action.</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-bauhaus-black px-5 py-1.5 mono text-[14px] font-extrabold text-bauhaus-yellow">
          2:16 · Full HD
        </span>
      }
    >
      <div className="col-span-12 flex justify-center">
        <div className="h-[435px] aspect-video max-w-full overflow-hidden rounded-[24px] bg-black shadow-[0_22px_55px_rgba(20,21,25,0.22)] ring-2 ring-bauhaus-black/15">
          {isStatic ? (
            <img
              src="./media/montage-poster.jpg"
              alt="HijaiyahHand & Tahja Project Montage Video"
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              src="./media/montage.mp4"
              poster="./media/montage-poster.jpg"
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-contain bg-black"
            />
          )}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 44 — ROUND TWO VALIDATION & TAKEAWAY (LIGHT PAPER, NO STORE BADGES!)
   ============================================================================ */
function Slide44Validation() {
  const metrics = [
    { num: '01', title: 'Error-Free Rate', desc: 'Separate from raw finish rate', color: 'bg-bauhaus-red' },
    { num: '02', title: 'RTL Order Accuracy', desc: 'Zero reversed Arabic words', color: 'bg-bauhaus-blue' },
    { num: '03', title: 'Playable Uploads', desc: 'Local vs server copy verified', color: 'bg-bauhaus-yellow' },
    { num: '04', title: 'Independent Save', desc: 'Setup help logged separately', color: 'bg-bauhaus-black' },
  ];

  return (
    <SlideShell
      num="44"
      eyebrow="ROUND TWO VALIDATION"
      title={
        <>
          Four honest metrics for <span className="text-bauhaus-blue">Round Two.</span>
        </>
      }
    >
      <div className="col-span-12 flex flex-col gap-6">
        <div className="grid grid-cols-1 @xl:grid-cols-2 gap-5">
          {metrics.map((m) => (
            <div key={m.num} className="flex items-start gap-4 rounded-3xl bg-white/90 p-6 shadow-sm">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full mono text-[15px] font-extrabold ${
                  m.color === 'bg-bauhaus-yellow'
                    ? 'bg-bauhaus-yellow text-bauhaus-black'
                    : `${m.color} text-bauhaus-cream`
                }`}
              >
                {m.num}
              </span>
              <div>
                <div className="text-[24px] font-extrabold text-bauhaus-black">{m.title}</div>
                <div className="mt-1 text-[19px] font-semibold text-bauhaus-slate">{m.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-bauhaus-blue px-8 py-5 text-bauhaus-cream">
          <p className="m-0 text-[26px] font-extrabold leading-[1.25] text-center">
            Accessible UX is measured by{' '}
            <span className="text-bauhaus-yellow">reliable outcomes</span> — not finished tasks.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 45 — DEDICATED Q & A SLIDE (LIGHT WARM CANVAS)
   ============================================================================ */
function Slide45QnA() {
  return (
    <SlideShell
      num="45"
      eyebrow="DISCUSSION"
      background={
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-[340px] w-[340px] rounded-full bg-bauhaus-yellow/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 top-24 h-[210px] w-[210px] rounded-full bg-bauhaus-blue/15"
          />
        </>
      }
    >
      <div className="col-span-12 flex flex-col items-center justify-center text-center py-6">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-bauhaus-blue text-bauhaus-cream shadow-md">
          <MessageCircleQuestion className="h-12 w-12 stroke-[2.2]" />
        </div>
        <h2
          className="swiss-hero m-0 mt-6 text-bauhaus-black"
          style={{ fontSize: 'clamp(72px, 9cqw, 134px)' }}
        >
          Q <span className="text-bauhaus-red">&amp;</span> A
        </h2>
        <p className="m-0 mt-4 text-[28px] font-bold text-bauhaus-slate">
          Happy to answer any questions on HijaiyahHand &amp; Tahja.
        </p>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 46 — DEDICATED THANK YOU SLIDE WITH PRISMA / KLSD GROUP VISIT PHOTO!
   ============================================================================ */
function Slide46ThankYou() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell num="46" eyebrow="CLOSING">
      <div className="col-span-12 @3xl:col-span-5 flex flex-col justify-center gap-5">
        <BauhausTriad size={15} />
        <h2
          className="swiss-hero m-0 text-bauhaus-black"
          style={{ fontSize: 'clamp(56px, 6.2cqw, 96px)' }}
        >
          Thank
          <span className="block text-bauhaus-blue">You.</span>
        </h2>
        <p className="m-0 text-[22px] font-bold leading-[1.35] text-bauhaus-slate">
          With gratitude to our stakeholder <strong className="text-bauhaus-black">Mr. Elgilanni</strong>{' '}
          and the Deaf community at <strong className="text-bauhaus-black">KLSD &amp; PRISMA</strong>.
        </p>
        <div className="border-t border-bauhaus-black/15 pt-4">
          <div className="text-[20px] font-extrabold text-bauhaus-black">
            {DECK_CONFIG.presenter}
          </div>
          <div className="mono text-[14px] font-bold text-bauhaus-slate">{DECK_CONFIG.course}</div>
        </div>
      </div>

      {/* Right 7 cols: Authentic PRISMA / KLSD Group Visit Photo */}
      <div className="col-span-12 @3xl:col-span-7 flex items-center justify-center">
        <div className="w-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(20,21,25,0.18)]">
          <MediaDropZone
            slotId="klsd-group-photo"
            accept="image/*"
            defaultSrc="./media/report/image26.jpeg"
            defaultAlt="Group visit with Deaf community and PRISMA Hijaiyah banner"
            hideUploadUntilHover
            isStatic={isStatic}
            className="aspect-[4/3] max-h-[430px] w-full"
            mediaClassName="h-full w-full object-cover"
            placeholder={null}
          />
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
  Slide06DividerUserResearch,
  Slide07ResearchDesign1,
  Slide08ResearchDesign2,
  Slide09DividerUserPersona,
  Slide10PersonaAiman,
  Slide11PersonaAishah,
  Slide12PersonaFaizal,
  Slide13AgeGapCritique,
  Slide14DividerAppArchitecture,
  Slide15ModeResearch,
  Slide16ModePractice,
  Slide17DesignSystem,
  Slide18DividerFieldEvaluation,
  Slide19FieldInPerson,
  Slide20FieldRemote,
  Slide21LiveTestingClips,
  Slide22DividerKeyFindings,
  Slide23FindingChart,
  Slide24FailureDiagrams,
  Slide25SusQuestions,
  Slide26SusDiagnosis,
  Slide27BeforeAfterIntro,
  ...REDESIGN_TRILOGY_COMPONENTS,
  Slide43MontageVideo,
  Slide44Validation,
  Slide45QnA,
  Slide46ThankYou,
];
