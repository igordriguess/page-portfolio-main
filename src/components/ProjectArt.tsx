import type { Dictionary } from "../i18n";

type Art = Dictionary["projects"]["art"];

// One hand-drawn SVG per project (order matches t.projects.items); scales with its container
export default function ProjectArt({ index, art, label }: { index: number; art: Art; label: string }) {
  const Drawing = [MigrationArt, PlatformArt, MonitoringArt][index];
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label={label} className="h-auto w-full">
      <Drawing art={art} />
    </svg>
  );
}

const mono = "font-mono";

function Arrow({ x1, y1, x2, y2, accent = false, dashed = false, flow = false }: { x1: number; y1: number; x2: number; y2: number; accent?: boolean; dashed?: boolean; flow?: boolean }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      strokeWidth="1.5"
      strokeDasharray={dashed || flow ? "5 5" : undefined}
      markerEnd={accent ? "url(#arrow-lime)" : "url(#arrow-paper)"}
      className={`${accent ? "stroke-lime" : "stroke-paper/35"} ${flow ? "art-flow" : ""}`}
    />
  );
}

function Markers() {
  return (
    <defs>
      <marker id="arrow-lime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 10 5 0 10Z" className="fill-lime" />
      </marker>
      <marker id="arrow-paper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 10 5 0 10Z" className="fill-paper/35" />
      </marker>
      <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#d4ff3a" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#d4ff3a" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

/* ---------- 01 · On-prem → OCI primary ↔ DR ---------- */
function MigrationArt({ art }: { art: Art }) {
  return (
    <g>
      <Markers />
      {/* On-premises */}
      <rect x="12" y="56" width="124" height="178" rx="14" strokeDasharray="5 5" className="fill-none stroke-paper/30" />
      <text x="28" y="84" className={`${mono} fill-paper/55 text-[12px]`}>
        {art.onPrem}
      </text>
      {art.onPremItems.map((item, i) => (
        <g key={item}>
          <rect x="28" y={100 + i * 40} width="92" height="30" rx="8" className="fill-paper/5 stroke-paper/12" />
          <circle cx="42" cy={115 + i * 40} r="3" className="fill-paper/40" />
          <text x="52" y={120 + i * 40} className="fill-paper/80 text-[13px]">
            {item}
          </text>
        </g>
      ))}

      {/* Hybrid links */}
      <Arrow x1={136} y1={112} x2={232} y2={112} accent />
      <text x="184" y="102" textAnchor="middle" className={`${mono} fill-lime text-[11px]`}>
        {art.fastConnect}
      </text>
      <Arrow x1={136} y1={180} x2={232} y2={180} dashed />
      <text x="184" y="170" textAnchor="middle" className={`${mono} fill-paper/50 text-[10px]`}>
        {art.vpn}
      </text>

      {/* Primary region */}
      <rect x="236" y="20" width="312" height="190" rx="16" className="fill-lime/5 stroke-lime/60" />
      <text x="254" y="48" className={`${mono} fill-lime text-[12px]`}>
        {art.primary}
      </text>
      {art.primaryItems.map((item, i) => (
        <g key={item}>
          <rect x={254 + i * 98} y="96" width="84" height="64" rx="10" className="fill-ground stroke-paper/15" />
          <circle cx={296 + i * 98} cy="116" r="4" className="fill-lime" />
          <text x={296 + i * 98} y="142" textAnchor="middle" className="fill-paper/85 text-[11px]">
            {item}
          </text>
          {i > 0 && <Arrow x1={240 + i * 98} y1={128} x2={252 + i * 98} y2={128} />}
        </g>
      ))}

      {/* Replication */}
      <Arrow x1={392} y1={212} x2={392} y2={250} accent flow />
      <text x="404" y="236" className={`${mono} fill-lime text-[11px]`}>
        {art.replication}
      </text>

      {/* DR region */}
      <rect x="236" y="254" width="312" height="94" rx="16" className="fill-paper/2 stroke-paper/20" />
      <text x="254" y="280" className={`${mono} fill-paper/50 text-[12px]`}>
        {art.dr}
      </text>
      {art.drItems.map((item, i) => (
        <g key={item}>
          <rect x={254 + i * 146} y="294" width="132" height="38" rx="9" strokeDasharray="4 4" className="fill-none stroke-paper/25" />
          <text x={320 + i * 146} y="318" textAnchor="middle" className="fill-paper/60 text-[12px]">
            {item}
          </text>
        </g>
      ))}
    </g>
  );
}

/* ---------- 02 · Servers → discovery → sizing → inventory → AI via MCP ---------- */
function PlatformArt({ art }: { art: Art }) {
  const bars = [0.62, 0.84, 0.46];
  return (
    <g>
      <Markers />
      {/* Servers */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="16" y={78 + i * 44} width="92" height="34" rx="8" className="fill-paper/5 stroke-paper/15" />
          <circle cx="30" cy={95 + i * 44} r="3" className="fill-lime" />
          <circle cx="42" cy={95 + i * 44} r="3" className="fill-paper/30" />
          <line x1="58" y1={95 + i * 44} x2="94" y2={95 + i * 44} strokeWidth="2" strokeLinecap="round" className="stroke-paper/20" />
        </g>
      ))}
      <text x="62" y="236" textAnchor="middle" className={`${mono} fill-paper/50 text-[11px]`}>
        {art.servers}
      </text>

      <Arrow x1={112} y1={140} x2={146} y2={140} />

      {/* Discovery radar */}
      <g>
        {[56, 38, 20].map((r) => (
          <circle key={r} cx="208" cy="140" r={r} className="fill-none stroke-paper/15" />
        ))}
        <path d="M208 140 L208 84 A56 56 0 0 1 256 112 Z" className="art-sweep fill-lime/25" />
        <circle cx="232" cy="118" r="3.5" className="fill-lime" />
        <circle cx="186" cy="162" r="3" className="fill-lime/70" />
        <circle cx="222" cy="172" r="2.5" className="fill-lime/50" />
      </g>
      <text x="208" y="236" textAnchor="middle" className={`${mono} fill-paper/50 text-[11px]`}>
        {art.discovery}
      </text>

      <Arrow x1={268} y1={140} x2={298} y2={140} />

      {/* Sizing */}
      <rect x="302" y="78" width="124" height="126" rx="12" className="fill-ground stroke-paper/15" />
      {art.sizingItems.map((item, i) => (
        <g key={item}>
          <text x="318" y={104 + i * 36} className={`${mono} fill-paper/55 text-[10px]`}>
            {item}
          </text>
          <rect x="318" y={111 + i * 36} width="92" height="6" rx="3" className="fill-paper/10" />
          <rect x="318" y={111 + i * 36} width={92 * bars[i]} height="6" rx="3" className="fill-lime" />
        </g>
      ))}
      <text x="364" y="236" textAnchor="middle" className={`${mono} fill-paper/50 text-[11px]`}>
        {art.sizing}
      </text>

      <Arrow x1={428} y1={140} x2={446} y2={140} />

      {/* Inventory */}
      <rect x="450" y="78" width="96" height="126" rx="12" className="fill-ground stroke-paper/15" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx="466" cy={98 + i * 22} r="3" className={i === 1 ? "fill-lime" : "fill-paper/35"} />
          <line x1="476" y1={98 + i * 22} x2={530 - (i % 2) * 14} y2={98 + i * 22} strokeWidth="2" strokeLinecap="round" className="stroke-paper/20" />
        </g>
      ))}
      <text x="498" y="236" textAnchor="middle" className={`${mono} fill-paper/50 text-[11px]`}>
        {art.inventory}
      </text>

      {/* AI via MCP */}
      <line x1="364" y1="250" x2="364" y2="290" strokeWidth="1.5" strokeDasharray="5 5" className="art-flow stroke-lime" />
      <line x1="498" y1="250" x2="498" y2="290" strokeWidth="1.5" strokeDasharray="5 5" className="art-flow stroke-lime" />
      <rect x="300" y="290" width="248" height="50" rx="25" className="fill-lime" />
      <path d="M352 303l2.6 6.8 6.8 2.6-6.8 2.6-2.6 6.8-2.6-6.8-6.8-2.6 6.8-2.6Z" className="fill-ground" />
      <text x="430" y="320" textAnchor="middle" className="fill-ground text-[15px] font-bold">
        {art.ai}
      </text>
    </g>
  );
}

