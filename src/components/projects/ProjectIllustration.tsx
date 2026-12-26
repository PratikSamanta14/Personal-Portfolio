import { ProjectIllustrationKey } from "@/types/portfolio";

interface ProjectIllustrationProps {
  illustrationKey: ProjectIllustrationKey;
  title: string;
  screenshotUrl?: string;
}

export function ProjectIllustration({
  illustrationKey,
  title,
  screenshotUrl,
}: ProjectIllustrationProps) {
  if (screenshotUrl) {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-zinc-800/80 bg-obsidian">
        <img
          src={screenshotUrl}
          alt={`${title} preview`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-zinc-800/70 bg-[#050907] flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundSize: "20px 20px",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        }}
      />

      {illustrationKey === "trustlend" && (
        <svg
          viewBox="0 0 320 160"
          className="relative z-10 w-full h-full p-4"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="48"
            y="20"
            width="110"
            height="120"
            rx="10"
            stroke="#34d399"
            strokeOpacity="0.55"
            fill="#07130d"
          />
          <line
            x1="66"
            y1="44"
            x2="136"
            y2="44"
            stroke="#6ee7b7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="66"
            y1="62"
            x2="124"
            y2="62"
            stroke="#3f3f46"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="66"
            y1="76"
            x2="140"
            y2="76"
            stroke="#3f3f46"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="66"
            y1="90"
            x2="116"
            y2="90"
            stroke="#34d399"
            strokeOpacity="0.85"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="66"
            y1="104"
            x2="132"
            y2="104"
            stroke="#3f3f46"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="40"
            y1="82"
            x2="166"
            y2="82"
            stroke="#10b981"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path
            d="M224 38 L256 50 V84 C256 106 240 120 224 128 C208 120 192 106 192 84 V50 L224 38Z"
            stroke="#34d399"
            strokeWidth="1.5"
            fill="#07130d"
          />
          <path
            d="M212 82 L220 90 L237 72"
            stroke="#a7f3d0"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M158 80 H192"
            stroke="#34d399"
            strokeOpacity="0.45"
            strokeDasharray="4 3"
          />
        </svg>
      )}

      {illustrationKey === "respireai" && (
        <svg
          viewBox="0 0 320 160"
          className="relative z-10 w-full h-full p-4"
          fill="none"
          aria-hidden="true"
        >
          {[28, 52, 74, 42, 92, 108, 66, 86, 48, 70, 34, 58, 40].map((h, i) => {
            const x = 36 + i * 19;
            const y = 80 - h / 2;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="6"
                height={h}
                rx="3"
                fill={i % 2 === 0 ? "#22d3ee" : "#67e8f9"}
                fillOpacity={0.35 + (i % 3) * 0.2}
              />
            );
          })}
          <path
            d="M28 80 C70 28, 115 130, 160 80 C205 30, 250 126, 292 80"
            stroke="#a5f3fc"
            strokeWidth="1.75"
            strokeOpacity="0.85"
          />
          <circle cx="160" cy="80" r="5" fill="#22d3ee" />
        </svg>
      )}

      {illustrationKey === "cryptonova" && (
        <svg
          viewBox="0 0 320 160"
          className="relative z-10 w-full h-full p-4"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="36"
            y1="128"
            x2="286"
            y2="128"
            stroke="#3f3f46"
            strokeWidth="1.2"
          />
          <line
            x1="36"
            y1="26"
            x2="36"
            y2="128"
            stroke="#3f3f46"
            strokeWidth="1.2"
          />
          <polyline
            points="44,110 92,94 140,86 188,68 236,56 278,44"
            stroke="#fbbf24"
            strokeOpacity="0.55"
            strokeWidth="1.75"
            strokeDasharray="4 4"
          />
          <path
            d="M44 114 C84 102, 112 68, 152 78 C192 88, 224 44, 278 34"
            stroke="#fcd34d"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="152" cy="78" r="4" fill="#fbbf24" />
          <circle cx="278" cy="34" r="5" fill="#fde68a" />
          <rect
            x="202"
            y="18"
            width="80"
            height="20"
            rx="5"
            fill="#181205"
            stroke="#fbbf24"
            strokeOpacity="0.35"
          />
          <text
            x="242"
            y="31"
            textAnchor="middle"
            fill="#fcd34d"
            fontSize="9"
            fontFamily="monospace"
          >
            LSTM vs ML
          </text>
        </svg>
      )}

      {illustrationKey === "roadsense" && (
        <svg
          viewBox="0 0 320 160"
          className="relative z-10 w-full h-full p-4"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M24 116 Q160 102 296 116 L296 140 L24 140 Z"
            fill="#1a2e05"
            fillOpacity="0.65"
          />
          <path
            d="M24 116 Q160 102 296 116"
            stroke="#a3e635"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <rect
            x="52"
            y="42"
            width="76"
            height="48"
            rx="8"
            fill="#0d1606"
            stroke="#a3e635"
            strokeOpacity="0.6"
          />
          <text
            x="90"
            y="69"
            textAnchor="middle"
            fill="#bef264"
            fontSize="11"
            fontFamily="monospace"
          >
            ESP 32
          </text>
          <line
            x1="90"
            y1="90"
            x2="90"
            y2="124"
            stroke="#a3e635"
            strokeWidth="2"
          />
          <circle cx="90" cy="124" r="4" fill="#bef264" />
          <path
            d="M148 56 C164 46, 180 46, 196 56"
            stroke="#a3e635"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="M142 46 C164 32, 180 32, 202 46"
            stroke="#a3e635"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
          <rect
            x="202"
            y="42"
            width="78"
            height="48"
            rx="8"
            fill="#0d1606"
            stroke="#84cc16"
            strokeOpacity="0.5"
          />
          <text
            x="241"
            y="64"
            textAnchor="middle"
            fill="#d9f99d"
            fontSize="10"
            fontFamily="monospace"
          >
            FastAPI
          </text>
          <text
            x="241"
            y="78"
            textAnchor="middle"
            fill="#84cc16"
            fontSize="8"
            fontFamily="monospace"
          >
            AI Telemetry
          </text>
        </svg>
      )}

      {illustrationKey === "pacazkp" && (
        <svg
          viewBox="0 0 320 160"
          className="relative z-10 w-full h-full p-4"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="160"
            cy="30"
            r="12"
            fill="#170d2e"
            stroke="#a78bfa"
            strokeWidth="1.5"
          />
          <text
            x="160"
            y="33"
            textAnchor="middle"
            fill="#ddd6fe"
            fontSize="8"
            fontFamily="monospace"
          >
            ROOT
          </text>
          <line
            x1="150"
            y1="39"
            x2="104"
            y2="66"
            stroke="#8b5cf6"
            strokeOpacity="0.55"
          />
          <line
            x1="170"
            y1="39"
            x2="216"
            y2="66"
            stroke="#8b5cf6"
            strokeOpacity="0.55"
          />
          <circle
            cx="96"
            cy="74"
            r="10"
            fill="#170d2e"
            stroke="#8b5cf6"
            strokeOpacity="0.7"
          />
          <circle
            cx="224"
            cy="74"
            r="10"
            fill="#170d2e"
            stroke="#8b5cf6"
            strokeOpacity="0.7"
          />
          <line
            x1="88"
            y1="82"
            x2="64"
            y2="112"
            stroke="#8b5cf6"
            strokeOpacity="0.4"
          />
          <line
            x1="104"
            y1="82"
            x2="128"
            y2="112"
            stroke="#8b5cf6"
            strokeOpacity="0.4"
          />
          <line
            x1="216"
            y1="82"
            x2="192"
            y2="112"
            stroke="#8b5cf6"
            strokeOpacity="0.4"
          />
          <line
            x1="232"
            y1="82"
            x2="256"
            y2="112"
            stroke="#8b5cf6"
            strokeOpacity="0.4"
          />
          {[64, 128, 192, 256].map((cx, i) => (
            <rect
              key={cx}
              x={cx - 12}
              y="112"
              width="24"
              height="18"
              rx="4"
              fill={i === 1 ? "#2e1065" : "#120a24"}
              stroke={i === 1 ? "#c4b5fd" : "#6d28d9"}
              strokeOpacity="0.75"
            />
          ))}
          <text
            x="160"
            y="148"
            textAnchor="middle"
            fill="#c4b5fd"
            fontSize="9"
            fontFamily="monospace"
          >
            ZK-SNARK CIRCUIT · MERKLE
          </text>
        </svg>
      )}
    </div>
  );
}
