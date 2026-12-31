import { memo } from 'react';

export type SparkMood = 'idle' | 'fall' | 'excited' | 'confused' | 'shock' | 'hide' | 'cool' | 'celebrate' | 'sleepy' | 'dance' | 'proud' | 'party' | 'inspect' | 'sign';

const mouths: Partial<Record<SparkMood, string>> = {
  confused: 'M52 72q4-4 8 0t8 0', shock: 'M55 72a5 6 0 1 0 10 0a5 6 0 1 0-10 0', hide: 'M54 73q6-4 12 0', cool: 'M53 71q8 5 14-2',
  sleepy: 'M57 73a3 3 0 1 0 6 0a3 3 0 1 0-6 0', fall: 'M55 72a5 6 0 1 0 10 0a5 6 0 1 0-10 0', inspect: 'M55 73h10',
};
const openMouth = 'M50 69q10 3 20 0q-2 12-10 12t-10-12Z';

/** Original vector character. Motion is CSS-only so nothing else ever owns these nodes. */
function Spark({ mood = 'idle', size = 110 }: { mood?: SparkMood; size?: number }) {
  const happy = ['excited', 'celebrate', 'dance', 'party', 'proud'].includes(mood);
  const round = mood === 'shock' || mood === 'sleepy' || mood === 'fall';
  return <span className={'spark spark-' + mood} style={{ width: size, height: size * 1.05 }} aria-hidden="true">
    <svg key={mood} viewBox="0 0 120 126" fill="none">
      <defs>
        <radialGradient id="spark-fill" cx=".38" cy=".28" r=".8"><stop stopColor="#fff6d6" /><stop offset=".45" stopColor="#ffd78e" /><stop offset="1" stopColor="#e79a62" /></radialGradient>
        <radialGradient id="spark-glow"><stop stopColor="#ffd98f" stopOpacity=".5" /><stop offset="1" stopColor="#ff9fc0" stopOpacity="0" /></radialGradient>
      </defs>
      <circle className="spark-aura" cx="60" cy="58" r="58" fill="url(#spark-glow)" />
      <ellipse className="spark-shadow" cx="60" cy="118" rx="24" ry="4" fill="#0006" />
      <g className="spark-whole">
        <g stroke="#d98d58" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
          <path className="spark-leg leg-left" d="M49 88v18h-7" /><path className="spark-leg leg-right" d="M71 88v18h7" />
          <path className="spark-arm arm-left" d="M29 62Q16 66 12 77" /><path className="spark-arm arm-right" d="M91 62Q104 66 108 77" />
        </g>
        <path d="M60 18 74 38.6 98 45.6 82.8 65.4 83.5 90.4 60 82 36.5 90.4 37.2 65.4 22 45.6 46 38.6Z" fill="url(#spark-fill)" stroke="url(#spark-fill)" strokeWidth="13" strokeLinejoin="round" />
        <path d="M46 35Q52 29 56 22" stroke="#fffbe9" strokeWidth="4" strokeLinecap="round" opacity=".75" />
        <ellipse cx="42" cy="68" rx="5" ry="3" fill="#f58a93" opacity=".6" /><ellipse cx="78" cy="68" rx="5" ry="3" fill="#f58a93" opacity=".6" />
        {mood === 'sleepy' || mood === 'hide'
          ? <path d="M43 57q6 5 12 0M65 57q6 5 12 0" stroke="#4b1d2c" strokeWidth="3" strokeLinecap="round" />
          : happy && mood !== 'proud' && mood !== 'party'
            ? <path d="M43 59q6-9 12 0M65 59q6-9 12 0" stroke="#4b1d2c" strokeWidth="3.4" strokeLinecap="round" />
            : <g className="spark-eyes">
              <ellipse cx="49" cy="56" rx="8" ry={mood === 'shock' || mood === 'fall' ? 11 : 9} fill="#fffdf6" /><ellipse cx="71" cy="56" rx="8" ry={mood === 'shock' || mood === 'fall' ? 11 : 9} fill="#fffdf6" />
              <g className="spark-pupil pupil-left"><circle cx="50" cy="57" r="4.6" fill="#3b1626" /><circle cx="51.6" cy="55.2" r="1.5" fill="#fff" /></g>
              <g className="spark-pupil pupil-right"><circle cx="70" cy="57" r="4.6" fill="#3b1626" /><circle cx="71.6" cy="55.2" r="1.5" fill="#fff" /></g>
            </g>}
        <path d={happy ? openMouth : mouths[mood] ?? 'M52 70q8 8 16 0'} stroke={happy || round ? 'none' : '#4b1d2c'} fill={happy || round ? '#5b1e33' : 'none'} strokeWidth="3" strokeLinecap="round" />
        {(mood === 'cool' || mood === 'proud') && <g className="spark-shades"><path d="M37 49h21v7q-1 9-10 9t-11-9ZM62 49h21v7q-2 9-11 9t-10-9ZM56 52h8" fill="#1a0d19" stroke="#1a0d19" strokeWidth="2.5" strokeLinejoin="round" /><path d="m42 53 5 6M67 53l5 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".55" /></g>}
        {mood === 'party' && <g className="spark-hat"><path d="M60-8 44 24q16 7 32 0Z" fill="#c9527f" stroke="#ffc6da" strokeWidth="1.5" strokeLinejoin="round" /><path d="m52 10 17 5M48 18l24 5" stroke="#ffe0a3" strokeWidth="3" /><circle cx="60" cy="-9" r="5" fill="#ffe0a3" /></g>}
        {mood === 'inspect' && <g className="spark-lens"><circle cx="96" cy="58" r="14" fill="#cfeaff30" stroke="#f6e3c2" strokeWidth="4" /><path d="m106 69 9 13" stroke="#b4694f" strokeWidth="6" strokeLinecap="round" /></g>}
        {mood === 'hide' && <g className="spark-cover"><path d="M60 40q5 21 28 27-23 6-28 27-5-21-28-27 23-6 28-27Z" fill="#ffd0df" stroke="#fff2dc" strokeWidth="2" strokeLinejoin="round" /></g>}
        {mood === 'sign' && <g className="spark-sign"><path d="M60 92v26" stroke="#a9664c" strokeWidth="5" strokeLinecap="round" /><rect x="22" y="76" width="76" height="25" rx="5" fill="#fff0d6" stroke="#c98461" strokeWidth="2.5" /><text x="60" y="93" textAnchor="middle" fill="#5a1c34" fontFamily="Manrope,sans-serif" fontWeight="700" fontSize="12">CONTINUE</text></g>}
        {mood === 'confused' && <text className="spark-think" x="96" y="26" fill="#ffd9ea" fontSize="26" fontFamily="serif">?</text>}
        {mood === 'shock' && <text className="spark-think" x="100" y="28" fill="#ffd9ea" fontSize="28" fontWeight="700" fontFamily="serif">!</text>}
      </g>
      {mood === 'sleepy' && <g className="spark-zzz" fill="#ffd9ea" fontFamily="serif"><text x="88" y="34" fontSize="13">z</text><text x="97" y="22" fontSize="18">z</text></g>}
    </svg>
  </span>;
}
export default memo(Spark);
