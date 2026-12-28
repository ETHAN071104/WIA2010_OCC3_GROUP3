import React from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BarChart3,
  ClipboardList,
  Code2,
  Mic,
  BookOpen,
  Check,
  CheckCircle2,
  Cpu,
  Globe,
  Hand,
  Home,
  MessageCircleQuestion,
  RotateCcw,
  Settings,
  ShieldCheck,
  Smartphone,
  User,
  Users,
  Video,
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
   SLIDE 02 — INTRO: TEAM & TASK ALLOCATION (8 MEMBERS · 5 TRACKS)
   ============================================================================ */
function Slide02TaskAllocation() {
  const leads = [
    {
      role: "Feedback Survey",
      member: "Imran",
      icon: ClipboardList,
      badge: "bg-bauhaus-red text-bauhaus-cream",
      ring: "ring-bauhaus-red/25",
    },
    {
      role: "User Persona Creation",
      member: "Mingze",
      icon: User,
      badge: "bg-bauhaus-blue text-bauhaus-cream",
      ring: "ring-bauhaus-blue/25",
    },
    {
      role: "Stakeholder Interview",
      member: "Ethan",
      icon: Mic,
      badge: "bg-bauhaus-yellow text-bauhaus-black",
      ring: "ring-bauhaus-yellow",
    },
    {
      role: "Analysis",
      member: "Akif",
      icon: BarChart3,
      badge: "bg-bauhaus-black text-bauhaus-yellow",
      ring: "ring-bauhaus-black/20",
    },
  ];

  const builders = ["Aliff", "Kok Thye", "Akmal", "Azmizi"];

  return (
    <SlideShell
      num="02"
      eyebrow="TEAM INTRO · OCC3 GROUP 3"
      title={
        <>
          Team &amp; <span className="text-bauhaus-blue">Task Allocation.</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-bauhaus-black px-5 py-1.5 mono text-[14px] font-extrabold text-bauhaus-yellow">
          8 Members · 5 Tracks
        </span>
      }
    >
      <div className="col-span-12 flex flex-col gap-6">
        {/* Row 1: 4 Research & Analysis Lead Cards */}
        <div className="grid grid-cols-1 @3xl:grid-cols-4 gap-5">
          {leads.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.role}
                className={`flex flex-col justify-between rounded-3xl bg-white/95 p-6 shadow-sm ring-2 ${item.ring}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.badge}`}
                  >
                    <Icon className="h-6 w-6 stroke-[2.4]" />
                  </span>
                  <div className="text-[19px] font-extrabold leading-tight text-bauhaus-slate">
                    {item.role}
                  </div>
                </div>
                <div className="mt-6 border-t border-bauhaus-black/10 pt-4 text-[32px] font-extrabold leading-none text-bauhaus-black">
                  {item.member}
                </div>
              </div>
            );
          })}
        </div>

        {/* Row 2: Design & Coding Team (4 Members) */}
        <div className="rounded-3xl bg-white/95 p-6 shadow-sm ring-2 ring-bauhaus-blue/35">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bauhaus-blue text-bauhaus-cream">
                <Code2 className="h-6 w-6 stroke-[2.4]" />
              </span>
              <div>
                <div className="text-[26px] font-extrabold leading-tight text-bauhaus-black">
                  Design &amp; Coding
                </div>
                <div className="mono text-[13px] font-bold uppercase tracking-[0.12em] text-bauhaus-blue">
                  UI Prototyping &amp; Implementation
                </div>
              </div>
            </div>
            <span className="rounded-full bg-bauhaus-blue/15 px-4 py-1.5 mono text-[13.5px] font-extrabold text-bauhaus-blue">
              4 Members
            </span>
          </div>

          <div className="grid grid-cols-2 @xl:grid-cols-4 gap-4">
            {builders.map((name, i) => (
              <div
                key={name}
                className="flex items-center gap-3 rounded-2xl bg-bauhaus-sand/65 px-5 py-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bauhaus-blue mono text-[14px] font-extrabold text-bauhaus-cream">
                  {i + 1}
                </span>
                <span className="text-[25px] font-extrabold text-bauhaus-black">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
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
      num="03"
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
      num="04"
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
      num="05"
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
      num="06"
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
    <ChapterDividerSlide num="07" eyebrow="SECTION 01">
      User <span className="text-bauhaus-blue">Research</span>
    </ChapterDividerSlide>
  );
}

/* ============================================================================
   SLIDE 07 — USER RESEARCH INFOGRAPHIC (N = 59 SURVEY AT A GLANCE)
   ============================================================================ */
function Slide07Infographic() {
  const headlineStats = [
    { val: '98.3%', label: 'Deaf / Hard of Hearing', bg: 'bg-bauhaus-red text-bauhaus-cream' },
    { val: '72.9%', label: 'Aged 45 or Above', bg: 'bg-bauhaus-blue text-bauhaus-cream' },
    { val: '57.9%', label: 'Sign Continuously', bg: 'bg-bauhaus-yellow text-bauhaus-black' },
    { val: '51.7%', label: 'Hold Phone One-Handed', bg: 'bg-bauhaus-black text-bauhaus-cream' },
  ];

  const accessNeeds = [
    { label: 'BM Instructions', count: 42, pct: 75, fill: 'bg-bauhaus-blue' },
    { label: 'BIM Sign Videos', count: 31, pct: 55, fill: 'bg-bauhaus-red' },
    { label: 'Visual Captions', count: 29, pct: 52, fill: 'bg-bauhaus-yellow' },
    { label: 'Adjustable Text Size', count: 27, pct: 48, fill: 'bg-bauhaus-black' },
  ];

  return (
    <SlideShell
      num="08"
      eyebrow="USER RESEARCH · INFOGRAPHIC"
      title={
        <>
          Survey <span className="text-bauhaus-blue">Infographic.</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-bauhaus-black px-5 py-1.5 mono text-[14px] font-extrabold text-bauhaus-yellow">
          N = 59 Respondents
        </span>
      }
    >
      {/* Left 5 cols: 2x2 Bauhaus visual stat tiles */}
      <div className="col-span-12 @3xl:col-span-5 grid grid-cols-2 gap-4">
        {headlineStats.map((s) => (
          <div
            key={s.label}
            className={`flex flex-col justify-between rounded-3xl p-5 shadow-sm ${s.bg}`}
          >
            <div className="text-[42px] font-extrabold leading-none tabular">{s.val}</div>
            <div className="mt-3 text-[18px] font-extrabold leading-snug">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Right 7 cols: Accessibility requests bar chart + Returning preference strip */}
      <div className="col-span-12 @3xl:col-span-7 flex flex-col justify-between gap-4">
        <div className="rounded-3xl bg-white/90 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="mono text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-blue">
              Top Accessibility Needs
            </span>
            <span className="mono text-[13px] font-bold text-bauhaus-slate">n = 56 Malay group</span>
          </div>
          <div className="flex flex-col gap-3.5">
            {accessNeeds.map((n) => (
              <div key={n.label} className="grid grid-cols-12 items-center gap-3">
                <div className="col-span-5 text-[19px] font-extrabold text-bauhaus-black">
                  {n.label}
                </div>
                <div className="col-span-6 h-5 overflow-hidden rounded-full bg-bauhaus-sand">
                  <div className={`h-full rounded-full ${n.fill}`} style={{ width: `${n.pct}%` }} />
                </div>
                <div className="col-span-1 text-right mono text-[19px] font-extrabold text-bauhaus-black tabular">
                  {n.count}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-bauhaus-yellow px-6 py-3.5 text-bauhaus-black">
          <span className="mono text-[13px] font-extrabold uppercase tracking-[0.12em]">
            Next Session Goal
          </span>
          <div className="flex items-center gap-5 text-[18px] font-extrabold">
            <span>New Material · 20</span>
            <span>Repeat Hard · 17</span>
            <span>Resume · 12</span>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 08 — RESEARCH → DESIGN (1 / 2): BIGGER % & BULLETS, NO 57/58 BLOAT, RIGHT TITLE
   ============================================================================ */
function Slide08ResearchDesign1() {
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
      num="09"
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
   SLIDE 09 — RESEARCH → DESIGN (2 / 2): SAME BOLD HIGH-IMPACT FORMAT
   ============================================================================ */
function Slide09ResearchDesign2() {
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
      num="10"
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

function Slide10DividerUserPersona() {
  return (
    <ChapterDividerSlide num="11" eyebrow="SECTION 02">
      User <span className="text-bauhaus-red">Persona</span>
    </ChapterDividerSlide>
  );
}

function Slide11PersonaAiman() {
  return <PersonaSingleSlide p={PERSONAS[0]} />;
}
function Slide12PersonaAishah() {
  return <PersonaSingleSlide p={PERSONAS[1]} />;
}
function Slide13PersonaFaizal() {
  return <PersonaSingleSlide p={PERSONAS[2]} />;
}

/* ============================================================================
   SLIDE 14 — SELF-CRITIQUE: AGE-GAP VISUAL COMPARISON CHART
   ============================================================================ */
function Slide14AgeGapCritique() {
  return (
    <SlideShell
      num="15"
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

function Slide15DividerAppArchitecture() {
  return (
    <ChapterDividerSlide num="16" eyebrow="SECTION 03">
      App <span className="text-bauhaus-blue">Architecture</span>
    </ChapterDividerSlide>
  );
}

/* ============================================================================
   SLIDE 16 — USER TASK LIST CLASSIFIED BY TYPE (EVENT / DATA / BOTH)
   ============================================================================ */
function Slide16UserTaskList() {
  const tasks = [
    {
      code: 'S1',
      title: 'First Visit & Consent Opt-Out',
      action: 'Choose language, decline research & open practice',
      type: 'EVENT',
      why: 'UI routing & consent choice',
      badge: 'bg-bauhaus-blue text-bauhaus-cream',
    },
    {
      code: 'S2',
      title: '0.5× Motion Guide Replay',
      action: 'Enlarge hand guide & replay slow-mo muted',
      type: 'EVENT',
      why: 'Visual playback control',
      badge: 'bg-bauhaus-blue text-bauhaus-cream',
    },
    {
      code: 'S3',
      title: 'Single-Letter RTL Undo',
      action: 'Fix last letter in Sandbox keeping earlier order',
      type: 'EVENT',
      why: 'Live UI buffer edit',
      badge: 'bg-bauhaus-blue text-bauhaus-cream',
    },
    {
      code: 'S4 · T1–T3',
      title: 'Prompted Whole-Word Recording',
      action: 'Sign word, retake, compare Take 1/2 & save clip',
      type: 'BOTH',
      why: 'Live take UI + ML dataset write',
      badge: 'bg-bauhaus-red text-bauhaus-cream',
    },
    {
      code: 'S5',
      title: 'Return & Resume Progress',
      action: 'Locate unfinished word & check Saved vs Pending',
      type: 'DATA',
      why: 'Persistent session & sync state',
      badge: 'bg-bauhaus-yellow text-bauhaus-black',
    },
  ];

  return (
    <SlideShell
      num="17"
      eyebrow="USER TASK LIST · TASK CLASSIFICATION"
      title={
        <>
          User tasks: <span className="text-bauhaus-blue">Event, Data &amp; Both.</span>
        </>
      }
      titleRight={
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-bauhaus-blue px-3.5 py-1 mono text-[12.5px] font-extrabold text-bauhaus-cream">
            EVENT
          </span>
          <span className="rounded-full bg-bauhaus-yellow px-3.5 py-1 mono text-[12.5px] font-extrabold text-bauhaus-black">
            DATA
          </span>
          <span className="rounded-full bg-bauhaus-red px-3.5 py-1 mono text-[12.5px] font-extrabold text-bauhaus-cream">
            BOTH
          </span>
        </div>
      }
    >
      <div className="col-span-12 flex flex-col gap-3 rounded-3xl bg-white/90 p-6 shadow-sm">
        {tasks.map((t) => (
          <div
            key={t.code}
            className="grid grid-cols-12 items-center gap-4 rounded-2xl bg-bauhaus-sand/45 px-5 py-3"
          >
            <div className="col-span-2">
              <span className="inline-block rounded-xl bg-bauhaus-black px-3 py-1 mono text-[13.5px] font-extrabold text-bauhaus-yellow">
                {t.code}
              </span>
            </div>
            <div className="col-span-6">
              <div className="text-[20px] font-extrabold leading-tight text-bauhaus-black">
                {t.title}
              </div>
              <div className="mt-0.5 text-[16px] font-semibold text-bauhaus-slate">{t.action}</div>
            </div>
            <div className="col-span-4 flex items-center justify-end gap-3">
              <span className="text-[15px] font-bold text-bauhaus-slate text-right">{t.why}</span>
              <span
                className={`w-[82px] shrink-0 rounded-full py-1.5 text-center mono text-[13px] font-extrabold tracking-[0.06em] ${t.badge}`}
              >
                {t.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 17 — INFORMATION ARCHITECTURE (2-TIER BAUHAUS SITEMAP DIAGRAM)
   ============================================================================ */
function Slide17InfoArchitecture() {
  const onboarding = ['Welcome (EN/BM/AR)', 'Signing Setup', 'Research Consent', 'Calibration'];

  const tabs = [
    {
      num: '01',
      name: 'Home Hub',
      icon: Home,
      ring: 'ring-bauhaus-black/20',
      badge: 'bg-bauhaus-black text-bauhaus-yellow',
      items: ['Resume Session', 'Try New Material', 'Review Difficult'],
    },
    {
      num: '02',
      name: 'Record · Mode 1',
      icon: Video,
      ring: 'ring-bauhaus-blue/35',
      badge: 'bg-bauhaus-blue text-bauhaus-cream',
      items: ['Locked Word Prompt', 'Continuous Take', 'Review & Save (13/25)'],
    },
    {
      num: '03',
      name: 'Sandbox · Mode 2',
      icon: Hand,
      ring: 'ring-bauhaus-red/35',
      badge: 'bg-bauhaus-red text-bauhaus-cream',
      items: ['Free Sign-to-Text', 'Untimed RTL Tiles', 'Manual Re-Sign / Undo'],
    },
    {
      num: '04',
      name: 'Dictionary',
      icon: BookOpen,
      ring: 'ring-bauhaus-yellow',
      badge: 'bg-bauhaus-yellow text-bauhaus-black',
      items: ['28 Hijaiyah Letters', 'Arabic / Rumi Search', '0.5× Motion Guide'],
    },
  ];

  return (
    <SlideShell
      num="18"
      eyebrow="INFORMATION ARCHITECTURE"
      title={
        <>
          Flat, predictable <span className="text-bauhaus-blue">navigation tree.</span>
        </>
      }
      titleRight={
        <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 mono text-[13.5px] font-extrabold text-bauhaus-black shadow-sm ring-1 ring-bauhaus-black/15">
          <Settings className="h-4 w-4 text-bauhaus-blue" />
          Header: Settings (Mirror · Rumi · Consent)
        </span>
      }
    >
      <div className="col-span-12 flex flex-col gap-4">
        {/* Tier 1: Linear Onboarding Flow + Consent Decline Bypass */}
        <div className="rounded-3xl bg-white/90 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="mono text-[13px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-slate">
              Tier 1 · First-Time Onboarding Entry
            </span>
            <span className="rounded-full bg-bauhaus-yellow px-4 py-1 mono text-[12.5px] font-extrabold text-bauhaus-black">
              Decline Consent → Direct to Practice
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            {onboarding.map((step, idx) => (
              <React.Fragment key={step}>
                <div
                  className={`flex-1 rounded-2xl px-3 py-2.5 text-center text-[17px] font-extrabold ${
                    idx === 2
                      ? 'bg-bauhaus-red/10 text-bauhaus-red ring-2 ring-bauhaus-red/30'
                      : 'bg-bauhaus-sand/70 text-bauhaus-black'
                  }`}
                >
                  {step}
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-bauhaus-slate stroke-[2.6]" />
              </React.Fragment>
            ))}
            <div className="flex-1 rounded-2xl bg-bauhaus-blue px-3 py-2.5 text-center text-[17px] font-extrabold text-bauhaus-cream">
              Home Hub
            </div>
          </div>
        </div>

        {/* Clean visual branch arrow */}
        <div className="flex justify-center -my-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bauhaus-yellow text-bauhaus-black">
            <ArrowDown className="h-5 w-5 stroke-[3]" />
          </div>
        </div>

        {/* Tier 2: 4 Fixed Bottom Navigation Tabs */}
        <div className="grid grid-cols-1 @3xl:grid-cols-4 gap-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <div
                key={tab.name}
                className={`flex flex-col rounded-3xl bg-white/95 p-5 shadow-sm ring-2 ${tab.ring}`}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tab.badge}`}
                  >
                    <Icon className="h-5 w-5 stroke-[2.4]" />
                  </span>
                  <div className="text-[19px] font-extrabold leading-tight text-bauhaus-black">
                    {tab.name}
                  </div>
                </div>
                <ul className="m-0 flex flex-col gap-2 pl-0 list-none">
                  {tab.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-xl bg-bauhaus-sand/55 px-3 py-1.5 text-[16px] font-bold text-bauhaus-black"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 18 — MODE 1 OF 2: RESEARCH RECORDING (3 KEY REAL UI SCREENS!)
   ============================================================================ */
function Slide18ModeResearch() {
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
      num="19"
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
   SLIDE 19 — MODE 2 OF 2: SELF-PACED PRACTICE (3 KEY REAL UI SCREENS!)
   ============================================================================ */
function Slide19ModePractice() {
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
      num="20"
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
   SLIDE 20 — VISUAL & ACCESSIBILITY CRAFT (LIGHT CANVAS, NO HEX BLOATWARE!)
   ============================================================================ */
function Slide20DesignSystem() {
  return (
    <SlideShell
      num="21"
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

function Slide21DividerFieldEvaluation() {
  return (
    <ChapterDividerSlide num="22" eyebrow="SECTION 04">
      Field <span className="text-bauhaus-red">Evaluation</span>
    </ChapterDividerSlide>
  );
}

/* ============================================================================
   SLIDE 22 — HOW WE MANAGED EVALUATION & TESTING (WHO, HOW MANY & COMMENTS)
   ============================================================================ */
function Slide22EvalManagement() {
  const comments = [
    { tag: '#1', text: 'Hard to install via Google Play invite account' },
    { tag: '#4–6', text: 'Uncomfortable facing camera — want hands-only & side signing' },
    { tag: '#2,3,7,8', text: 'Small thin static icons hid finger motion direction' },
    { tag: '#9', text: 'Same word stayed on screen when retaking clips' },
  ];

  return (
    <SlideShell
      num="23"
      eyebrow="EVALUATION & TESTING MANAGEMENT"
      title={
        <>
          How we ran <span className="text-bauhaus-blue">evaluation &amp; testing.</span>
        </>
      }
    >
      {/* Col 1: How Tasks Were Managed */}
      <div className="col-span-12 @3xl:col-span-4 flex flex-col gap-3.5 rounded-3xl bg-white/90 p-6 shadow-sm">
        <div className="mono text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-blue">
          1 · Task Protocol
        </div>
        <div className="rounded-2xl bg-bauhaus-sand/60 p-4">
          <div className="text-[19px] font-extrabold text-bauhaus-black">Usability Audit</div>
          <div className="mt-1 text-[16px] font-semibold text-bauhaus-slate">
            19 Figma screens rated High / Medium (E1–E8)
          </div>
        </div>
        <div className="rounded-2xl bg-bauhaus-sand/60 p-4">
          <div className="text-[19px] font-extrabold text-bauhaus-black">Live Testing · Dec 21–23</div>
          <div className="mt-1 text-[16px] font-semibold text-bauhaus-slate">
            KLSD in-person stand + Remote BM &amp; BIM briefing
          </div>
        </div>
        <div className="rounded-2xl bg-bauhaus-blue/10 p-4 ring-1 ring-bauhaus-blue/25">
          <div className="text-[19px] font-extrabold text-bauhaus-blue">Tasks Video-Logged</div>
          <div className="mt-1 text-[16px] font-bold text-bauhaus-black">
            T1 (4 × 2-letter) → T2 (9 × 3-letter) → T3 (Level 1)
          </div>
        </div>
      </div>

      {/* Col 2: Who & How Many */}
      <div className="col-span-12 @3xl:col-span-4 flex flex-col gap-3.5 rounded-3xl bg-white/90 p-6 shadow-sm">
        <div className="mono text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-red">
          2 · Who &amp; How Many
        </div>
        <div className="flex items-center gap-4 rounded-2xl bg-bauhaus-sand/60 p-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bauhaus-blue text-[24px] font-extrabold text-bauhaus-cream tabular">
            8
          </span>
          <div>
            <div className="text-[19px] font-extrabold text-bauhaus-black">Deaf Signers (A–H)</div>
            <div className="text-[15.5px] font-semibold text-bauhaus-slate">
              8 ran T1 · 5 ran T2 · 1 ran T3
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl bg-bauhaus-sand/60 p-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bauhaus-red text-[24px] font-extrabold text-bauhaus-cream tabular">
            5
          </span>
          <div>
            <div className="text-[19px] font-extrabold text-bauhaus-black">SUS Forms (P01–P05)</div>
            <div className="text-[15.5px] font-semibold text-bauhaus-slate">
              Anonymous &amp; analysed separately
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl bg-bauhaus-yellow/45 p-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bauhaus-black text-[22px] font-extrabold text-bauhaus-yellow tabular">
            9
          </span>
          <div>
            <div className="text-[19px] font-extrabold text-bauhaus-black">KLSD Voices · Dec 26</div>
            <div className="text-[15.5px] font-semibold text-bauhaus-black">
              Community feedback discussion
            </div>
          </div>
        </div>
      </div>

      {/* Col 3: Key Deaf Participant Comments */}
      <div className="col-span-12 @3xl:col-span-4 flex flex-col gap-3 rounded-3xl bg-white/90 p-6 shadow-sm">
        <div className="mono text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-black">
          3 · Deaf Participant Comments
        </div>
        {comments.map((c) => (
          <div key={c.tag} className="flex items-start gap-2.5 rounded-2xl bg-bauhaus-sand/50 p-3.5">
            <span className="shrink-0 rounded-lg bg-bauhaus-black px-2 py-0.5 mono text-[12px] font-extrabold text-bauhaus-yellow">
              {c.tag}
            </span>
            <p className="m-0 text-[16.5px] font-bold leading-snug text-bauhaus-black">
              “{c.text}”
            </p>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 23 — FIELD EVALUATION 1 / 3: IN-PERSON KLSD VISITS (2 REAL CENTER PHOTOS!)
   ============================================================================ */
function Slide23FieldInPerson() {
  const { isStatic } = useSlideAnimation();
  const counts = [
    { val: '19', label: 'Screens audited', color: 'text-bauhaus-red' },
    { val: '8', label: 'Deaf signers', color: 'text-bauhaus-blue' },
    { val: '5', label: 'SUS surveys', color: 'text-bauhaus-black' },
    { val: '9', label: 'KLSD insights', color: 'text-bauhaus-red' },
  ];

  return (
    <SlideShell
      num="24"
      eyebrow="FIELD EVALUATION · 1 OF 4 · KLSD DEAF CENTER"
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
   SLIDE 24 — FIELD EVALUATION 2 / 3: REMOTE ONLINE BRIEFING
   ============================================================================ */
function Slide24FieldRemote() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell
      num="25"
      eyebrow="FIELD EVALUATION · 2 OF 4 · REMOTE SESSION"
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
   SLIDE 25 — FIELD EVALUATION 3 / 3: REAL USER TESTING CLIPS (LIGHT PAPER CANVAS!)
   ============================================================================ */
/* ============================================================================
   SLIDE 26 — FIELD EVALUATION 3 / 4: LIVE PRISMA & PIDOS COMMUNITY SESSION (HERO)
   ============================================================================ */
function Slide26FieldCommunityZoom() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell
      num="26"
      eyebrow="FIELD EVALUATION · 3 OF 4 · PRISMA & PIDOS"
      title={
        <>
          Live session with <span className="text-bauhaus-blue">PRISMA &amp; PIDOS.</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-bauhaus-black px-5 py-1.5 mono text-[14px] font-extrabold text-bauhaus-yellow">
          Deaf Signers · BIM Interpreters · Team
        </span>
      }
    >
      <div className="col-span-12 flex items-center justify-center">
        <div className="h-[480px] aspect-[1507/861] max-w-full overflow-hidden rounded-[24px] bg-bauhaus-black shadow-[0_24px_60px_rgba(20,21,25,0.2)] ring-2 ring-bauhaus-black/15">
          <MediaDropZone
            slotId="field-community-zoom"
            accept="image/*"
            defaultSrc="./media/online-community-session.jpg"
            defaultAlt="Live online usability session with PRISMA, PIDOS Deaf signers, BIM interpreters, and OCC3 Group 3 team"
            hideUploadUntilHover
            isStatic={isStatic}
            className="h-full w-full"
            mediaClassName="h-full w-full object-contain bg-bauhaus-black"
            placeholder={null}
          />
        </div>
      </div>
    </SlideShell>
  );
}

function Slide25LiveTestingClips() {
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
      num="27"
      eyebrow="FIELD EVALUATION · 4 OF 4 · REAL FOOTAGE"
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

function Slide26DividerKeyFindings() {
  return (
    <ChapterDividerSlide num="28" eyebrow="SECTION 05">
      Key <span className="text-bauhaus-red">Findings</span>
    </ChapterDividerSlide>
  );
}

/* ============================================================================
   SLIDE 27 — RESULT: USABILITY EVALUATION (19-SCREEN AUDIT · E1–E8)
   ============================================================================ */
function Slide27UsabilityEvalResult() {
  const highIssues = [
    { id: 'E1', text: 'Mock 94% / 96% scores imply verified AI' },
    { id: 'E2', text: 'Consent has no decline / practice-only route' },
    { id: 'E3', text: 'No recovery states for drop, camera or upload' },
  ];

  const medIssues = [
    { id: 'E4', text: 'Bottom navigation tabs shift across screens' },
    { id: 'E5', text: 'Timed 2.4s auto-replace creates anxiety' },
    { id: 'E6', text: 'Missing text scale, captions & BIM videos' },
    { id: 'E7', text: 'Duration mismatch (5s consent vs 8s review)' },
    { id: 'E8', text: 'Propped-stand guide ignores 51.7% handheld use' },
  ];

  return (
    <SlideShell
      num="29"
      eyebrow="USABILITY EVALUATION · 19 SCREENS AUDITED"
      title={
        <>
          8 prototype barriers <span className="text-bauhaus-red">flagged early.</span>
        </>
      }
      titleRight={
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-bauhaus-red px-4 py-1.5 mono text-[13.5px] font-extrabold text-bauhaus-cream">
            3 High
          </span>
          <span className="rounded-full bg-bauhaus-yellow px-4 py-1.5 mono text-[13.5px] font-extrabold text-bauhaus-black">
            5 Medium
          </span>
        </div>
      }
    >
      {/* Left 5 cols: 3 High Severity */}
      <div className="col-span-12 @3xl:col-span-5 flex flex-col gap-3.5 rounded-3xl bg-white/95 p-6 shadow-sm ring-2 ring-bauhaus-red/35">
        <div className="flex items-center gap-2 mono text-[14px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-red">
          <AlertTriangle className="h-4 w-4 stroke-[2.6]" />
          High Severity · Blocks Task or Corrupts Data
        </div>
        {highIssues.map((it) => (
          <div
            key={it.id}
            className="flex items-start gap-3.5 rounded-2xl bg-bauhaus-red/10 px-4 py-3.5"
          >
            <span className="shrink-0 rounded-xl bg-bauhaus-red px-3 py-1 mono text-[14px] font-extrabold text-bauhaus-cream">
              {it.id}
            </span>
            <span className="text-[20px] font-extrabold leading-snug text-bauhaus-black">
              {it.text}
            </span>
          </div>
        ))}
      </div>

      {/* Right 7 cols: 5 Medium Severity */}
      <div className="col-span-12 @3xl:col-span-7 flex flex-col gap-2.5 rounded-3xl bg-white/90 p-6 shadow-sm">
        <div className="mono text-[14px] font-extrabold uppercase tracking-[0.12em] text-bauhaus-black mb-1">
          Medium Severity · Friction &amp; Accessibility Gaps
        </div>
        {medIssues.map((it) => (
          <div
            key={it.id}
            className="flex items-center gap-3.5 rounded-2xl bg-bauhaus-sand/55 px-4 py-2.5"
          >
            <span className="shrink-0 rounded-xl bg-bauhaus-yellow px-3 py-1 mono text-[13.5px] font-extrabold text-bauhaus-black">
              {it.id}
            </span>
            <span className="text-[19px] font-bold leading-snug text-bauhaus-black">{it.text}</span>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 28 — USER TESTING RESULT (PART 1): VISUAL 8-SIGNER ICON MATRIX + CHART!
   ============================================================================ */
function Slide28FindingChart() {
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
      num="30"
      eyebrow="USER TESTING RESULT · TASK 1 VIDEO AUDIT (8 SIGNERS)"
      title={
        <>
          6 finished — only <span className="text-bauhaus-red">2 were error-free.</span>
        </>
      }
      titleRight={
        <span className="rounded-full bg-bauhaus-black px-4 py-1.5 mono text-[13px] font-extrabold text-bauhaus-yellow">
          T1: 4 words · T2: 4/5 done (3 clean)
        </span>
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
   SLIDE 29 — USER TESTING RESULT (PART 2): 3 VISUAL FAILURE DIAGRAMS
   ============================================================================ */
function Slide29FailureDiagrams() {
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
      num="31"
      eyebrow="USER TESTING RESULT · WHY ERRORS HAPPENED"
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
   SLIDE 30 — SUS RESULT (SCORES FIRST): SUS ITEM SCORES Q1–Q10
   ============================================================================ */
function Slide30SusQuestions() {
  return (
    <SlideShell
      num="32"
      eyebrow="SUS RESULT · ITEM SCORES (Q1–Q10)"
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
   SLIDE 31 — SUS RESULT (VERDICT + CUSTOM VISUAL SPRITES!)
   ============================================================================ */
function Slide31SusDiagnosis() {
  return (
    <SlideShell
      num="33"
      eyebrow="SUS RESULT · VERDICT & DEAF VOICES"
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
   SLIDE 32 — PURE MINIMALIST CHAPTER DIVIDER: "Before vs After"
   ============================================================================ */
function Slide32BeforeAfterIntro() {
  return (
    <ChapterDividerSlide num="34" eyebrow="SECTION 06">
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
    const base = 35 + idx * 3;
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
   SLIDE 48 — PROJECT MONTAGE VIDEO (EMBEDDED FULL HD 1080P VIDEO ON WARM CANVAS!)
   ============================================================================ */
function Slide48MontageVideo() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell
      num="50"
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
   SLIDE 49 — ROUND TWO VALIDATION & TAKEAWAY (LIGHT PAPER, NO STORE BADGES!)
   ============================================================================ */
function Slide49Validation() {
  const metrics = [
    { num: '01', title: 'Error-Free Rate', desc: 'Separate from raw finish rate', color: 'bg-bauhaus-red' },
    { num: '02', title: 'RTL Order Accuracy', desc: 'Zero reversed Arabic words', color: 'bg-bauhaus-blue' },
    { num: '03', title: 'Playable Uploads', desc: 'Local vs server copy verified', color: 'bg-bauhaus-yellow' },
    { num: '04', title: 'Independent Save', desc: 'Setup help logged separately', color: 'bg-bauhaus-black' },
  ];

  return (
    <SlideShell
      num="51"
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
   SLIDE 50 — FUTURE IMPROVEMENTS (4 CONCRETE REPORT-BACKED UPGRADES)
   ============================================================================ */
function Slide50FutureImprovements() {
  const roadmap = [
    {
      icon: Globe,
      bg: 'bg-bauhaus-blue text-bauhaus-cream',
      title: 'Full BM, Arabic & BIM Guides',
      desc: 'Add Malay/Arabic UI, BIM sign videos, captions & text scaling',
    },
    {
      icon: Cpu,
      bg: 'bg-bauhaus-red text-bauhaus-cream',
      title: 'Validated On-Device AI',
      desc: 'Train on verified continuous clips & replace mock scores',
    },
    {
      icon: ShieldCheck,
      bg: 'bg-bauhaus-yellow text-bauhaus-black',
      title: 'Consent Opt-Out & Offline Sync',
      desc: 'Allow practice without recording & verify playable uploads',
    },
    {
      icon: Users,
      bg: 'bg-bauhaus-black text-bauhaus-yellow',
      title: '45+ & Handheld Round Two',
      desc: 'Recruit older beginners (72.9%) & one-handed users (51.7%)',
    },
  ];

  return (
    <SlideShell
      num="52"
      eyebrow="FUTURE IMPROVEMENTS"
      title={
        <>
          What we will <span className="text-bauhaus-blue">improve next.</span>
        </>
      }
    >
      <div className="col-span-12 grid grid-cols-1 @xl:grid-cols-2 gap-6">
        {roadmap.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-5 rounded-3xl bg-white/95 p-7 shadow-sm"
            >
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${item.bg}`}
              >
                <Icon className="h-7 w-7 stroke-[2.4]" />
              </span>
              <div>
                <h3 className="m-0 text-[24px] font-extrabold leading-tight text-bauhaus-black">
                  {item.title}
                </h3>
                <p className="m-0 mt-2 text-[19px] font-semibold leading-snug text-bauhaus-slate">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SlideShell>
  );
}

/* ============================================================================
   SLIDE 51 — DEDICATED Q & A SLIDE (LIGHT WARM CANVAS)
   ============================================================================ */
function Slide51QnA() {
  return (
    <SlideShell
      num="53"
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
   SLIDE 52 — DEDICATED THANK YOU SLIDE WITH PRISMA / KLSD GROUP VISIT PHOTO!
   ============================================================================ */
function Slide52ThankYou() {
  const { isStatic } = useSlideAnimation();

  return (
    <SlideShell num="54" eyebrow="CLOSING">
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
  Slide02TaskAllocation,
  Slide02StakeholderNeeds,
  Slide03Problem,
  Slide04TahjaLive,
  Slide05TwoGoals,
  Slide06DividerUserResearch,
  Slide07Infographic,
  Slide08ResearchDesign1,
  Slide09ResearchDesign2,
  Slide10DividerUserPersona,
  Slide11PersonaAiman,
  Slide12PersonaAishah,
  Slide13PersonaFaizal,
  Slide14AgeGapCritique,
  Slide15DividerAppArchitecture,
  Slide16UserTaskList,
  Slide17InfoArchitecture,
  Slide18ModeResearch,
  Slide19ModePractice,
  Slide20DesignSystem,
  Slide21DividerFieldEvaluation,
  Slide22EvalManagement,
  Slide23FieldInPerson,
  Slide24FieldRemote,
  Slide26FieldCommunityZoom,
  Slide25LiveTestingClips,
  Slide26DividerKeyFindings,
  Slide27UsabilityEvalResult,
  Slide28FindingChart,
  Slide29FailureDiagrams,
  Slide30SusQuestions,
  Slide31SusDiagnosis,
  Slide32BeforeAfterIntro,
  ...REDESIGN_TRILOGY_COMPONENTS,
  Slide48MontageVideo,
  Slide49Validation,
  Slide50FutureImprovements,
  Slide51QnA,
  Slide52ThankYou,
];
