import { Diamond, Mark } from "@/components/brand/icons";
import { T, TX } from "@/components/T";

/** Ilustrirana mapa s približnom lokacijom (iz dizajna). */
function MapArt({ labels }: { labels: [string, string, string] }) {
  return (
    <svg viewBox="0 0 1000 360" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0">
      <rect width="1000" height="360" fill="#f6f1e9" />
      <path d="M-10,305 C200,265 400,335 620,285 S900,255 1010,310 V370 H-10Z" fill="#cfe5f4" />
      <rect x="30" y="30" width="200" height="130" rx="22" fill="#dcecd8" />
      <g fill="#c5e0c0">
        <circle cx="60" cy="70" r="9" /><circle cx="95" cy="50" r="7" /><circle cx="130" cy="85" r="10" /><circle cx="75" cy="110" r="8" />
        <circle cx="520" cy="280" r="8" /><circle cx="550" cy="300" r="10" /><circle cx="590" cy="275" r="7" /><circle cx="40" cy="250" r="8" />
      </g>
      <rect x="700" y="205" width="230" height="90" rx="20" fill="#dcecd8" />
      <g fill="#ffffff" stroke="#e3d9c8" strokeWidth="1.5">
        <rect x="290" y="30" width="130" height="75" rx="8" /><rect x="440" y="30" width="110" height="75" rx="8" /><rect x="570" y="30" width="95" height="75" rx="8" />
        <rect x="290" y="205" width="130" height="70" rx="8" /><rect x="440" y="205" width="110" height="70" rx="8" /><rect x="570" y="205" width="95" height="70" rx="8" />
        <rect x="700" y="30" width="230" height="75" rx="8" /><rect x="30" y="205" width="200" height="70" rx="8" />
      </g>
      <g fill="#efe8da">
        <rect x="300" y="40" width="40" height="28" rx="4" /><rect x="350" y="40" width="50" height="28" rx="4" /><rect x="300" y="80" width="60" height="22" rx="4" />
        <rect x="420" y="38" width="38" height="30" rx="4" /><rect x="470" y="40" width="60" height="26" rx="4" /><rect x="430" y="84" width="44" height="20" rx="4" />
        <rect x="300" y="215" width="50" height="30" rx="4" /><rect x="360" y="220" width="38" height="26" rx="4" /><rect x="430" y="215" width="50" height="34" rx="4" />
        <rect x="500" y="220" width="48" height="26" rx="4" /><rect x="590" y="45" width="50" height="30" rx="4" /><rect x="600" y="215" width="40" height="30" rx="4" />
      </g>
      <g stroke="#ffffff" strokeWidth="16" fill="none" strokeLinecap="round">
        <path d="M0,155 H1000" /><path d="M265,0 V360" /><path d="M680,0 V360" />
      </g>
      <g stroke="#e3d9c8" strokeWidth="1.5" fill="none" strokeDasharray="4 8">
        <path d="M0,155 H1000" /><path d="M265,0 V360" /><path d="M680,0 V360" />
      </g>
      <path d="M0,155 H1000" stroke="#3399cc" strokeWidth="4" fill="none" strokeDasharray="16 8" opacity=".55" />
      <text x="330" y="151" fontSize="14" fontFamily="Arial" fill="#4a5f75" fontWeight="700">{labels[0]}</text>
      <text x="40" y="195" fontSize="13" fontFamily="Arial" fill="#4a5f75">{labels[1]}</text>
      <text x="745" y="255" fontSize="13" fontFamily="Arial" fill="#4a5f75">{labels[2]}</text>
      <circle cx="473" cy="155" r="110" fill="#3399cc" fillOpacity=".16" stroke="#3399cc" strokeWidth="2.5" strokeDasharray="7 7" />
      <g transform="translate(150,155)">
        <circle r="13" fill="#ffffff" stroke="#003366" strokeWidth="2.5" />
        <rect x="-6" y="-7" width="12" height="11" rx="2" fill="#003366" /><rect x="-4" y="-5" width="8" height="4" fill="#ffffff" />
        <circle cx="-3" cy="6" r="1.5" fill="#003366" /><circle cx="3" cy="6" r="1.5" fill="#003366" />
      </g>
      <g transform="translate(375,190)">
        <circle r="13" fill="#ffffff" stroke="#003366" strokeWidth="2.5" />
        <polygon points="-7,-2 7,-2 5,7 -5,7" fill="#003366" />
        <path d="M-4,-2 V-5 a4,4 0 0 1 8,0 V-2" fill="none" stroke="#003366" strokeWidth="1.8" />
      </g>
      <g transform="translate(790,75)">
        <circle r="13" fill="#ffffff" stroke="#003366" strokeWidth="2.5" />
        <polygon points="0,-8 9,-3 0,2 -9,-3" fill="#003366" /><polygon points="-5,0 0,3 5,0 5,5 0,8 -5,5" fill="#3399cc" />
      </g>
      <g transform="translate(135,105)">
        <circle r="13" fill="#ffffff" stroke="#003366" strokeWidth="2.5" />
        <polygon points="0,-8 7,3 -7,3" fill="#3399cc" /><rect x="-1.5" y="3" width="3" height="5" fill="#003366" />
      </g>
    </svg>
  );
}

