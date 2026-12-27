export interface SlideMeta {
  id: number;
  num: string;
  eyebrow: string;
  label: string;
  targetSeconds: number;
  notes: string[];
}

export interface PersonaCardData {
  id: string;
  name: string;
  age: number;
  role: string;
  avatar: string;
  pain: string;
  response: string;
  dotColor: string;
}

export interface SusItemScore {
  code: string;
  label: string;
  score: number;
  tone: 'positive' | 'neutral' | 'critical';
}

export interface BeforeAfterCase {
  id: string;
  slideNum: string;
  index: string;
  title: string;
  severity: string;
  sourceNote: string;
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
  course: 'WIA2010 Human Computer Interaction · OCC3 Group 3',
  institution: 'Universiti Malaya · FCSIT',
  presenter: 'Ethan Lim Yik Hern',
  stakeholder: 'Mr. Elgilanni',
  targetTotalSeconds: 600,
};

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    num: '01',
    eyebrow: 'COVER',
    label: 'HijaiyahHand',
    targetSeconds: 18,
    notes: [
      'OPEN CALM & CONFIDENT (0:00–0:18): Good afternoon everyone. Today I am presenting HijaiyahHand—our mobile HCI design and usability study for Deaf and hard-of-hearing learners who spell Arabic words continuously using Hijaiyah signs.',
      'TRANSITION → Let’s cover our project context in under two minutes, starting with what our stakeholder asked for.',
    ],
  },
  {
    id: 2,
    num: '02',
    eyebrow: 'STAKEHOLDER NEEDS',
    label: 'What Stakeholder Asked For',
    targetSeconds: 22,
    notes: [
      'BACKGROUND 1/4 (0:18–0:40): Our stakeholder, Mr. Elgilanni, previously built an FYP smart glove tested with PRISMA. To remove hardware cost, he asked us to move to a phone camera using MediaPipe hand landmarks.',
      'He gave three strict UX rules: keep every screen visual with one clear task, keep the word prompt locked as the AI training label, and never fake AI accuracy before training.',
      'TRANSITION → Here is why existing solutions could not meet those needs.',
    ],
  },
  {
    id: 3,
    num: '03',
    eyebrow: 'EXISTING GAPS',
    label: 'Why Current Tools Fall Short',
    targetSeconds: 20,
    notes: [
      'BACKGROUND 2/4 (0:40–1:00): Existing options leave three clear gaps: smart gloves cost money, leading Qur’an apps like Tarteel only grade spoken audio, and static single-letter models miss continuous transitions between letters.',
      'TRANSITION → Rather than stopping at mockups, this research already lives as a real app.',
    ],
  },
  {
    id: 4,
    num: '04',
    eyebrow: 'LIVE PRODUCT',
    label: 'Meet Tahja (iOS & Android)',
    targetSeconds: 18,
    notes: [
      'BACKGROUND 3/4 (1:00–1:18): Meet Tahja—our live research build downloadable on both the App Store and Google Play. HijaiyahHand is our HCI prototype refining Tahja’s interaction flow and accessibility.',
      'TRANSITION → Together, the product serves two clear goals.',
    ],
  },
  {
    id: 5,
    num: '05',
    eyebrow: 'TWO GOALS',
    label: 'Learning + Research Data',
    targetSeconds: 22,
    notes: [
      'BACKGROUND 4/4 (1:18–1:40 — UNDER 2 MIN!): Because public datasets of continuously signed Hijaiyah words are very limited—and one wrong letter changes a Qur’anic verse—the app balances two goals: accessible visual-first learning across 28 letters, and consent-based collection of labelled continuous word recordings.',
      'TRANSITION → Next, we surveyed 59 people in the Deaf community so real user data drove every UI decision.',
    ],
  },
  {
    id: 6,
    num: '06',
    eyebrow: 'RESEARCH → DESIGN (1 / 2)',
    label: 'Who We Design For',
    targetSeconds: 28,
    notes: [
      'PACING (1:40–2:08): Every research number maps directly to a UI rule: 98.3% Deaf/HoH → 100% visual-first UI with zero audio; 72.9% aged 45+ → larger Arabic text and calm unhurried pacing.',
      'TRANSITION → Two signing behaviors directly shaped recording and ergonomics.',
    ],
  },
  {
    id: 7,
    num: '07',
    eyebrow: 'RESEARCH → DESIGN (2 / 2)',
    label: 'How They Sign',
    targetSeconds: 28,
    notes: [
      'PACING (2:08–2:36): 57.9% sign continuously without pausing → whole-word recording separated from letter drills; 51.7% hold the phone in one hand → must support handheld use, not only desk stands.',
      'TRANSITION → We turned these requirements into three personas—and caught an honest blind spot ourselves.',
    ],
  },
  {
    id: 8,
    num: '08',
    eyebrow: 'PERSONAS',
    label: 'Users & Self-Critique',
    targetSeconds: 32,
    notes: [
      'PACING (2:36–3:08): Aiman needs whole-word takes plus Undo; Aishah needs 0.5x slow-motion transition replays; Faizal relies on large RTL Arabic with optional Rumi labels.',
      'SELF-CRITIQUE: 72.9% of survey users were 45+, yet our personas are 28–42. Round Two explicitly recruits older beginners.',
      'TRANSITION → Here is how those needs shaped our information architecture.',
    ],
  },
  {
    id: 9,
    num: '09',
    eyebrow: 'ARCHITECTURE',
    label: 'Two Isolated Routes',
    targetSeconds: 28,
    notes: [
      'PACING (3:08–3:36): Because the prompt word is the AI label, Route A locks the target word and only advances on confirmed Save. Route B lets learners decline research freely and still use the dictionary and Sandbox Undo with zero dataset risk.',
      'TRANSITION → Next, our visual system and accessibility craft.',
    ],
  },
  {
    id: 10,
    num: '10',
    eyebrow: 'VISUAL & ACCESSIBILITY',
    label: 'High-Contrast Visual UI',
    targetSeconds: 28,
    notes: [
      'PACING (3:36–4:04): Primary actions use deep green #316D54 with white text—a verified 6.1-to-1 contrast ratio. Every state uses triple coding—color, icon, and text—paired with prominent right-to-left Arabic typography and optional Rumi labels.',
      'TRANSITION → Now let’s see how this performed in real-world testing with Malaysian Deaf signers.',
    ],
  },
  {
    id: 11,
    num: '11',
    eyebrow: 'FIELD EVALUATION · 1 / 2',
    label: 'In-Person KLSD Testing',
    targetSeconds: 20,
    notes: [
      'PACING (4:04–4:24): We triangulated four real methods: 19 screens audited heuristically, 8 Deaf signers video-logged on Tahja, 5 SUS surveys, and a Dec 26 co-design session with KLSD.',
      'TRANSITION → Alongside in-person visits, we ran remote testing in Bahasa Melayu and Malaysian Sign Language.',
    ],
  },
  {
    id: 12,
    num: '12',
    eyebrow: 'FIELD EVALUATION · 2 / 2',
    label: 'Remote BM & BIM Session',
    targetSeconds: 18,
    notes: [
      'PACING (4:24–4:42): Observing real remote onboarding in BM and BIM immediately revealed Google Play invite-account friction before learners even recorded their first word.',
      'TRANSITION → And auditing the actual recorded videos uncovered our single most important finding.',
    ],
  },
  {
    id: 13,
    num: '13',
    eyebrow: 'KEY FINDING 01',
    label: '75% Completed → 25% Error-Free',
    targetSeconds: 40,
    notes: [
      'PACING (4:42–5:22): 75% of signers completed Task 1—six out of eight—yet only 25%, just two out of eight, finished error-free.',
      'Three concrete failures explain why: reversed signs (Signer F reversed 4/4 words + 0.3s empty clip), repeated recordings (Signer C repeated 2–6x to timeout), and silent data loss (Signer B logged 0 errors yet lost a clip ending).',
      'TRANSITION → Next, let’s look directly at the individual SUS item scores our participants gave us.',
    ],
  },
  {
    id: 14,
    num: '14',
    eyebrow: 'KEY FINDING 02 · EVIDENCE',
    label: 'SUS Item Scores (Q1–Q10)',
    targetSeconds: 26,
    notes: [
      'PACING (5:22–5:48): Look at Q1–Q10 before the headline verdict: Ease of Use (Q3) and Confidence (Q9) both tied highest at 14/20, while Q10—“needed to learn a lot before starting”—dropped to just 6/20.',
      'TRANSITION → Press ↓ NOW: Put those scores together, and here is the clear diagnosis.',
    ],
  },
  {
    id: 15,
    num: '15',
    eyebrow: 'KEY FINDING 02 · DIAGNOSIS',
    label: 'SUS 54.0 & Top Insights',
    targetSeconds: 32,
    notes: [
      'PACING (5:48–6:20): Mean SUS was 54.0 across five respondents: setup and onboarding need improvement, while core confidence is strong once started.',
      'Two Deaf community insights anchor our redesign: hand-only privacy with side-of-body posture, and bold animated guides replacing thin static hands.',
      'TRANSITION → Now let’s compare all five real Before-and-After UI redesigns from our Hijaiyah v2 Figma.',
    ],
  },
  {
    id: 16,
    num: '16',
    eyebrow: 'BEFORE & AFTER · 01 / 05',
    label: 'Live Camera Calibration',
    targetSeconds: 26,
    notes: [
      'REDESIGN 01 (6:20–6:46): Live Camera Calibration. We added a Hand-Only Crop (Face Excluded), a Rear / Angled Side Setup switcher, and a movable Left / Center / Right framing box—directly resolving Deaf users’ discomfort facing the camera directly while protecting facial privacy.',
      'TRANSITION → Second, upgrading static icons into bold motion demonstrations.',
    ],
  },
  {
    id: 17,
    num: '17',
    eyebrow: 'BEFORE & AFTER · 02 / 05',
    label: 'Word 13 Motion Guide',
    targetSeconds: 26,
    notes: [
      'REDESIGN 02 (6:46–7:12): Word 13 Core Batch Guide. We replaced tiny emoji hand icons with thick outlines, color-coded moving fingers, numbered ① → ② → ③ arrows, Tap to Enlarge Hand, and 0.5x Above/Below motion variants for Alif hamzah—so mature Deaf learners see exact finger movement immediately.',
      'TRANSITION → Third, fixing right-to-left reversals and stop hesitation during recording.',
    ],
  },
  {
    id: 18,
    num: '18',
    eyebrow: 'BEFORE & AFTER · 03 / 05',
    label: 'Active Continuous Recording',
    targetSeconds: 26,
    notes: [
      'REDESIGN 03 (7:12–7:38): Active Continuous Recording. We highlighted the rightmost letter with a bold gold START ① ك ← cue, moved “Sign word once smoothly → Tap DONE” prominently to the top, and enlarged the red ■ DONE (Stop Take) button—preventing reversed Arabic words and repeated takes.',
      'TRANSITION → Fourth, eliminating retake and upload confusion on the review screen.',
    ],
  },
  {
    id: 19,
    num: '19',
    eyebrow: 'BEFORE & AFTER · 04 / 05',
    label: 'Review Recording Clarity',
    targetSeconds: 26,
    notes: [
      'REDESIGN 04 (7:38–8:04): Review Word 13. We cleanly split TARGET WORD from ACTIVE CLIP (Take 2 · Unsaved), added Hand-Only Preview, ▶ Replay Take 1 / ▶ Replay Take 2 tabs, an honest Mock Check label, and a Saved on Device • Upload Pending status badge.',
      'TRANSITION → Fifth, removing time anxiety in the Free Sign-to-Text Sandbox.',
    ],
  },
  {
    id: 20,
    num: '20',
    eyebrow: 'BEFORE & AFTER · 05 / 05',
    label: 'Untimed Sign-to-Text Sandbox',
    targetSeconds: 26,
    notes: [
      'REDESIGN 05 (8:04–8:30): Free Sign-to-Text Sandbox. We removed the ticking 2.4-second auto-replace countdown and replaced it with Untimed Edit Mode, BIM Help, tap-to-edit RTL letter tiles, and manual Re-Sign / Undo controls—eliminating time anxiety for mature 45+ learners.',
      'TRANSITION → Before closing, let’s watch our project montage video in action.',
    ],
  },
  {
    id: 21,
    num: '21',
    eyebrow: 'PROJECT MONTAGE',
    label: 'Montage Video',
    targetSeconds: 50,
    notes: [
      'MONTAGE VIDEO (8:30–9:20): Play the montage video directly in the 16:9 cinema frame.',
      'TRANSITION → Finally, here is how we will validate every v2 redesign in Round Two.',
    ],
  },
  {
    id: 22,
    num: '22',
    eyebrow: 'VALIDATION & CLOSING',
    label: 'Round Two & Takeaway',
    targetSeconds: 40,
    notes: [
      'PACING (9:20–10:00): In Round Two, we will test Hijaiyah v2 with 5 to 8 DHH learners—explicitly recruiting 45+ beginners and handheld users—reporting Error-Free Rate, RTL Order Accuracy, Playable Uploads, and Independent Save separately.',
      'CLOSING LINE: HijaiyahHand and Tahja—downloadable on App Store and Google Play—taught us that accessible UX is measured by reliable outcomes, not finished tasks. Thank you, and I welcome your questions.',
    ],
  },
];