/* ---------- 03 · Live monitoring dashboard ---------- */
function MonitoringArt({ art }: { art: Art }) {
  const line = "M40 300 L80 282 L120 290 L160 250 L200 262 L240 214 L280 230 L320 196 L344 204";
  const second = "M40 312 L80 306 L120 296 L160 300 L200 286 L240 292 L280 270 L320 278 L344 266";
  return (
    <g>
      <Markers />
      <rect x="8" y="8" width="544" height="344" rx="16" className="fill-ground stroke-paper/12" />

      {/* Window bar with breadcrumb */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={30 + i * 14} cy="34" r="4" className="fill-paper/20" />
      ))}
      <text x="84" y="39" className={`${mono} text-[12px]`}>
        {art.breadcrumb.map((crumb, i) => (
          <tspan key={crumb} className={i === art.breadcrumb.length - 1 ? "fill-lime" : "fill-paper/50"}>
            {i > 0 ? "  ›  " : ""}
            {crumb}
          </tspan>
        ))}
      </text>
      <rect x="456" y="22" width="80" height="24" rx="12" className="fill-none stroke-lime/60" />
      <circle cx="472" cy="34" r="3.5" className="art-pulse fill-lime" />
      <text x="482" y="38" className={`${mono} fill-lime text-[11px]`}>
        {art.live}
      </text>
      <line x1="8" y1="58" x2="552" y2="58" className="stroke-paper/10" />

      {/* Metric tiles */}
      {art.metrics.map((metric, i) => (
        <g key={metric.label}>
          <rect x={28 + i * 172} y="76" width="160" height="70" rx="10" className="fill-paper/3 stroke-paper/10" />
          <text x={44 + i * 172} y="100" className={`${mono} fill-paper/50 text-[11px]`}>
            {metric.label}
          </text>
          <text x={44 + i * 172} y="132" className={`text-[24px] font-bold ${i === 2 ? "fill-lime" : "fill-paper"}`}>
            {metric.value}
          </text>
        </g>
      ))}

      {/* Chart */}
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="40" y1={180 + i * 44} x2="344" y2={180 + i * 44} className="stroke-paper/8" />
      ))}
      <path d={`${line} L344 324 L40 324 Z`} fill="url(#chart-fill)" />
      <path d={second} strokeWidth="1.5" className="fill-none stroke-paper/30" />
      <path d={line} strokeWidth="2.5" strokeLinejoin="round" pathLength={1} className="art-draw fill-none stroke-lime" />
      <circle cx="344" cy="204" r="5" className="fill-lime" />

      {/* Resources */}
      {art.resources.map((resource, i) => (
        <g key={resource}>
          <rect x="368" y={170 + i * 52} width="168" height="42" rx="10" className="fill-paper/3 stroke-paper/10" />
          <circle cx="386" cy={191 + i * 52} r="4" className={i === 1 ? "fill-lime" : "fill-lime/50"} />
          <text x="400" y={195 + i * 52} className={`${mono} fill-paper/75 text-[12px]`}>
            {resource}
          </text>
        </g>
      ))}
    </g>
  );
}
