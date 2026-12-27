import containerQueries from '@tailwindcss/container-queries';
import type { Config } from 'tailwindcss';

const rgb = (token: string) => `rgb(var(--${token}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Authentic Dessau Bauhaus Palette */
        'bauhaus-cream': rgb('bauhaus-cream'),
        'bauhaus-black': rgb('bauhaus-black'),
        'bauhaus-red': rgb('bauhaus-red'),
        'bauhaus-yellow': rgb('bauhaus-yellow'),
        'bauhaus-blue': rgb('bauhaus-blue'),
        'bauhaus-slate': rgb('bauhaus-slate'),
        'bauhaus-green': rgb('bauhaus-green'),
        'bauhaus-sand': rgb('bauhaus-sand'),

        /* Semantic deck tokens */
        ink: rgb('ink'),
        surface: rgb('surface'),
        raised: rgb('raised'),
        rule: rgb('rule'),
        paper: rgb('paper'),
        muted: rgb('muted'),
        faint: rgb('faint'),
        accent: rgb('accent'),
        'accent-deep': rgb('accent-deep'),
        scarlet: rgb('bauhaus-red'),
        midnight: rgb('bauhaus-black'),
        wine: rgb('bauhaus-yellow'),
        croquet: rgb('bauhaus-blue'),
        frost: rgb('bauhaus-slate'),
        'swiss-yellow': rgb('bauhaus-yellow'),
        'swiss-cobalt': rgb('bauhaus-blue'),
        'swiss-cream': rgb('bauhaus-cream'),
        overtime: rgb('overtime'),
        track: rgb('track'),
        dot: rgb('dot'),
        tint: rgb('tint'),
        well: rgb('well'),
        stone: rgb('stone'),
        grid: rgb('grid'),
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [containerQueries],
} satisfies Config;
