"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Logo({ light = false }: { light?: boolean }) {
  const dark = light ? "#FBF8F4" : "#0B0B0C";
  const cab = light ? "#0B0B0C" : "#FBF8F4";
  const wordmarkPrimary = light ? "#FBF8F4" : "#0B0B0C";

  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="CompleteMoveServices home">
      <motion.svg
        width="46"
        height="40"
        viewBox="0 0 240 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        whileHover={{ y: -2, scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300, damping: 12 }}
      >
        {/* roof + posts */}
        <path d="M58 92 L120 26 L182 92" fill="none" stroke="#FF6A3D" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="60" y1="90" x2="60" y2="120" stroke="#FF6A3D" strokeWidth="15" strokeLinecap="round" />
        <line x1="180" y1="90" x2="180" y2="120" stroke="#FF6A3D" strokeWidth="15" strokeLinecap="round" />

        {/* window */}
        <rect x="106" y="50" width="13" height="13" fill={dark} />
        <rect x="122" y="50" width="13" height="13" fill={dark} />
        <rect x="106" y="66" width="13" height="13" fill={dark} />
        <rect x="122" y="66" width="13" height="13" fill={dark} />

        {/* motion chevrons */}
        <polygon points="4,108 30,108 40,118 30,128 4,128 14,118" fill="#FF6A3D" />
        <polygon points="10,138 32,138 40,147 32,156 10,156 18,147" fill="#FF6A3D" />
        <polygon points="16,166 34,166 41,174 34,182 16,182 22,174" fill="#FF6A3D" />

        {/* cargo box */}
        <rect x="40" y="112" width="98" height="78" rx="4" fill={dark} />
        <line x1="128" y1="112" x2="128" y2="190" stroke={cab} strokeWidth="3" />

        {/* cab */}
        <path
          d="M138 190 L138 138 C138 132 142 128 148 128 L172 128 C178 128 183 131 187 137 L206 163 C210 168 212 174 212 180 L212 190 Z"
          fill={cab}
          stroke={dark}
          strokeWidth="3"
        />
        <path d="M148 138 C148 135 150 133 153 133 L170 133 C174 133 177 135 180 139 L192 156 L148 156 Z" fill={dark} />
        <line x1="192" y1="156" x2="192" y2="190" stroke={dark} strokeWidth="2.5" />
        <rect x="197" y="168" width="12" height="14" rx="2" fill={dark} />
        <circle cx="207" cy="185" r="4" fill="#FF6A3D" />
        <rect x="136" y="190" width="78" height="7" rx="2" fill={dark} />

        {/* road */}
        <path
          d="M10 211 C 60 196, 110 207, 150 203 C 175 200, 205 193, 232 187 L 232 195 C 205 201, 175 208, 150 212 C 110 216, 60 205, 10 219 Z"
          fill={dark}
          fillOpacity="0.9"
        />

        {/* wheels */}
        <circle cx="76" cy="197" r="17" fill={dark} />
        <circle cx="76" cy="197" r="7" fill={cab} />
        <circle cx="186" cy="197" r="17" fill={dark} />
        <circle cx="186" cy="197" r="7" fill={cab} />
      </motion.svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight" style={{ color: wordmarkPrimary }}>
          Complete<span className="text-cargo">Move</span>
        </span>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.28em] ${
            light ? "text-paper/50" : "text-steel"
          }`}
        >
          Services
        </span>
      </span>
    </Link>
  );
}
