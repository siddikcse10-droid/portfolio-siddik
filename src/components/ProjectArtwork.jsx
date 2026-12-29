/**
 * Bespoke architectural UI / pipeline SVG schematics for each featured project.
 * Clean geometric line-work on obsidian midnight grounds — zero blurry assets or clip-art.
 */

export function ProjectArtwork({ type }) {
  switch (type) {
    case 'rumour':
      return (
        <svg
          viewBox="0 0 640 368"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Schematic illustrating OCR text extraction from an image followed by LLM claim analysis"
        >
          <defs>
            <linearGradient id="rm-bg" x1="0" y1="0" x2="640" y2="368" gradientUnits="userSpaceOnUse">
              <stop stopColor="#081020" />
              <stop offset="1" stopColor="#050811" />
            </linearGradient>
            <radialGradient id="rm-glow" cx="50%" cy="48%" r="52%">
              <stop stopColor="#3B82F6" stopOpacity="0.22" />
              <stop offset="1" stopColor="#060911" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="rm-accent" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
            <pattern id="rm-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="368" fill="url(#rm-bg)" />
          <rect width="640" height="368" fill="url(#rm-grid)" />
          <rect width="640" height="368" fill="url(#rm-glow)" />

          {/* Left: Source Image Card with OCR bounding boxes */}
          <rect x="44" y="76" width="168" height="216" rx="12" fill="#0C1426" stroke="rgba(148,163,184,0.22)" />
          <rect x="58" y="92" width="140" height="14" rx="4" fill="rgba(148,163,184,0.12)" />
          <circle cx="70" cy="99" r="3" fill="#38BDF8" />
          <rect x="78" y="97" width="52" height="4" rx="2" fill="rgba(226,232,240,0.45)" />

          {/* OCR Image frame */}
          <rect x="58" y="118" width="140" height="118" rx="8" fill="#070C17" stroke="rgba(56,189,248,0.28)" strokeDasharray="4 3" />
          <rect x="69" y="136" width="118" height="22" rx="4" fill="rgba(59,130,246,0.14)" stroke="rgba(56,189,248,0.65)" />
          <rect x="77" y="145" width="76" height="4" rx="2" fill="#E2E8F0" fillOpacity="0.82" />
          <rect x="69" y="168" width="102" height="18" rx="4" fill="rgba(34,211,238,0.1)" stroke="rgba(34,211,238,0.55)" />
          <rect x="77" y="175" width="84" height="4" rx="2" fill="#94A3B8" />
          <rect x="69" y="196" width="88" height="18" rx="4" fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.5)" />
          <rect x="77" y="203" width="66" height="4" rx="2" fill="#94A3B8" />

          {/* OCR Scan Line */}
          <line x1="54" y1="158" x2="202" y2="158" stroke="#22D3EE" strokeWidth="1.6" strokeOpacity="0.8" />
          <text x="128" y="266" textAnchor="middle" fill="#7DD3FC" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="0.08em">
            TESSERACT OCR
          </text>

          {/* Connector 1 */}
          <path d="M214 184 H252" stroke="url(#rm-accent)" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="256" cy="184" r="4" fill="#22D3EE" />

          {/* Center: LLM Processing Node */}
          <rect x="264" y="102" width="128" height="164" rx="14" fill="#0E172C" stroke="url(#rm-accent)" strokeWidth="1.5" />
          <rect x="292" y="128" width="72" height="54" rx="10" fill="rgba(59,130,246,0.14)" stroke="rgba(56,189,248,0.35)" />
          {/* Neural node lattice */}
          <circle cx="308" cy="144" r="3.5" fill="#38BDF8" />
          <circle cx="308" cy="166" r="3.5" fill="#3B82F6" />
          <circle cx="328" cy="155" r="4.5" fill="#22D3EE" />
          <circle cx="348" cy="144" r="3.5" fill="#38BDF8" />
          <circle cx="348" cy="166" r="3.5" fill="#3B82F6" />
          <path d="M308 144L328 155L348 144M308 166L328 155L348 166" stroke="rgba(125,211,252,0.55)" strokeWidth="1.2" />

          <rect x="284" y="198" width="88" height="5" rx="2.5" fill="rgba(248,250,252,0.75)" />
          <rect x="296" y="211" width="64" height="4" rx="2" fill="rgba(148,163,184,0.4)" />
          <text x="328" y="244" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="0.08em">
            LLM ENGINE
          </text>

          {/* Connector 2 */}
          <path d="M394 184 H428" stroke="url(#rm-accent)" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="432" cy="184" r="4" fill="#38BDF8" />

          {/* Right: Analysis Output Card */}
          <rect x="440" y="90" width="156" height="188" rx="12" fill="#0C1426" stroke="rgba(148,163,184,0.22)" />
          <text x="458" y="120" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.08em">
            CLAIM CHECK
          </text>
          <rect x="458" y="134" width="120" height="32" rx="6" fill="rgba(34,211,238,0.08)" stroke="rgba(34,211,238,0.28)" />
          <rect x="468" y="146" width="64" height="4" rx="2" fill="#22D3EE" />
          <rect x="468" y="155" width="96" height="3" rx="1.5" fill="rgba(148,163,184,0.4)" />

          <rect x="458" y="178" width="120" height="32" rx="6" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.25)" />
          <rect x="468" y="190" width="52" height="4" rx="2" fill="#60A5FA" />
          <rect x="468" y="199" width="84" height="3" rx="1.5" fill="rgba(148,163,184,0.4)" />

          <rect x="458" y="226" width="120" height="28" rx="6" fill="rgba(52,211,153,0.1)" stroke="rgba(52,211,153,0.3)" />
          <circle cx="472" cy="240" r="3.5" fill="#34D399" />
          <rect x="482" y="238" width="68" height="4" rx="2" fill="#A7F3D0" fillOpacity="0.85" />
        </svg>
      );

    case 'hospital':
      return (
        <svg
          viewBox="0 0 640 368"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Schematic interface mockup for a Hospital Management System showing patient records and appointments"
        >
          <defs>
            <linearGradient id="hs-bg" x1="0" y1="0" x2="640" y2="368" gradientUnits="userSpaceOnUse">
              <stop stopColor="#081122" />
              <stop offset="1" stopColor="#050912" />
            </linearGradient>
            <radialGradient id="hs-glow" cx="65%" cy="30%" r="55%">
              <stop stopColor="#0EA5E9" stopOpacity="0.18" />
              <stop offset="1" stopColor="#060911" stopOpacity="0" />
            </radialGradient>
            <pattern id="hs-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="368" fill="url(#hs-bg)" />
          <rect width="640" height="368" fill="url(#hs-grid)" />
          <rect width="640" height="368" fill="url(#hs-glow)" />

          {/* Main Application Window */}
          <rect x="58" y="64" width="524" height="248" rx="14" fill="#0B1324" stroke="rgba(148,163,184,0.22)" />
          <line x1="58" y1="98" x2="582" y2="98" stroke="rgba(148,163,184,0.12)" />
          <circle cx="80" cy="81" r="3.5" fill="rgba(148,163,184,0.35)" />
          <circle cx="94" cy="81" r="3.5" fill="rgba(148,163,184,0.35)" />
          <circle cx="108" cy="81" r="3.5" fill="rgba(148,163,184,0.35)" />
          <text x="560" y="85" textAnchor="end" fill="#64748B" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            ADMIN CONSOLE
          </text>

          {/* Left Sidebar */}
          <rect x="72" y="114" width="114" height="182" rx="8" fill="#070C17" stroke="rgba(148,163,184,0.12)" />
          <rect x="86" y="130" width="24" height="24" rx="6" fill="rgba(56,189,248,0.15)" stroke="rgba(56,189,248,0.4)" />
          <path d="M98 136V148M92 142H104" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="118" y="137" width="54" height="5" rx="2.5" fill="#E2E8F0" fillOpacity="0.8" />
          <rect x="118" y="146" width="38" height="3.5" rx="1.5" fill="#64748B" />

          <rect x="84" y="172" width="90" height="24" rx="6" fill="rgba(59,130,246,0.14)" stroke="rgba(59,130,246,0.3)" />
          <rect x="94" y="182" width="52" height="4" rx="2" fill="#93C5FD" />
          <rect x="94" y="210" width="60" height="4" rx="2" fill="rgba(148,163,184,0.35)" />
          <rect x="94" y="232" width="48" height="4" rx="2" fill="rgba(148,163,184,0.3)" />
          <rect x="94" y="254" width="58" height="4" rx="2" fill="rgba(148,163,184,0.3)" />

          {/* Summary Row Cards */}
          <rect x="202" y="114" width="114" height="58" rx="8" fill="#0E182D" stroke="rgba(56,189,248,0.22)" />
          <rect x="216" y="128" width="48" height="4" rx="2" fill="#64748B" />
          <rect x="216" y="142" width="70" height="10" rx="3" fill="rgba(56,189,248,0.22)" />

          <rect x="328" y="114" width="114" height="58" rx="8" fill="#0E182D" stroke="rgba(148,163,184,0.14)" />
          <rect x="342" y="128" width="56" height="4" rx="2" fill="#64748B" />
          <rect x="342" y="142" width="62" height="10" rx="3" fill="rgba(59,130,246,0.22)" />

          <rect x="454" y="114" width="114" height="58" rx="8" fill="#0E182D" stroke="rgba(148,163,184,0.14)" />
          <rect x="468" y="128" width="52" height="4" rx="2" fill="#64748B" />
          <rect x="468" y="142" width="68" height="10" rx="3" fill="rgba(34,211,238,0.2)" />

          {/* Patient Records / Appointment Table */}
          <rect x="202" y="186" width="366" height="110" rx="8" fill="#070C17" stroke="rgba(148,163,184,0.14)" />
          <text x="218" y="206" fill="#7DD3FC" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="0.06em">
            PATIENT RECORDS &amp; APPOINTMENTS
          </text>
          <line x1="202" y1="216" x2="568" y2="216" stroke="rgba(148,163,184,0.1)" />

          {[232, 256, 280].map((y, idx) => (
            <g key={y}>
              <circle cx="224" cy={y} r="5" fill={idx === 0 ? '#38BDF8' : idx === 1 ? '#3B82F6' : '#22D3EE'} fillOpacity="0.45" />
              <rect x="240" y={y - 2} width={88 - idx * 8} height="4.5" rx="2" fill="rgba(226,232,240,0.6)" />
              <rect x="358" y={y - 2} width="76" height="4" rx="2" fill="rgba(148,163,184,0.35)" />
              <rect x="468" y={y - 7} width="80" height="14" rx="4" fill={idx === 0 ? 'rgba(56,189,248,0.14)' : 'rgba(148,163,184,0.1)'} />
              <rect x="480" y={y - 1.5} width="56" height="3" rx="1.5" fill={idx === 0 ? '#7DD3FC' : '#94A3B8'} />
            </g>
          ))}
        </svg>
      );

    case 'eldercare':
      return (
        <svg
          viewBox="0 0 640 368"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Schematic illustrating Elder Care Monitoring System with reminders, voice cues, and caregiver alerts"
        >
          <defs>
            <linearGradient id="ec-bg" x1="0" y1="0" x2="640" y2="368" gradientUnits="userSpaceOnUse">
              <stop stopColor="#071120" />
              <stop offset="1" stopColor="#050811" />
            </linearGradient>
            <radialGradient id="ec-glow" cx="35%" cy="55%" r="55%">
              <stop stopColor="#22D3EE" stopOpacity="0.16" />
              <stop offset="1" stopColor="#060911" stopOpacity="0" />
            </radialGradient>
            <pattern id="ec-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="368" fill="url(#ec-bg)" />
          <rect width="640" height="368" fill="url(#ec-grid)" />
          <rect width="640" height="368" fill="url(#ec-glow)" />

          {/* Left Card: Monitoring Pulse */}
          <rect x="58" y="78" width="246" height="214" rx="14" fill="#0C1426" stroke="rgba(34,211,238,0.28)" />
          <text x="80" y="108" fill="#67E8F9" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.08em">
            CARE MONITORING
          </text>
          <rect x="80" y="126" width="202" height="82" rx="10" fill="#060B16" stroke="rgba(148,163,184,0.14)" />
          {/* Gentle heartbeat / voice waveform */}
          <path
            d="M94 168 H130 L142 146 L154 190 L168 156 L180 178 L194 168 H222 L232 152 L242 182 L252 168 H268"
            stroke="#22D3EE"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Caregiver Status Pills */}
          <rect x="80" y="226" width="96" height="44" rx="8" fill="#0F1B33" stroke="rgba(148,163,184,0.16)" />
          <circle cx="96" cy="248" r="4" fill="#34D399" />
          <rect x="108" y="242" width="52" height="4" rx="2" fill="#E2E8F0" fillOpacity="0.8" />
          <rect x="108" y="252" width="38" height="3" rx="1.5" fill="#64748B" />

          <rect x="186" y="226" width="96" height="44" rx="8" fill="#0F1B33" stroke="rgba(148,163,184,0.16)" />
          <circle cx="202" cy="248" r="4" fill="#38BDF8" />
          <rect x="214" y="242" width="50" height="4" rx="2" fill="#E2E8F0" fillOpacity="0.8" />
          <rect x="214" y="252" width="40" height="3" rx="1.5" fill="#64748B" />

          {/* Right Stack: Medication Reminders & Caregiver Alert */}
          <rect x="330" y="78" width="252" height="108" rx="14" fill="#0C1426" stroke="rgba(148,163,184,0.22)" />
          <text x="352" y="106" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.08em">
            MEDICATION SCHEDULE
          </text>
          {[126, 156].map((y, idx) => (
            <g key={y}>
              <rect x="352" y={y - 8} width="208" height="22" rx="6" fill={idx === 0 ? 'rgba(59,130,246,0.12)' : 'rgba(148,163,184,0.06)'} stroke={idx === 0 ? 'rgba(56,189,248,0.28)' : 'rgba(148,163,184,0.12)'} />
              <circle cx="366" cy={y + 3} r="3.5" fill={idx === 0 ? '#38BDF8' : '#64748B'} />
              <rect x="378" y={y + 1} width={92 - idx * 14} height="4" rx="2" fill={idx === 0 ? '#E2E8F0' : '#94A3B8'} />
              <rect x="506" y={y + 1} width="42" height="4" rx="2" fill={idx === 0 ? '#38BDF8' : '#64748B'} />
            </g>
          ))}

          {/* Caregiver Notification Card */}
          <rect x="330" y="204" width="252" height="88" rx="14" fill="#0E172C" stroke="rgba(56,189,248,0.3)" />
          <circle cx="364" cy="248" r="18" fill="rgba(34,211,238,0.12)" stroke="rgba(34,211,238,0.38)" />
          <path d="M364 239V250M364 254.5V255" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="round" />
          <text x="394" y="236" fill="#67E8F9" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="0.06em">
            CAREGIVER ALERT
          </text>
          <rect x="394" y="246" width="152" height="5" rx="2.5" fill="#E2E8F0" fillOpacity="0.8" />
          <rect x="394" y="259" width="118" height="4" rx="2" fill="#64748B" />
        </svg>
      );

    case 'banking':
    default:
      return (
        <svg
          viewBox="0 0 640 368"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Schematic illustrating Enterprise Banking Management System account cards and ledger operations"
        >
          <defs>
            <linearGradient id="bk-bg" x1="0" y1="0" x2="640" y2="368" gradientUnits="userSpaceOnUse">
              <stop stopColor="#081020" />
              <stop offset="1" stopColor="#050811" />
            </linearGradient>
            <linearGradient id="bk-card" x1="0" y1="0" x2="240" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#122346" />
              <stop offset="1" stopColor="#0A1328" />
            </linearGradient>
            <radialGradient id="bk-glow" cx="28%" cy="35%" r="55%">
              <stop stopColor="#3B82F6" stopOpacity="0.2" />
              <stop offset="1" stopColor="#060911" stopOpacity="0" />
            </radialGradient>
            <pattern id="bk-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="368" fill="url(#bk-bg)" />
          <rect width="640" height="368" fill="url(#bk-grid)" />
          <rect width="640" height="368" fill="url(#bk-glow)" />

          {/* Left: Structured Account Card */}
          <rect x="52" y="84" width="234" height="142" rx="14" fill="url(#bk-card)" stroke="rgba(56,189,248,0.35)" />
          <rect x="74" y="106" width="32" height="22" rx="4" fill="rgba(56,189,248,0.16)" stroke="rgba(56,189,248,0.45)" />
          <text x="264" y="121" textAnchor="end" fill="#7DD3FC" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            ACCOUNT
          </text>
          <rect x="74" y="156" width="152" height="6" rx="3" fill="rgba(248,250,252,0.65)" />
          <rect x="74" y="178" width="64" height="4" rx="2" fill="#64748B" />
          <rect x="74" y="192" width="102" height="6" rx="3" fill="rgba(56,189,248,0.45)" />

          {/* Security / Customer Profile Mini Bar */}
          <rect x="52" y="242" width="234" height="50" rx="10" fill="#0B1324" stroke="rgba(148,163,184,0.18)" />
          <circle cx="78" cy="267" r="10" fill="rgba(59,130,246,0.18)" stroke="rgba(59,130,246,0.4)" />
          <rect x="98" y="261" width="94" height="4.5" rx="2" fill="rgba(226,232,240,0.72)" />
          <rect x="98" y="271" width="66" height="3.5" rx="1.5" fill="#64748B" />

          {/* Right: Ledger / Banking Operations Panel */}
          <rect x="308" y="84" width="280" height="208" rx="14" fill="#0B1324" stroke="rgba(148,163,184,0.22)" />
          <text x="330" y="114" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.08em">
            OPERATIONS LEDGER
          </text>
          <line x1="308" y1="128" x2="588" y2="128" stroke="rgba(148,163,184,0.12)" />

          {[152, 186, 220, 254].map((y, idx) => (
            <g key={y}>
              <rect x="328" y={y - 10} width="24" height="24" rx="6" fill={idx % 2 === 0 ? 'rgba(56,189,248,0.12)' : 'rgba(59,130,246,0.12)'} />
              <circle cx="340" cy={y + 2} r="3" fill={idx % 2 === 0 ? '#22D3EE' : '#60A5FA'} />
              <rect x="364" y={y - 3} width={108 - idx * 8} height="4.5" rx="2" fill="rgba(226,232,240,0.7)" />
              <rect x="364" y={y + 6} width="72" height="3.5" rx="1.5" fill="#64748B" />
              <rect x="506" y={y - 1} width="58" height="6" rx="3" fill={idx === 0 ? 'rgba(52,211,153,0.38)' : 'rgba(148,163,184,0.28)'} />
            </g>
          ))}
        </svg>
      );
  }
}
