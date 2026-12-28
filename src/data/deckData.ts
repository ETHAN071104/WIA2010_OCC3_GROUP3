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
    slideNum: '12',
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
    slideNum: '13',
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
    slideNum: '14',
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
  const baseId = 35 + i * 3;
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
      'TRANSITION → First, a quick overview of how our team divided the work.',
    ],
  },
  {
    id: 2,
    num: '02',
    eyebrow: 'TEAM INTRO',
    label: 'Task Allocation',
    targetSeconds: 15,
    notes: [
      'INTRODUCE TEAM ROLES: Briefly acknowledge OCC3 Group 3’s division of work—Imran led the user feedback survey, Mingze created our personas, I conducted the stakeholder interview with Mr. Elgilanni, Akif led data analysis, and Aliff, Kok Thye, Akmal, and Azmizi handled design and coding.',
      'TRANSITION → Let’s start directly with what our stakeholder needed.',
    ],
  },
  {
    id: 3,
    num: '03',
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
    id: 4,
    num: '04',
    eyebrow: 'EXISTING GAPS',
    label: 'Why Current Tools Fail',
    targetSeconds: 18,
    notes: [
      'Existing solutions leave three clear gaps: smart gloves cost money, Qur’an apps like Tarteel rely purely on voice audio, and static single-letter models miss continuous finger transitions.',
      'TRANSITION → Rather than stopping at mockups, this research already lives as a real app.',
    ],
  },
  {
    id: 5,
    num: '05',
    eyebrow: 'LIVE PRODUCT',
    label: 'Meet Tahja',
    targetSeconds: 15,
    notes: [
      'Meet Tahja—already downloadable on both the App Store and Google Play, while HijaiyahHand guides its next UX iteration.',
      'TRANSITION → Together, the system serves two clear goals.',
    ],
  },
  {
    id: 6,
    num: '06',
    eyebrow: 'TWO GOALS',
    label: 'Learning & Research Data',
    targetSeconds: 20,
    notes: [
      'Goal 1: accessible visual-first learning across all 28 Hijaiyah letters. Goal 2: gathering consented continuous word recordings because public datasets are very limited—and one misread letter changes a Qur’anic verse.',
      'TRANSITION → Next, we surveyed 59 members of the Deaf community so real data drove every UI decision.',
    ],
  },
  {
    id: 7,
    num: '07',
    eyebrow: 'SECTION 01',
    label: 'User Research',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing User Research.',
      'TRANSITION → Press ↓ for our one-page User Research Infographic.',
    ],
  },
  {
    id: 8,
    num: '08',
    eyebrow: 'USER RESEARCH · INFOGRAPHIC',
    label: 'User Research Infographic',
    targetSeconds: 20,
    notes: [
      'INFOGRAPHIC OVERVIEW: All N=59 survey data at a glance—98.3% DHH, 72.9% aged 45+, 57.9% continuous signing, 51.7% handheld—plus top Malay accessibility requests: BM instructions (42), BIM videos (31), captions (29), text size (27).',
      'TRANSITION → Let’s translate these headline numbers directly into our UI rules.',
    ],
  },
  {
    id: 9,
    num: '09',
    eyebrow: 'RESEARCH → DESIGN (1 / 2)',
    label: 'Who We Design For',
    targetSeconds: 18,
    notes: [
      '98.3% are Deaf or hard-of-hearing → 100% visual-first UI. 72.9% are aged 45 or above → larger Arabic text and calm unhurried pacing.',
      'TRANSITION → Two signing habits shaped recording and ergonomics.',
    ],
  },
  {
    id: 10,
    num: '10',
    eyebrow: 'RESEARCH → DESIGN (2 / 2)',
    label: 'How They Sign',
    targetSeconds: 18,
    notes: [
      '57.9% sign continuously without pausing → whole-word recording separated from letter drills. 51.7% hold the phone in one hand → must support handheld use, not only stands.',
      'TRANSITION → Let’s meet the three personas representing our learners.',
    ],
  },
  {
    id: 11,
    num: '11',
    eyebrow: 'SECTION 02',
    label: 'User Persona',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing User Personas.',
      'TRANSITION → Press ↓ to meet Aiman, Aishah, and Encik Faizal.',
    ],
  },
  {
    id: 12,
    num: '12',
    eyebrow: 'PERSONA 01 / 03',
    label: 'Aiman Hakim (28)',
    targetSeconds: 12,
    notes: [
      'Aiman is a fluent Deaf adult learner—forced pauses break his natural fingerspelling, so he needs whole-word recording plus single-letter Undo.',
      'TRANSITION → Next, our special education teacher persona.',
    ],
  },
  {
    id: 13,
    num: '13',
    eyebrow: 'PERSONA 02 / 03',
    label: 'Aishah Rahman (34)',
    targetSeconds: 12,
    notes: [
      'Aishah teaches Qur’an to Deaf students and struggles to explain finger transitions from static textbook pictures—so she needs 0.5x slow-motion replays.',
      'TRANSITION → Third, our hard-of-hearing adult learner.',
    ],
  },
  {
    id: 14,
    num: '14',
    eyebrow: 'PERSONA 03 / 03',
    label: 'Encik Faizal (42)',
    targetSeconds: 12,
    notes: [
      'Encik Faizal is hard-of-hearing and exhausted by subtle spoken cues—he needs large RTL Arabic spelling checks with optional Rumi labels.',
      'TRANSITION → Looking back honestly at our personas, we caught one important blind spot.',
    ],
  },
  {
    id: 15,
    num: '15',
    eyebrow: 'SELF-CRITIQUE',
    label: 'Age Representation Gap',
    targetSeconds: 15,
    notes: [
      '72.9% of our survey respondents were aged 45+, yet all three personas are aged 28–42. Round Two explicitly recruits older beginners.',
      'TRANSITION → Now let’s move into our App Architecture.',
    ],
  },
  {
    id: 16,
    num: '16',
    eyebrow: 'SECTION 03',
    label: 'App Architecture',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing App Architecture.',
      'TRANSITION → Press ↓ for our User Task List classified by Event, Data, and Both.',
    ],
  },
  {
    id: 17,
    num: '17',
    eyebrow: 'USER TASK LIST · EVENT / DATA / BOTH',
    label: 'User Task List (Event / Data / Both)',
    targetSeconds: 22,
    notes: [
      'TASK CLASSIFICATION: S1 (First Visit & Consent routing), S2 (0.5x Demo replay), and S3 (Sandbox Undo) are Event-driven UI interactions; S5 (Return & Resume sync check) is Data-driven retrieval; S4 (Prompted Recording T1–T3: Record → Retake → Confirmed Save) combines Both live interaction events and persistent ML dataset storage.',
      'TRANSITION → Here is how those tasks map onto our Information Architecture.',
    ],
  },
  {
    id: 18,
    num: '18',
    eyebrow: 'INFORMATION ARCHITECTURE',
    label: 'Information Architecture',
    targetSeconds: 22,
    notes: [
      'INFORMATION ARCHITECTURE: Linear onboarding (Welcome → Setup → Consent with a Decline-to-Practice bypass → Calibration) leads into Home Hub with 4 fixed primary tabs (Home, Record Mode 1, Sandbox Mode 2, Dictionary) and Settings anchored in the header.',
      'TRANSITION → Let’s walk through the actual screens in Mode 1 and Mode 2.',
    ],
  },
  {
    id: 19,
    num: '19',
    eyebrow: 'MODE 1 OF 2',
    label: 'Research Recording Mode',
    targetSeconds: 18,
    notes: [
      'Mode 1 handles prompted research recording across three focused steps: voluntary consent, locked-prompt whole-word recording, and review & confirmed save—protecting ML ground-truth labels.',
      'TRANSITION → And for anyone who wants free practice without uploading data…',
    ],
  },
  {
    id: 20,
    num: '20',
    eyebrow: 'MODE 2 OF 2',
    label: 'Self-Paced Practice Mode',
    targetSeconds: 18,
    notes: [
      'Mode 2 separates free learning completely: the 28-letter dictionary, 0.5x slow-motion letter explorer, and an editable Sign-to-Text sandbox with zero risk to research labels.',
      'TRANSITION → Let’s look closely at our visual accessibility craft.',
    ],
  },
  {
    id: 21,
    num: '21',
    eyebrow: 'VISUAL & ACCESSIBILITY',
    label: 'Contrast, Status & RTL',
    targetSeconds: 20,
    notes: [
      'Primary buttons deliver a verified 6.1-to-1 WCAG AA contrast ratio; every state pairs color, icon, and explicit label; and large right-to-left Arabic glyphs pair with optional Rumi labels.',
      'TRANSITION → Next, let’s move into real-world Field Evaluation.',
    ],
  },
  {
    id: 22,
    num: '22',
    eyebrow: 'SECTION 04',
    label: 'Field Evaluation',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing Field Evaluation with Malaysia’s Deaf community.',
      'TRANSITION → Press ↓ to explain how we managed both usability evaluation and live user testing.',
    ],
  },
  {
    id: 23,
    num: '23',
    eyebrow: 'EVALUATION & TESTING PROTOCOL',
    label: 'How We Managed Testing & Voices',
    targetSeconds: 25,
    notes: [
      'HOW WE MANAGED TASKS: First, our team audited 19 Figma screens for High/Medium severity barriers (E1–E8). Second, from Dec 21–23 we ran live Tahja user testing (KLSD in-person + remote BM/BIM) using progressive word sets T1 (4 two-letter), T2 (9 three-letter), and T3 (Level 1).',
      'WHO & HOW MANY: 8 Deaf signers (A–H) were video-logged; 5 anonymous respondents (P01–P05) completed SUS separately; and a Dec 26 KLSD community session captured 9 candid comments—shown on the right.',
      'TRANSITION → Here are photos and real footage from our in-person and remote sessions.',
    ],
  },
  {
    id: 24,
    num: '24',
    eyebrow: 'FIELD EVALUATION · 1 / 4',
    label: 'KLSD In-Person Visits',
    targetSeconds: 15,
    notes: [
      'In-person testing at KLSD used a mounted desk phone, triangulating 19 audited screens, 8 signers, 5 SUS forms, and 9 Deaf community insights.',
      'TRANSITION → Alongside in-person visits, we ran remote testing in BM and BIM.',
    ],
  },
  {
    id: 25,
    num: '25',
    eyebrow: 'FIELD EVALUATION · 2 / 4',
    label: 'Remote BM & BIM Session',
    targetSeconds: 15,
    notes: [
      'Remote onboarding in Bahasa Melayu and BIM immediately revealed Google Play invited-account friction before learners reached task 1.',
      'TRANSITION → Let’s watch two real recordings captured directly inside Tahja at KLSD.',
    ],
  },
  {
    id: 26,
    num: '26',
    eyebrow: 'FIELD EVALUATION · 3 / 4',
    label: 'PRISMA & PIDOS Live Session',
    targetSeconds: 15,
    notes: [
      'PROOF OF REAL COMMUNITY ENGAGEMENT: Point out the live online session bringing together Deaf participants from PRISMA (Persatuan Orang Pekak Islam Malaysia) and PIDOS, Malaysian Sign Language (BIM) interpreters (JBI), and our OCC3 Group 3 team.',
      'TRANSITION → Now let’s watch two short recordings captured directly from real Deaf signers inside Tahja.',
    ],
  },
  {
    id: 27,
    num: '27',
    eyebrow: 'FIELD EVALUATION · 4 / 4',
    label: 'Live User Testing Clips',
    targetSeconds: 25,
    notes: [
      'Play either short clip (13.3s / 15.0s). Notice full-face front-camera framing, smooth continuous hand flow, and the 15-second take duration.',
      'TRANSITION → Now let’s look at our Key Findings from both evaluation tracks.',
    ],
  },
  {
    id: 28,
    num: '28',
    eyebrow: 'SECTION 05',
    label: 'Key Findings',
    targetSeconds: 4,
    notes: [
      'Clean pause slide introducing Usability Evaluation results, User Testing results, and SUS results.',
      'TRANSITION → Press ↓ starting with Usability Evaluation results from our 19-screen audit.',
    ],
  },
  {
    id: 29,
    num: '29',
    eyebrow: 'USABILITY EVALUATION · 19 SCREENS',
    label: 'Usability Evaluation (E1–E8)',
    targetSeconds: 24,
    notes: [
      'USABILITY EVALUATION RESULTS (19 screens audited): 3 High-Severity issues (E1 misleading mock 94%/96% scores, E2 no consent decline/practice-only path, E3 no failure recovery states) and 5 Medium-Severity issues (E4 inconsistent tabs, E5 2.4s timed auto-replace anxiety, E6 missing text scaling/captions/BIM, E7 5s vs 8s copy mismatch, E8 stand-only assumption).',
      'TRANSITION → Now let’s see what actually happened during live User Testing with 8 Deaf signers.',
    ],
  },
  {
    id: 30,
    num: '30',
    eyebrow: 'USER TESTING RESULT · CHART',
    label: '6/8 Finished → Only 2/8 Error-Free',
    targetSeconds: 22,
    notes: [
      'USER TESTING RESULTS (WHAT THEY DID): On T1 (4 two-letter words), 6 of 8 (75%) finished, yet 4 had errors—leaving only 2 of 8 (25%) truly error-free. On T2 (9 three-letter words), 4 of 5 finished (80%) with 3 error-free (60%); Signer A stopped T3 at 42/138.',
      'TRANSITION → Three visual breakdowns explain exactly what went wrong.',
    ],
  },
  {
    id: 31,
    num: '31',
    eyebrow: 'USER TESTING RESULT · BREAKDOWN',
    label: '3 Failure Patterns',
    targetSeconds: 22,
    notes: [
      'First, reversed signs: Signer F signed all 4 T1 words left-to-right instead of RTL. Second, repeated takes: Signer C repeated 2–6 times until the 15s timeout. Third, silent data loss: Signer B lost a clip ending during upload.',
      'TRANSITION → Next, let’s inspect the SUS Q1–Q10 item scores from our participants.',
    ],
  },
  {
    id: 32,
    num: '32',
    eyebrow: 'SUS RESULT · SCORES',
    label: 'SUS Item Scores (Q1–Q10)',
    targetSeconds: 20,
    notes: [
      'Ease of Use (Q3) and Confidence (Q9) both tied highest at 14/20—while Q10 (“needed to learn a lot before starting”) dropped sharply to 6/20.',
      'TRANSITION → Press ↓ for the clear SUS verdict and top community insights.',
    ],
  },
  {
    id: 33,
    num: '33',
    eyebrow: 'SUS RESULT · VERDICT',
    label: 'SUS 54.0 & Deaf Voices',
    targetSeconds: 22,
    notes: [
      'Mean SUS was 54.0 (n = 5, median 50, range 47.5–67.5): setup and onboarding need improvement. Two KLSD insights directly drive our v2 redesigns: hand-only privacy with side-body framing, and bold animated motion guides.',
      'TRANSITION → Now let’s move from findings into our Before vs After redesigns.',
    ],
  },
  {
    id: 34,
    num: '34',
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
    id: 50,
    num: '50',
    eyebrow: 'PROJECT MONTAGE',
    label: 'Montage Video (2:16)',
    targetSeconds: 45,
    notes: [
      'Play the embedded project montage video (2:16, Full HD) directly on stage—you can play the full clip or key highlights depending on time.',
      'TRANSITION → Finally, our Round Two validation metrics and future improvements.',
    ],
  },
  {
    id: 51,
    num: '51',
    eyebrow: 'VALIDATION',
    label: 'Round Two Metrics',
    targetSeconds: 20,
    notes: [
      'In Round Two, we measure Error-Free Rate, RTL Accuracy, Playable Uploads, and Independent Save separately so fast completion can never hide broken recordings.',
      'Core takeaway: Accessible UX is measured by reliable outcomes, not finished tasks.',
      'TRANSITION → Here are four concrete improvements planned for future iterations.',
    ],
  },
  {
    id: 52,
    num: '52',
    eyebrow: 'FUTURE ROADMAP',
    label: 'Future Improvements',
    targetSeconds: 22,
    notes: [
      'FUTURE IMPROVEMENTS: (1) Full BM/Arabic localization with BIM videos, captions, and text scaling; (2) Validated on-device continuous AI model replacing mock scores; (3) Explicit consent-decline path plus verified local-vs-server upload recovery; (4) Inclusive Round Two recruitment targeting 45+ beginners and handheld signers.',
      'TRANSITION → Press ↓ for Q&A.',
    ],
  },
  {
    id: 53,
    num: '53',
    eyebrow: 'DISCUSSION',
    label: 'Q & A',
    targetSeconds: 10,
    notes: [
      'Open the floor calmly for questions from the evaluator.',
      'TRANSITION → Press ↓ after Q&A to close on Thank You.',
    ],
  },
  {
    id: 54,
    num: '54',
    eyebrow: 'CLOSING',
    label: 'Thank You',
    targetSeconds: 10,
    notes: [
      'Thank the evaluator, our stakeholder Mr. Elgilanni, and the Deaf community at KLSD & PRISMA.',
    ],
  },
];
