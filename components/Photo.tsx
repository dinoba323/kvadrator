/* eslint-disable @next/next/no-img-element -- ilustracije su inline SVG data URI-ji */
import type { CSSProperties, ReactNode } from "react";
import { SVG_PHOTOS, type PhotoKey } from "@/lib/photos";

/**
 * Zamjena za fotografije iz dizajna (/_blob/...), koje nisu bile u paketu.
 * Svaki ključ crta stiliziranu ilustraciju prostora u bojama brenda.
 * Kad stignu prave fotografije, ovdje ih zamijeniti s next/image.
 */
export function Photo({
  k,
  alt,
  className,
  style,
}: {
  k: PhotoKey;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  const base: CSSProperties = { width: "100%", height: "100%", display: "block", ...style };
  const uri = SVG_PHOTOS[k];
  if (uri) {
    return <img src={uri} alt={alt} className={className} style={{ objectFit: "cover", ...base }} />;
  }
  return (
    <svg
      viewBox="0 0 800 560"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={base}
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
    >
      {SCENES[k as RoomKey](k)}
    </svg>
  );
}

type RoomKey = Exclude<PhotoKey, "zemljiste" | "poslovni" | "garaza">;

function SkyGradient({ id, from = "#9fcfee", to = "#eaf4fb" }: { id: string; from?: string; to?: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}

function WoodFloor({ y = 400, fill = "#d8c2a2", line = "#c8af8c" }: { y?: number; fill?: string; line?: string }) {
  const lines = [];
  for (let x = -200; x < 1000; x += 90) lines.push(<path key={x} d={`M${x + 200} ${y} L${x} 560`} />);
  return (
    <g>
      <rect y={y} width="800" height={560 - y} fill={fill} />
      <g stroke={line} strokeWidth="2" opacity=".6">{lines}</g>
      <rect y={y - 6} width="800" height="8" fill="#ffffff" />
    </g>
  );
}

function Window({ id, x, y, w, h, hills = true }: { id: string; x: number; y: number; w: number; h: number; hills?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      {hills && (
        <path
          d={`M${x} ${y + h * 0.72} Q${x + w * 0.3} ${y + h * 0.55} ${x + w * 0.55} ${y + h * 0.68} T${x + w} ${y + h * 0.6} V${y + h} H${x}Z`}
          fill="#9bb5a0"
          opacity=".7"
        />
      )}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#ffffff" strokeWidth="12" />
      <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.42} H${x + w}`} stroke="#ffffff" strokeWidth="7" />
    </g>
  );
}

function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-22" cy="-40" rx="16" ry="44" fill="#6f8f4a" transform="rotate(-24 -22 -40)" />
      <ellipse cx="22" cy="-44" rx="16" ry="46" fill="#7f9f56" transform="rotate(22 22 -44)" />
      <ellipse cx="0" cy="-62" rx="15" ry="50" fill="#5f8243" />
      <path d="M-26 -6 H26 L20 60 H-20Z" fill="#ffffff" />
      <path d="M-26 -6 H26 L25 4 H-25Z" fill="#e8dfd0" />
    </g>
  );
}

function Art({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#ffffff" stroke="#e3d9c8" strokeWidth="3" />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill="#eaf4fb" />
      <polygon points={`${cx},${cy - h * 0.28} ${cx + w * 0.2},${cy} ${cx},${cy + h * 0.28} ${cx - w * 0.2},${cy}`} fill="#3399cc" />
      <polygon points={`${cx + w * 0.12},${cy - h * 0.1} ${cx + w * 0.3},${cy + h * 0.15} ${cx + w * 0.12},${cy + h * 0.35} ${cx - w * 0.06},${cy + h * 0.15}`} fill="#003366" opacity=".85" />
    </g>
  );
}

const SCENES: Record<RoomKey, (k: string) => ReactNode> = {
  /** Svijetao dnevni boravak. */
  glavna: (k) => (
    <>
      <defs><SkyGradient id={`${k}-sky`} /></defs>
      <rect width="800" height="400" fill="#f4efe7" />
      <Window id={`${k}-sky`} x={80} y={60} w={230} h={260} />
      <polygon points="80,320 310,320 520,560 0,560 0,420" fill="#ffffff" opacity=".22" />
      <WoodFloor />
      <Art x={450} y={90} w={170} h={120} />
      <ellipse cx="500" cy="480" rx="250" ry="46" fill="#eaf4fb" />
      <rect x="350" y="250" width="320" height="80" rx="22" fill="#6f8fae" />
      <rect x="330" y="310" width="360" height="80" rx="18" fill="#5f7f9f" />
      <rect x="318" y="290" width="44" height="100" rx="16" fill="#4f6f8f" />
      <rect x="658" y="290" width="44" height="100" rx="16" fill="#4f6f8f" />
      <rect x="380" y="268" width="80" height="54" rx="14" fill="#d3e8f5" />
      <rect x="560" y="268" width="80" height="54" rx="14" fill="#f6f1e9" />
      <rect x="345" y="390" width="10" height="16" fill="#3a3a3a" />
      <rect x="665" y="390" width="10" height="16" fill="#3a3a3a" />
      <rect x="420" y="440" width="170" height="14" rx="7" fill="#8a6a4a" />
      <rect x="440" y="454" width="8" height="34" fill="#6b5038" />
      <rect x="562" y="454" width="8" height="34" fill="#6b5038" />
      <circle cx="470" cy="430" r="10" fill="#3399cc" />
      <Plant x={750} y={400} />
      <path d="M180 400 V180" stroke="#1d3a57" strokeWidth="5" />
      <path d="M150 180 H210 L195 140 H165Z" fill="#fff6d8" />
    </>
  ),

  /** Dnevni boravak s izlazom na balkon. */
  hero: (k) => (
    <>
      <defs>
        <SkyGradient id={`${k}-sky`} from="#7fbde6" to="#e6f2fa" />
        <linearGradient id={`${k}-wall`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9cfc0" />
          <stop offset="1" stopColor="#f3ede4" />
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill={`url(#${k}-wall)`} />
      <rect x="420" y="40" width="340" height="380" fill={`url(#${k}-sky)`} />
      <path d="M420 300 Q520 250 600 285 T760 270 V420 H420Z" fill="#8fb0a0" opacity=".7" />
      <g fill="#c9d6e0" opacity=".9">
        <rect x="470" y="230" width="40" height="70" />
        <rect x="520" y="210" width="34" height="90" />
        <rect x="640" y="240" width="46" height="60" />
      </g>
      <g stroke="#ffffff" strokeWidth="10" fill="none">
        <rect x="420" y="40" width="340" height="380" />
        <path d="M590 40 V420" />
      </g>
      <g stroke="#1d3a57" strokeWidth="4">
        <path d="M420 330 H760" />
        {[440, 470, 500, 530, 560, 620, 650, 680, 710, 740].map((x) => (
          <path key={x} d={`M${x} 330 V420`} />
        ))}
      </g>
      <path d="M380 30 Q400 220 370 420 H420 V30Z" fill="#f6f1e9" />
      <path d="M800 30 Q775 220 790 420 H760 V30Z" fill="#f6f1e9" />
      <polygon points="420,420 760,420 800,560 300,560" fill="#ffffff" opacity=".25" />
      <WoodFloor y={420} fill="#cdb393" line="#b99d7a" />
      <ellipse cx="300" cy="500" rx="260" ry="44" fill="#eaf4fb" opacity=".9" />
      <rect x="60" y="300" width="290" height="80" rx="20" fill="#e8dfd0" />
      <rect x="40" y="350" width="330" height="80" rx="16" fill="#d8ccb8" />
      <rect x="90" y="318" width="70" height="50" rx="12" fill="#3399cc" />
      <rect x="250" y="318" width="70" height="50" rx="12" fill="#003366" />
      <rect x="230" y="470" width="150" height="14" rx="7" fill="#8a6a4a" />
      <Plant x={720} y={440} s={1.15} />
    </>
  ),

  /** Spavaća soba. */
  spavaca: (k) => (
    <>
      <defs><SkyGradient id={`${k}-sky`} /></defs>
      <rect width="800" height="400" fill="#e8eef3" />
      <Window id={`${k}-sky`} x={40} y={70} w={150} h={220} />
      <WoodFloor fill="#d2bc9c" />
      <Art x={330} y={70} w={140} h={90} />
      <rect x="240" y="190" width="320" height="150" rx="18" fill="#5f7f9f" />
      <rect x="220" y="320" width="360" height="90" rx="14" fill="#ffffff" />
      <path d="M220 350 H580 V430 Q580 450 560 450 H240 Q220 450 220 430Z" fill="#d3e8f5" />
      <path d="M220 350 H580 V372 H220Z" fill="#b9d9ee" />
      <rect x="265" y="270" width="120" height="58" rx="18" fill="#ffffff" />
      <rect x="415" y="270" width="120" height="58" rx="18" fill="#ffffff" />
      <rect x="320" y="300" width="160" height="40" rx="14" fill="#f6f1e9" />
      <rect x="130" y="320" width="70" height="80" rx="6" fill="#c9b79c" />
      <rect x="600" y="320" width="70" height="80" rx="6" fill="#c9b79c" />
      <path d="M150 320 V280" stroke="#1d3a57" strokeWidth="4" />
      <path d="M135 280 H175 L165 248 H145Z" fill="#fff6d8" />
      <path d="M635 320 V280" stroke="#1d3a57" strokeWidth="4" />
      <path d="M620 280 H660 L650 248 H630Z" fill="#fff6d8" />
      <ellipse cx="400" cy="500" rx="240" ry="36" fill="#f6f1e9" opacity=".8" />
      <Plant x={730} y={400} s={0.9} />
    </>
  ),

  /** Kuhinja. */
  kuhinja: (k) => (
    <>
      <defs><SkyGradient id={`${k}-sky`} /></defs>
      <rect width="800" height="420" fill="#f4f1ec" />
      <g fill="#ffffff" stroke="#e3d9c8" strokeWidth="2">
        <rect x="40" y="60" width="120" height="130" />
        <rect x="160" y="60" width="120" height="130" />
        <rect x="520" y="60" width="120" height="130" />
        <rect x="640" y="60" width="120" height="130" />
      </g>
      <g stroke="#5f7f9f" strokeWidth="4" strokeLinecap="round">
        <path d="M145 160 V180 M175 160 V180 M535 160 V180 M745 160 V180" />
      </g>
      <Window id={`${k}-sky`} x={320} y={60} w={160} h={170} />
      <rect x="40" y="190" width="720" height="90" fill="#eaf4fb" />
      <g stroke="#d3e8f5" strokeWidth="2">
        {[230, 260].map((y) => <path key={y} d={`M40 ${y} H760`} />)}
        {Array.from({ length: 18 }, (_, i) => 80 + i * 40).map((x) => <path key={x} d={`M${x} 190 V280`} />)}
      </g>
      <rect x="30" y="280" width="740" height="16" fill="#d8c2a2" />
      <rect x="40" y="296" width="720" height="124" fill="#1d3a57" />
      <g stroke="#2f5276" strokeWidth="3">
        {[160, 280, 400, 520, 640].map((x) => <path key={x} d={`M${x} 300 V416`} />)}
      </g>
      <g stroke="#c9d6e0" strokeWidth="4" strokeLinecap="round">
        {[100, 220, 340, 460, 580, 700].map((x) => <path key={x} d={`M${x - 15} 320 H${x + 15}`} />)}
      </g>
      <WoodFloor y={420} fill="#e3d6c2" line="#d2c2a8" />
      <path d="M260 0 V80 M540 0 V80" stroke="#1d3a57" strokeWidth="3" />
      <path d="M235 80 H285 L275 110 H245Z" fill="#003366" />
      <path d="M515 80 H565 L555 110 H525Z" fill="#003366" />
      <circle cx="260" cy="114" r="6" fill="#fff6d8" />
      <circle cx="540" cy="114" r="6" fill="#fff6d8" />
      <Plant x={110} y={280} s={0.55} />
      <circle cx="610" cy="268" r="14" fill="#3399cc" />
      <rect x="650" y="244" width="24" height="36" rx="4" fill="#ffffff" />
    </>
  ),

  /** Dnevni boravak s trpezarijom. */
  trpez: (k) => (
    <>
      <defs><SkyGradient id={`${k}-sky`} /></defs>
      <rect width="800" height="400" fill="#f1ebe1" />
      <Window id={`${k}-sky`} x={520} y={50} w={230} h={280} />
      <polygon points="520,330 750,330 800,560 420,560" fill="#ffffff" opacity=".22" />
      <WoodFloor fill="#d2b896" />
      <Art x={90} y={90} w={200} h={130} />
      <rect x="60" y="300" width="260" height="96" rx="6" fill="#ffffff" stroke="#e3d9c8" strokeWidth="2" />
      <path d="M190 300 V396" stroke="#e3d9c8" strokeWidth="2" />
      <path d="M120 300 Q110 260 125 240 Q140 260 130 300Z" fill="#3399cc" />
      <path d="M420 0 V150" stroke="#1d3a57" strokeWidth="3" />
      <path d="M370 150 H470 L445 195 H395Z" fill="#003366" />
      <circle cx="420" cy="198" r="7" fill="#fff6d8" />
      {[300, 380, 460, 540].map((x) => (
        <g key={x}>
          <rect x={x - 26} y="300" width="52" height="80" rx="12" fill="#5f7f9f" />
          <rect x={x - 22} y="380" width="6" height="70" fill="#1d3a57" />
          <rect x={x + 16} y="380" width="6" height="70" fill="#1d3a57" />
        </g>
      ))}
      <rect x="250" y="370" width="340" height="18" rx="6" fill="#8a6a4a" />
      <rect x="270" y="388" width="10" height="90" fill="#6b5038" />
      <rect x="560" y="388" width="10" height="90" fill="#6b5038" />
      <circle cx="420" cy="360" r="12" fill="#eaf4fb" />
      <Plant x={740} y={420} s={0.9} />
    </>
  ),

  /** Kuća – pročelje s ulaznim vratima. */
  vrata: (k) => (
    <>
      <defs>
        <SkyGradient id={`${k}-sky`} from="#8ec5ea" to="#eaf4fb" />
        <linearGradient id={`${k}-grass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9bb56a" />
          <stop offset="1" stopColor="#6f8f4a" />
        </linearGradient>
      </defs>
      <rect width="800" height="560" fill={`url(#${k}-sky)`} />
      <circle cx="680" cy="90" r="40" fill="#fff6d8" opacity=".9" />
      <path d="M0 360 L160 300 L300 340 L470 280 L640 330 L800 290 V420 H0Z" fill="#7d9bb3" opacity=".6" />
      <rect y="400" width="800" height="160" fill={`url(#${k}-grass)`} />
      <rect x="150" y="170" width="300" height="240" fill="#f7f4ef" />
      <rect x="450" y="230" width="230" height="180" fill="#ebe5da" />
      <rect x="130" y="150" width="340" height="24" fill="#003366" />
      <rect x="440" y="214" width="260" height="20" fill="#003366" />
      <g fill="#bfe0f3" stroke="#1d3a57" strokeWidth="4">
        <rect x="180" y="200" width="110" height="80" />
        <rect x="320" y="200" width="100" height="80" />
        <rect x="480" y="260" width="170" height="70" />
      </g>
      <g stroke="#1d3a57" strokeWidth="3">
        <path d="M235 200 V280 M370 200 V280 M565 260 V330" />
      </g>
      <rect x="320" y="300" width="70" height="110" fill="#8a6a4a" />
      <circle cx="378" cy="358" r="4" fill="#f6c945" />
      <rect x="180" y="310" width="110" height="70" fill="#bfe0f3" stroke="#1d3a57" strokeWidth="4" />
      <path d="M355 410 L300 560 H420 L370 410Z" fill="#e8dfd0" />
      <g fill="#5f8243">
        <circle cx="90" cy="300" r="56" />
        <circle cx="60" cy="340" r="40" />
        <circle cx="120" cy="345" r="44" />
      </g>
      <rect x="84" y="360" width="12" height="50" fill="#5b4632" />
      <g fill="#6f8f4a">
        <ellipse cx="200" cy="410" rx="40" ry="16" />
        <ellipse cx="520" cy="412" rx="60" ry="16" />
        <ellipse cx="660" cy="412" rx="40" ry="14" />
      </g>
    </>
  ),

  /** Kupaonica. */
  kupaonica: () => (
    <>
      <rect width="800" height="560" fill="#eef3f6" />
      <g stroke="#dbe6ee" strokeWidth="2">
        {Array.from({ length: 12 }, (_, i) => 40 + i * 40).map((y) => <path key={y} d={`M0 ${y} H800`} />)}
        {Array.from({ length: 20 }, (_, i) => 40 + i * 40).map((x) => <path key={x} d={`M${x} 0 V440`} />)}
      </g>
      <rect y="440" width="800" height="120" fill="#c9d6e0" />
      <ellipse cx="560" cy="160" rx="80" ry="100" fill="#ffffff" stroke="#c9b79c" strokeWidth="8" />
      <ellipse cx="560" cy="160" rx="64" ry="84" fill="#eaf4fb" />
      <rect x="470" y="300" width="180" height="20" rx="8" fill="#ffffff" />
      <rect x="480" y="320" width="160" height="110" rx="6" fill="#c9b79c" />
      <path d="M560 320 V430" stroke="#b39f80" strokeWidth="3" />
      <path d="M560 300 V276 H580" stroke="#9aa7b1" strokeWidth="6" fill="none" />
      <rect x="60" y="300" width="340" height="130" rx="40" fill="#ffffff" />
      <rect x="60" y="300" width="340" height="24" rx="12" fill="#f4f7f9" />
      <path d="M110 300 V230 Q110 210 130 210 H150" stroke="#9aa7b1" strokeWidth="8" fill="none" />
      <rect x="690" y="200" width="60" height="140" rx="6" fill="#003366" />
      <rect x="690" y="200" width="60" height="18" fill="#1d3a57" />
      <Plant x={740} y={440} s={0.7} />
    </>
  ),
};
