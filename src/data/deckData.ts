export interface SlideMeta {
  id: number;
  num: string;
  eyebrow: string;
  label: string;
  targetSeconds: number;
  notes: string[];
}

export interface PersonaSlideData {
  id: string;
  slideNum: string;
  index: string;
  name: string;
  age: number;
  role: string;
  avatar: string;
  summary: string;
  designFix: string;
  accentBg: string;
  accentText: string;
}

export interface SusItemScore {
  code: string;
  label: string;
  score: number;
  tone: 'positive' | 'neutral' | 'critical';
}

export interface BeforeAfterCase {
  id: string;
  index: string;
  title: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  changes: string[];
  impact: string;
}

export const DECK_CONFIG = {
  company: 'HijaiyahHand · Tahja',
  title: 'HijaiyahHand / Tahja — Continuous Hijaiyah Sign Language UX',
  presenterTitle: 'HijaiyahHand · Tahja — Solo Presenter Console',
  course: 'WIA2010 HCI · OCC3 Group 3 · Universiti Malaya',
  presenter: 'Ethan Lim Yik Hern',
  stakeholder: 'Mr. Elgilanni',
  targetTotalSeconds: 600,
};

export const PERSONAS: PersonaSlideData[] = [
  {
    id: 'aiman',
    slideNum: '10',
    index: '01 / 03',
    name: 'Aiman Hakim',
    age: 28,
    role: 'Deaf Adult Learner',
    avatar: './media/persona-aiman.jpg',
    summary: 'Fluent Deaf signer whose natural flow breaks when forced to pause after each letter.',
    designFix: 'Whole-word recording + single-letter Undo',
    accentBg: 'bg-bauhaus-red',
    accentText: 'text-bauhaus-red',
  },
  {
    id: 'aishah',
    slideNum: '11',
    index: '02 / 03',
    name: 'Aishah Rahman',
    age: 34,
    role: 'Special Education Teacher',
    avatar: './media/persona-aishah.png',
    summary: 'A teacher who struggles to teach Hijaiyah finger transitions using static pictures.',
    designFix: '0.5× slow-motion transition replays',
    accentBg: 'bg-bauhaus-blue',
    accentText: 'text-bauhaus-blue',
  },
  {
    id: 'faizal',
    slideNum: '12',
    index: '03 / 03',
    name: 'Encik Faizal',
    age: 42,
    role: 'Hard-of-Hearing Learner',
    avatar: './media/persona-faizal.png',
    summary: 'An adult learner exhausted by subtle spoken cues who wants calm visual practice.',
    designFix: 'Large RTL Arabic + optional Rumi',
    accentBg: 'bg-bauhaus-yellow',
    accentText: 'text-bauhaus-blue',
  },
];