export const PERSONAS: PersonaCardData[] = [
  {
    id: 'aiman',
    name: 'Aiman Hakim',
    age: 28,
    role: 'Fluent Deaf Learner',
    avatar: './media/persona-aiman.jpg',
    pain: 'Pauses disrupt fluent signing.',
    response: 'Whole-word takes + Undo.',
    dotColor: 'bg-bauhaus-red',
  },
  {
    id: 'aishah',
    name: 'Aishah Rahman',
    age: 34,
    role: 'Special Ed Teacher',
    avatar: './media/persona-aishah.png',
    pain: 'Static images hide motion.',
    response: '0.5× slow-motion replays.',
    dotColor: 'bg-bauhaus-blue',
  },
  {
    id: 'faizal',
    name: 'Encik Faizal',
    age: 42,
    role: 'Hard-of-Hearing Learner',
    avatar: './media/persona-faizal.png',
    pain: 'Audio cues are exhausting.',
    response: 'Large RTL Arabic + Rumi.',
    dotColor: 'bg-bauhaus-yellow',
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
    slideNum: '16',
    index: '01',
    title: 'Live Camera Calibration',
    severity: 'PRIVACY & POSTURE · #4 #5 #6',
    sourceNote: 'Hijaiyah v2 Figma redesign addressing KLSD feedback #4–#6 (facial privacy & side-body signing) [8].',
    beforeSrc: './media/redesign/image8.png',
    afterSrc: './media/redesign/image10.png',
    beforeAlt: 'Before: Center-only camera calibration',
    afterAlt: 'After: Hand-Only Crop, Angled Side Setup, and movable Left/Center/Right box',
    changes: [
      'Hand-Only Crop (Face Excluded) protects privacy',
      'Rear Camera / Angled Side Setup switcher',
      'Movable Left / Center / Right framing box',
    ],
    impact: 'Eliminates direct-camera discomfort and supports natural signing beside the body.',
  },
  {
    id: 'word-motion-guide',
    slideNum: '17',
    index: '02',
    title: 'Word 13 Motion Guide',
    severity: 'VISUAL LEGIBILITY · #2 #3 #7 #8',
    sourceNote: 'Hijaiyah v2 Figma redesign addressing KLSD feedback #2, #3, #7, #8 (small thin static diagrams) [8].',
    beforeSrc: './media/redesign/image5.png',
    afterSrc: './media/redesign/image1.png',
    beforeAlt: 'Before: Small static emoji hand icons',
    afterAlt: 'After: Thick outlines, color-coded fingers, numbered arrows, Tap to Enlarge, and 0.5x variants',
    changes: [
      'Thick outlines + color-coded moving fingers',
      'Numbered ① → ② → ③ motion arrows + Tap to Enlarge',
      '0.5× slow-mo أ / إ (Above / Below) motion demos',
    ],
    impact: 'Mature Deaf learners (45+) immediately see exact finger shapes and movement direction.',
  },
  {
    id: 'active-recording',
    slideNum: '18',
    index: '03',
    title: 'Active Continuous Recording',
    severity: 'RTL & STOP CLARITY · SIGNERS A, C, F',
    sourceNote: 'Hijaiyah v2 Figma redesign fixing Task 1 RTL reversals (Signer F) & repeated takes (Signer C) [9].',
    beforeSrc: './media/redesign/image6.png',
    afterSrc: './media/redesign/image4.png',
    beforeAlt: 'Before: Equal letter pills with subtle bottom instruction',
    afterAlt: 'After: Gold START ① ك ← cue, top smooth-sign banner, and enlarged red DONE button',
    changes: [
      'Gold START ① ك ← highlights the rightmost letter',
      'Bold “Sign word once smoothly → Tap DONE” banner',
      'Enlarged high-contrast ■ DONE (Stop Take) button',
    ],
    impact: 'Prevents signing Arabic words backwards and removes hesitation on when to stop.',
  },
  {
    id: 'review-recording',
    slideNum: '19',
    index: '04',
    title: 'Review Word 13 of 25',
    severity: 'TAKE & UPLOAD CLARITY · E3 / #9',
    sourceNote: 'Hijaiyah v2 Figma redesign addressing retake confusion (#9) & offline/upload visibility (E3) [4, 8].',
    beforeSrc: './media/redesign/image2.png',
    afterSrc: './media/redesign/image9.png',
    beforeAlt: 'Before: Long review list without take separation or upload state',
    afterAlt: 'After: Separated Target Word vs Active Clip Take 2, Take 1/2 playback tabs, and Saved/Upload badge',
    changes: [
      'Splits TARGET WORD from ACTIVE CLIP (Take 2 · Unsaved)',
      '▶ Replay Take 1 / ▶ Replay Take 2 comparison tabs',
      'Saved on Device • Upload Pending badge + Mock label',
    ],
    impact: 'Ends retake confusion and makes offline save vs. server upload status unmistakable.',
  },
  {
    id: 'sandbox-untimed',
    slideNum: '20',
    index: '05',
    title: 'Free Sign-to-Text Sandbox',
    severity: 'CALM SELF-CORRECTION · E5',
    sourceNote: 'Hijaiyah v2 Figma redesign removing timed 2.4s auto-replace pressure (E5) for 45+ learners [2, 4].',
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