const CONTROL = "flex h-9 w-9 items-center justify-center   bg-white text-xl font-bold shadow-[0_4px_12px_rgba(0,51,102,0.15)]";

export function MapCard({
  area,
  pin,
  nearby,
  labels,
  directions,
}: {
  area: string;
  pin: string;
  nearby: { label: string; distance: string }[];
  labels: [string, string, string];
  directions: string;
}) {
  return (
    <section aria-label="Lokacija na mapi" className="overflow-hidden bg-white shadow-[0_18px_44px_rgba(0,51,102,0.12)]">
      <div className="relative h-80 bg-sand">
        <MapArt labels={labels} />
        <div className="absolute left-[47.3%] top-[43%] flex -translate-x-1/2 -translate-y-full flex-col items-center gap-0.5 drop-shadow-[0_8px_10px_rgba(0,51,102,0.3)]">
          <span className="whitespace-nowrap bg-navy px-3 py-1.5 text-[13px] font-bold text-white">{pin}</span>
          <Mark width={44} height={48} label="Položaj nekretnine" />
        </div>
        <div className="absolute left-3.5 top-3.5 bg-white px-3.5 py-[7px] text-sm font-bold shadow-[0_4px_12px_rgba(0,51,102,0.15)]">{area}</div>
        <div className="absolute right-3.5 top-3.5 flex flex-col gap-2">
          <button type="button" className={`${CONTROL} border-0 text-navy`} aria-label="Povećaj">+</button>
          <button type="button" className={`${CONTROL} border-0 text-navy`} aria-label="Smanji">−</button>
        </div>
        <div className="absolute bottom-3.5 left-3.5 bg-white px-3 py-[5px] text-xs text-muted"><T>Približna lokacija</T></div>
      </div>
      <div className="px-6 pb-[22px] pt-[18px]">
        <h2 className="h-display m-0 mb-1.5 flex items-center gap-2.5 text-xl">
          <Diamond />
          <T>Lokacija i okolina</T>
        </h2>
        {nearby.map((n) => (
          <div key={n.label} className="flex items-center gap-3 border-b border-line-soft py-[9px]">
            <Diamond width={14} height={10} />
            <span className="flex-1 text-muted"><TX>{n.label}</TX></span>
            <span className="h-display">{n.distance}</span>
          </div>
        ))}
        <a href="#" className="btn btn-primary mt-4 flex min-h-12">
          <T>Otvori veću mapu</T>
        </a>
        <a href="#" className="mt-3 block text-center font-bold">
          <TX>{directions}</TX> ›
        </a>
      </div>
    </section>
  );
}