export const SUS_ITEMS: SusItemScore[] = [
  { code: 'Q3', label: 'Easy to use', score: 14, tone: 'positive' },
  { code: 'Q9', label: 'Felt confident', score: 14, tone: 'positive' },
  { code: 'Q7', label: 'Learn quickly', score: 13, tone: 'positive' },
  { code: 'Q8', label: 'Not cumbersome (reversed)', score: 13, tone: 'neutral' },
  { code: 'Q1/Q5', label: 'Frequent use & well integrated', score: 12, tone: 'neutral' },
  { code: 'Q2/4/6', label: 'Complexity, support & inconsistency', score: 8, tone: 'neutral' },
  { code: 'Q10', label: 'Needed to learn a lot before starting', score: 6, tone: 'critical' },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'camera-calibration',
    index: '01',
    title: 'Live Camera Calibration',
    beforeSrc: './media/redesign/image8.png',
    afterSrc: './media/redesign/image10.png',
    beforeAlt: 'Before: Center-only camera calibration',
    afterAlt: 'After: Hand-Only Crop, Angled Side Setup, and movable Left/Center/Right box',
    changes: [
      'Hand-Only Crop (Face Excluded) protects privacy',
      'Rear Camera / Angled Side Setup switcher',
      'Movable Left / Center / Right framing box',
    ],
    impact: 'Eliminates direct-camera discomfort and supports signing beside the body.',
  },
  {
    id: 'word-motion-guide',
    index: '02',
    title: 'Word Motion Guide',
    beforeSrc: './media/redesign/image5.png',
    afterSrc: './media/redesign/image1.png',
    beforeAlt: 'Before: Small static hand icons',
    afterAlt: 'After: Thick outlines, color-coded fingers, numbered arrows, Tap to Enlarge, and 0.5x variants',
    changes: [
      'Thick outlines + color-coded moving fingers',
      'Numbered ① → ② → ③ arrows + Tap to Enlarge',
      '0.5× slow-mo أ / إ (Above / Below) motion demos',
    ],
    impact: 'Mature Deaf learners (45+) immediately see exact finger shapes and direction.',
  },
  {
    id: 'active-recording',
    index: '03',
    title: 'Active Continuous Recording',
    beforeSrc: './media/redesign/image6.png',
    afterSrc: './media/redesign/image4.png',
    beforeAlt: 'Before: Equal letter pills with small bottom instruction',
    afterAlt: 'After: Gold START ① ك ← cue, top smooth-sign banner, and enlarged red DONE button',
    changes: [
      'Gold START ① ك ← highlights the rightmost letter',
      'Bold “Sign word once smoothly → Tap DONE” banner',
      'Enlarged high-contrast ■ DONE (Stop Take) button',
    ],
    impact: 'Prevents signing Arabic words backwards and removes hesitation on when to stop.',
  },
  {
    id: 'word-review',
    index: '04',
    title: 'Word Review',
    beforeSrc: './media/redesign/image2.png',
    afterSrc: './media/redesign/image9.png',
    beforeAlt: 'Before: Long review screen without take separation or upload state',
    afterAlt: 'After: Separated Target Word vs Active Clip Take 2, Take 1/2 playback tabs, and Saved/Upload badge',
    changes: [
      'Splits TARGET WORD from ACTIVE CLIP (Take 2 · Unsaved)',
      '▶ Replay Take 1 / ▶ Replay Take 2 comparison tabs',
      'Saved on Device • Upload Pending badge + Mock label',
    ],
    impact: 'Ends retake confusion and makes offline save vs. upload status clear.',
  },
  {
    id: 'sandbox-untimed',
    index: '05',
    title: 'Free Sign-to-Text Sandbox',
    beforeSrc: './media/redesign/image7.png',
    afterSrc: './media/redesign/image3.png',
    beforeAlt: 'Before: Ticking 2.4s Auto-Replace countdown in Sandbox',
    afterAlt: 'After: Untimed Edit Mode, BIM Help, tap-to-edit RTL tiles, and manual Re-Sign / Undo',
    changes: [
      'Removed ticking 2.4s auto-replace countdown',
      'Untimed Edit Mode: tap any RTL tile at your own pace',
      'Manual Re-Sign / Undo Last + header BIM Help',
    ],
    impact: 'Eliminates time anxiety for mature Deaf users (72.9% aged 45+) during self-correction.',
  },
];

const redesignSlides: SlideMeta[] = BEFORE_AFTER_CASES.flatMap((c, i) => {
  const baseId = 28 + i * 3;
  return [
    {
      id: baseId,
      num: String(baseId).padStart(2, '0'),
      eyebrow: `REDESIGN ${c.index} / 05 · COMPARE`,
      label: `${c.title} (Compare)`,
      targetSeconds: 10,
      notes: [
        `REDESIGN ${c.index} OVERVIEW: Show ${c.title} side-by-side first so the evaluator grasps the full Before → After shift immediately.`,
        `TRANSITION → Press ↓ to zoom into the old screen for close inspection.`,
      ],
    },
    {
      id: baseId + 1,
      num: String(baseId + 1).padStart(2, '0'),
      eyebrow: `REDESIGN ${c.index} / 05 · BEFORE ZOOM`,
      label: `${c.title} (Before Zoom)`,
      targetSeconds: 8,
      notes: [
        `ZOOM OLD UI: Point directly to the enlarged Before screen on the left while keeping the upgrade bullets steady on the right.`,
        `TRANSITION → Press ↓ to zoom into the redesigned v2 screen.`,
      ],
    },
    {
      id: baseId + 2,
      num: String(baseId + 2).padStart(2, '0'),
      eyebrow: `REDESIGN ${c.index} / 05 · AFTER ZOOM`,
      label: `${c.title} (After v2 Zoom)`,
      targetSeconds: 8,
      notes: [
        `ZOOM NEW UI: Highlight the exact v2 improvements clearly on the enlarged After screen: ${c.changes.join('; ')}.`,
        `IMPACT: ${c.impact}`,
        `TRANSITION → Press ↓ for the next screen.`,
      ],
    },
  ];
});

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    num: '01',
    eyebrow: 'COVER',
    label: 'HijaiyahHand',
    targetSeconds: 15,
    notes: [
      'OPEN CLEAR & CONFIDENT: Good afternoon everyone. Today I am presenting HijaiyahHand—our WIA2010 HCI mobile design and usability study for Deaf and hard-of-hearing Hijaiyah learners.',
      'TRANSITION → Let’s start directly with what our stakeholder needed.',
    ],
  },
  {
    id: 2,
    num: '02',
    eyebrow: 'STAKEHOLDER NEEDS',
    label: 'Glove → Phone Camera',
    targetSeconds: 20,
    notes: [
      'Mr. Elgilanni’s earlier FYP smart glove proved 28-sign recognition with PRISMA, but buying hardware locks out learners. Moving to a smartphone camera with MediaPipe removes hardware cost.',
      'Three core rules: 100% visual one-task screens, locked word prompt as AI label, and never fake unvalidated AI accuracy.',
      'TRANSITION → Here are the three gaps in existing tools.',
    ],
  },
  {
    id: 3,
    num: '03',
    eyebrow: 'EXISTING GAPS',
    label: 'Why Current Tools Fail',
    targetSeconds: 18,
    notes: [
      'Existing solutions leave three clear gaps: smart gloves cost money, Qur’an apps like Tarteel rely purely on voice audio, and static single-letter models miss continuous finger transitions.',
      'TRANSITION → Rather than stopping at mockups, this research already lives as a real app.',
    ],
  },
  {
    id: 4,
    num: '04',
    eyebrow: 'LIVE PRODUCT',
    label: 'Meet Tahja',
    targetSeconds: 15,
    notes: [
      'Meet Tahja—already downloadable on both the App Store and Google Play, while HijaiyahHand guides its next UX iteration.',
      'TRANSITION → Together, the system serves two clear goals.',
    ],
  },
  {
    id: 5,
    num: '05',
    eyebrow: 'TWO GOALS',
    label: 'Learning & Research Data',
    targetSeconds: 20,
    notes: [
      'Goal 1: accessible visual-first learning across all 28 Hijaiyah letters. Goal 2: gathering consented continuous word recordings because public datasets are very limited—and one misread letter changes a Qur’anic verse.',
      'TRANSITION → Next, we surveyed 59 members of the Deaf community so real data drove every UI decision.',
    ],
  },
  {
    id: 6,
    num: '06',
    eyebrow: 'SECTION 01',
    label: 'User Research',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing User Research.',
      'TRANSITION → Press ↓ to walk through survey data and design decisions.',
    ],
  },
  {
    id: 7,
    num: '07',
    eyebrow: 'RESEARCH → DESIGN (1 / 2)',
    label: 'Who We Design For',
    targetSeconds: 22,
    notes: [
      '98.3% are Deaf or hard-of-hearing → 100% visual-first UI. 72.9% are aged 45 or above → larger Arabic text and calm unhurried pacing.',
      'TRANSITION → Two signing habits shaped recording and ergonomics.',
    ],
  },
  {
    id: 8,
    num: '08',
    eyebrow: 'RESEARCH → DESIGN (2 / 2)',
    label: 'How They Sign',
    targetSeconds: 22,
    notes: [
      '57.9% sign continuously without pausing → whole-word recording separated from letter drills. 51.7% hold the phone in one hand → must support handheld use, not only stands.',
      'TRANSITION → Let’s meet the three personas representing our learners.',
    ],
  },
  {
    id: 9,
    num: '09',
    eyebrow: 'SECTION 02',
    label: 'User Persona',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing User Personas.',
      'TRANSITION → Press ↓ to meet Aiman, Aishah, and Encik Faizal.',
    ],
  },
  {
    id: 10,
    num: '10',
    eyebrow: 'PERSONA 01 / 03',
    label: 'Aiman Hakim (28)',
    targetSeconds: 12,
    notes: [
      'Aiman is a fluent Deaf adult learner—forced pauses break his natural fingerspelling, so he needs whole-word recording plus single-letter Undo.',
      'TRANSITION → Next, our special education teacher persona.',
    ],
  },
  {
    id: 11,
    num: '11',
    eyebrow: 'PERSONA 02 / 03',
    label: 'Aishah Rahman (34)',
    targetSeconds: 12,
    notes: [
      'Aishah teaches Qur’an to Deaf students and struggles to explain finger transitions from static textbook pictures—so she needs 0.5x slow-motion replays.',
      'TRANSITION → Third, our hard-of-hearing adult learner.',
    ],
  },
  {
    id: 12,
    num: '12',
    eyebrow: 'PERSONA 03 / 03',
    label: 'Encik Faizal (42)',
    targetSeconds: 12,
    notes: [
      'Encik Faizal is hard-of-hearing and exhausted by subtle spoken cues—he needs large RTL Arabic spelling checks with optional Rumi labels.',
      'TRANSITION → Looking back honestly at our personas, we caught one important blind spot.',
    ],
  },
  {
    id: 13,
    num: '13',
    eyebrow: 'SELF-CRITIQUE',
    label: 'Age Representation Gap',
    targetSeconds: 15,
    notes: [
      '72.9% of our survey respondents were aged 45+, yet all three personas are aged 28–42. Round Two explicitly recruits older beginners.',
      'TRANSITION → Now let’s move into our App Architecture.',
    ],
  },
  {
    id: 14,
    num: '14',
    eyebrow: 'SECTION 03',
    label: 'App Architecture',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing App Architecture.',
      'TRANSITION → Press ↓ to show the two distinct app modes and accessibility craft.',
    ],
  },
  {
    id: 15,
    num: '15',
    eyebrow: 'MODE 1 OF 2',
    label: 'Research Recording Mode',
    targetSeconds: 20,
    notes: [
      'Mode 1 handles prompted research recording across three focused steps: voluntary consent, locked-prompt whole-word recording, and review & confirmed save—protecting ML ground-truth labels.',
      'TRANSITION → And for anyone who wants free practice without uploading data…',
    ],
  },
  {
    id: 16,
    num: '16',
    eyebrow: 'MODE 2 OF 2',
    label: 'Self-Paced Practice Mode',
    targetSeconds: 20,
    notes: [
      'Mode 2 separates free learning completely: the 28-letter dictionary, 0.5x slow-motion letter explorer, and an editable Sign-to-Text sandbox with zero risk to research labels.',
      'TRANSITION → Let’s look closely at our visual accessibility craft.',
    ],
  },
  {
    id: 17,
    num: '17',
    eyebrow: 'VISUAL & ACCESSIBILITY',
    label: 'Contrast, Status & RTL',
    targetSeconds: 24,
    notes: [
      'Primary buttons deliver a verified 6.1-to-1 WCAG AA contrast ratio; every state pairs color, icon, and explicit label; and large right-to-left Arabic glyphs pair with optional Rumi labels.',
      'TRANSITION → Next, let’s move into real-world Field Evaluation.',
    ],
  },
  {
    id: 18,
    num: '18',
    eyebrow: 'SECTION 04',
    label: 'Field Evaluation',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing Field Evaluation with Malaysia’s Deaf community.',
      'TRANSITION → Press ↓ to share KLSD visits, remote sessions, and live clips.',
    ],
  },
  {
    id: 19,
    num: '19',
    eyebrow: 'FIELD EVALUATION · 1 / 3',
    label: 'KLSD In-Person Visits',
    targetSeconds: 20,
    notes: [
      'We triangulated 19 audited screens, 8 Deaf signers video-logged on Tahja, 5 SUS surveys, and in-person visits at KLSD shown here.',
      'TRANSITION → Alongside in-person visits, we ran remote testing in BM and BIM.',
    ],
  },
  {
    id: 20,
    num: '20',
    eyebrow: 'FIELD EVALUATION · 2 / 3',
    label: 'Remote BM & BIM Session',
    targetSeconds: 15,
    notes: [
      'Remote onboarding in Bahasa Melayu and BIM immediately revealed Google Play invited-account friction before learners reached task 1.',
      'TRANSITION → Let’s watch two real recordings captured directly inside Tahja at KLSD.',
    ],
  },
  {
    id: 21,
    num: '21',
    eyebrow: 'FIELD EVALUATION · 3 / 3',
    label: 'Live User Testing Clips',
    targetSeconds: 30,
    notes: [
      'Play either short clip (13.3s / 15.0s). Notice full-face front-camera framing, smooth continuous hand flow, and the 15-second take duration.',
      'TRANSITION → Now let’s look at our Key Findings.',
    ],
  },
  {
    id: 22,
    num: '22',
    eyebrow: 'SECTION 05',
    label: 'Key Findings',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing what we discovered from the video audit and SUS scores.',
      'TRANSITION → Press ↓ for Key Finding 01: completion rate vs. error-free rate.',
    ],
  },
  {
    id: 23,
    num: '23',
    eyebrow: 'KEY FINDING 01 · CHART',
    label: '6/8 Finished → Only 2/8 Error-Free',
    targetSeconds: 22,
    notes: [
      'Look at all 8 signers visually: 6 of 8 (75%) finished Task 1, yet 4 of those 6 had errors—leaving only 2 of 8 (25%) truly error-free.',
      'TRANSITION → Three visual breakdowns explain exactly what went wrong.',
    ],
  },
  {
    id: 24,
    num: '24',
    eyebrow: 'KEY FINDING 01 · BREAKDOWN',
    label: '3 Failure Patterns',
    targetSeconds: 24,
    notes: [
      'First, reversed signs: Signer F signed all 4 words left-to-right instead of RTL. Second, repeated takes: Signer C repeated 2–6 times until the 15s timeout. Third, silent data loss: Signer B lost a clip ending during upload.',
      'TRANSITION → Next, let’s inspect the SUS Q1–Q10 item scores from our participants.',
    ],
  },
  {
    id: 25,
    num: '25',
    eyebrow: 'KEY FINDING 02 · SCORES',
    label: 'SUS Item Scores (Q1–Q10)',
    targetSeconds: 22,
    notes: [
      'Ease of Use (Q3) and Confidence (Q9) both tied highest at 14/20—while Q10 (“needed to learn a lot before starting”) dropped sharply to 6/20.',
      'TRANSITION → Press ↓ for the clear SUS verdict and top community insights.',
    ],
  },
  {
    id: 26,
    num: '26',
    eyebrow: 'KEY FINDING 02 · VERDICT',
    label: 'SUS 54.0 & Deaf Voices',
    targetSeconds: 24,
    notes: [
      'Mean SUS was 54.0 (n = 5): setup and onboarding need improvement. Two KLSD insights directly drive our v2 redesigns: hand-only privacy with side-body framing, and bold animated motion guides.',
      'TRANSITION → Now let’s move from findings into our Before vs After redesigns.',
    ],
  },
  {
    id: 27,
    num: '27',
    eyebrow: 'SECTION 06',
    label: 'Before vs After',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing the Before vs After UI redesigns.',
      'TRANSITION → Press ↓ to start with Redesign 01: Live Camera Calibration.',
    ],
  },
  ...redesignSlides,
  {
    id: 43,
    num: '43',
    eyebrow: 'PROJECT MONTAGE',
    label: 'Montage Video (2:16)',
    targetSeconds: 45,
    notes: [
      'Play the embedded project montage video (2:16, Full HD) directly on stage—you can play the full clip or key highlights depending on time.',
      'TRANSITION → Finally, our Round Two validation plan.',
    ],
  },
  {
    id: 44,
    num: '44',
    eyebrow: 'VALIDATION',
    label: 'Round Two & Takeaway',
    targetSeconds: 25,
    notes: [
      'In Round Two, we test Hijaiyah v2 with 5–8 DHH learners—explicitly including 45+ beginners and handheld users—measuring Error-Free Rate, RTL Accuracy, Playable Uploads, and Independent Save separately.',
      'Core takeaway: Accessible UX is measured by reliable outcomes, not finished tasks.',
      'TRANSITION → Press ↓ for Q&A.',
    ],
  },
  {
    id: 45,
    num: '45',
    eyebrow: 'DISCUSSION',
    label: 'Q & A',
    targetSeconds: 10,
    notes: [
      'Open the floor calmly for questions from the evaluator.',
      'TRANSITION → Press ↓ after Q&A to close on Thank You.',
    ],
  },
  {
    id: 46,
    num: '46',
    eyebrow: 'CLOSING',
    label: 'Thank You',
    targetSeconds: 10,
    notes: [
      'Thank the evaluator, our stakeholder Mr. Elgilanni, and the Deaf community at KLSD & PRISMA.',
    ],
  },
];
