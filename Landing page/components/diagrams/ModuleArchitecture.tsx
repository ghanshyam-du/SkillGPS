"use client";

interface DiagramProps {
  darkMode: boolean;
}

export default function ModuleArchitecture({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";
  const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
  const borderColor = darkMode ? "#374151" : "#e2e8f0";

  const svgW = 1200;
  const svgH = 760;

  // Three modules
  const modules = [
    {
      id: "landing",
      title: "Landing Page",
      sub: "Marketing & Discovery",
      x: 60,
      y: 100,
      w: 320,
      h: 440,
      color: "#3b82f6",
      fill: darkMode ? "#1e3a5f" : "#dbeafe",
      darkHeaderBg: "#1d3461",
      components: [
        { label: "Home Page", sub: "Hero · Features · CTA" },
        { label: "Jobs Page", sub: "Live job listings" },
        { label: "Prep Guide Page", sub: "Learning resources" },
        { label: "API Route /api/jobs", sub: "Job data endpoint" },
        { label: "Header Component", sub: "Navigation · Logo" },
        { label: "Job Card Component", sub: "Job listing display" },
      ],
      tech: ["Next.js 16", "TailwindCSS", "Lucide React", "SWR", "Vercel Analytics"],
    },
    {
      id: "interview",
      title: "AI Interview",
      sub: "Mock Interview System",
      x: 440,
      y: 100,
      w: 320,
      h: 440,
      color: "#dc2626",
      fill: darkMode ? "#450a0a" : "#fee2e2",
      darkHeaderBg: "#450a0a",
      components: [
        { label: "Interview Setup", sub: "Role · Difficulty · Type" },
        { label: "Voice Session UI", sub: "Vapi.ai WebRTC client" },
        { label: "Video Call UI", sub: "Stream.io integration" },
        { label: "Feedback View", sub: "Scores · Insights" },
        { label: "Question Bank", sub: "AI-generated Q&As" },
        { label: "Progress Tracker", sub: "Interview history" },
      ],
      tech: ["Next.js", "Vapi.ai SDK", "Stream.io", "Gemini AI", "Firebase"],
    },
    {
      id: "prep",
      title: "Preparation Tool",
      sub: "Main Learning Platform",
      x: 820,
      y: 100,
      w: 320,
      h: 440,
      color: "#16a34a",
      fill: darkMode ? "#14532d" : "#dcfce7",
      darkHeaderBg: "#14532d",
      components: [
        { label: "Dashboard", sub: "Progress · Tasks · Stats" },
        { label: "Roadmap Builder", sub: "AI-generated paths" },
        { label: "Daily Tasks", sub: "AI-curated learning" },
        { label: "Job Opportunities", sub: "Matched job board" },
        { label: "tRPC API Layer", sub: "Type-safe endpoints" },
        { label: "Drizzle + Neon DB", sub: "PostgreSQL ORM" },
      ],
      tech: ["Next.js", "tRPC", "Drizzle ORM", "Neon", "Inngest", "Better-auth"],
    },
  ];

  // Shared services / cross-cutting
  const sharedY = 575;
  const shared = [
    { label: "Google Gemini AI", sub: "Question gen · Roadmaps · Eval", color: "#d97706", fill: darkMode ? "#451a03" : "#fef3c7", x: 80, w: 210 },
    { label: "Better-auth", sub: "Authentication · Sessions", color: "#6366f1", fill: darkMode ? "#1e1b4b" : "#e0e7ff", x: 310, w: 180 },
    { label: "PostgreSQL (Neon)", sub: "Primary database", color: "#7c3aed", fill: darkMode ? "#3b0764" : "#ede9fe", x: 510, w: 190 },
    { label: "Firebase", sub: "Auth + Firestore", color: "#f59e0b", fill: darkMode ? "#1c0a00" : "#fef3c7", x: 720, w: 155 },
    { label: "Stream.io", sub: "Video · Chat · WebRTC", color: "#059669", fill: darkMode ? "#064e3b" : "#d1fae5", x: 895, w: 155 },
    { label: "Inngest + ngrok", sub: "Events · Webhooks", color: "#0891b2", fill: darkMode ? "#164e63" : "#cffafe", x: 1070, w: 90 },
  ];

  const compH = 44;
  const compGap = 8;

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      width={svgW}
      height={svgH}
      style={{ background: bg, borderRadius: 12, display: "block" }}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      <defs>
        <marker id="ma-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
        <marker id="ma-bidirectional" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto-start-reverse">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
      </defs>

      {/* Title */}
      <text x={svgW / 2} y="30" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>
        SkillGPS — Module Architecture
      </text>
      <text x={svgW / 2} y="50" textAnchor="middle" fontSize="12" fill={labelColor}>
        Three Next.js projects (monorepo) and how they share services and data
      </text>

      {/* Vercel deployment badge */}
      <rect x={svgW / 2 - 100} y="60" width="200" height="28" rx="14"
        fill={darkMode ? "#111827" : "#f0fdf4"} stroke="#16a34a" strokeWidth="1.5" />
      <text x={svgW / 2} y="78" textAnchor="middle" fontSize="12" fontWeight="600" fill="#16a34a">
        ▲ Deployed on Vercel
      </text>

      {/* Module containers */}
      {modules.map((mod) => {
        const headerH = 72;
        return (
          <g key={mod.id}>
            {/* Module frame */}
            <rect x={mod.x} y={mod.y} width={mod.w} height={mod.h} rx="12"
              fill={mod.fill} stroke={mod.color} strokeWidth="2.5" />

            {/* Module header */}
            <rect x={mod.x} y={mod.y} width={mod.w} height={headerH} rx="12"
              fill={darkMode ? mod.darkHeaderBg : mod.color} />
            <rect x={mod.x} y={mod.y + headerH - 12} width={mod.w} height={12}
              fill={darkMode ? mod.darkHeaderBg : mod.color} />
            <text x={mod.x + mod.w / 2} y={mod.y + 28} textAnchor="middle" fontSize="16" fontWeight="800" fill="white">
              {mod.title}
            </text>
            <text x={mod.x + mod.w / 2} y={mod.y + 50} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.85)">
              {mod.sub}
            </text>
            <text x={mod.x + mod.w / 2} y={mod.y + 66} textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.7)">
              Next.js App Router
            </text>

            {/* Component list */}
            {mod.components.map((comp, ci) => {
              const cy = mod.y + headerH + 10 + ci * (compH + compGap);
              return (
                <g key={comp.label}>
                  <rect x={mod.x + 12} y={cy} width={mod.w - 24} height={compH} rx="6"
                    fill={darkMode ? "#1f2937" : "white"} stroke={mod.color} strokeWidth="1" strokeOpacity="0.4" />
                  <text x={mod.x + 26} y={cy + 17} fontSize="12" fontWeight="600"
                    fill={darkMode ? "#e5e7eb" : "#1e293b"}>{comp.label}</text>
                  <text x={mod.x + 26} y={cy + 33} fontSize="10"
                    fill={labelColor}>{comp.sub}</text>
                </g>
              );
            })}

            {/* Tech stack tags */}
            <g>
              {mod.tech.map((t, ti) => {
                const tagX = mod.x + 12 + ti * 58;
                return (
                  <g key={t}>
                    <rect x={tagX} y={mod.y + mod.h - 26} width={52} height={18} rx="9"
                      fill={darkMode ? "#374151" : "white"} stroke={mod.color} strokeWidth="1" />
                    <text x={tagX + 26} y={mod.y + mod.h - 13} textAnchor="middle" fontSize="8" fontWeight="600"
                      fill={mod.color}>{t.split(" ")[0]}</text>
                  </g>
                );
              })}
            </g>
          </g>
        );
      })}

      {/* Inter-module connections */}
      {/* Landing ↔ Interview */}
      <path d={`M ${modules[0].x + modules[0].w} ${modules[0].y + 200} C ${modules[1].x - 20} ${modules[0].y + 200}, ${modules[1].x - 20} ${modules[1].y + 200}, ${modules[1].x} ${modules[1].y + 200}`}
        fill="none" stroke={arrowColor} strokeWidth="2" strokeDasharray="6,3" markerEnd="url(#ma-arrow)" />
      <text x={(modules[0].x + modules[0].w + modules[1].x) / 2} y={modules[0].y + 190} textAnchor="middle" fontSize="10" fill={labelColor}>
        Links to Interview
      </text>

      {/* Interview ↔ Prep Tool */}
      <path d={`M ${modules[1].x + modules[1].w} ${modules[1].y + 200} C ${modules[2].x - 20} ${modules[1].y + 200}, ${modules[2].x - 20} ${modules[2].y + 200}, ${modules[2].x} ${modules[2].y + 200}`}
        fill="none" stroke={arrowColor} strokeWidth="2" strokeDasharray="6,3" markerEnd="url(#ma-arrow)" />
      <text x={(modules[1].x + modules[1].w + modules[2].x) / 2} y={modules[1].y + 190} textAnchor="middle" fontSize="10" fill={labelColor}>
        Shared auth
      </text>

      {/* Shared services section */}
      <rect x="40" y={sharedY - 22} width={svgW - 80} height="26" rx="6"
        fill={darkMode ? "#1f2937" : "#f0fdf4"} stroke={borderColor} />
      <text x={svgW / 2} y={sharedY - 5} textAnchor="middle" fontSize="12" fontWeight="700" fill={titleColor}>
        ↓ SHARED PLATFORM SERVICES (used by all three modules)
      </text>

      {/* Shared service boxes */}
      {shared.map((s) => (
        <g key={s.label}>
          <rect x={s.x} y={sharedY + 10} width={s.w} height={60} rx="8"
            fill={s.fill} stroke={s.color} strokeWidth="1.5" />
          <text x={s.x + s.w / 2} y={sharedY + 32} textAnchor="middle" fontSize="11" fontWeight="700" fill={s.color}>
            {s.label}
          </text>
          <text x={s.x + s.w / 2} y={sharedY + 50} textAnchor="middle" fontSize="9" fill={labelColor}>
            {s.sub}
          </text>
        </g>
      ))}

      {/* Arrows from modules to shared services */}
      {modules.map((mod) => (
        <line key={mod.id}
          x1={mod.x + mod.w / 2} y1={mod.y + mod.h}
          x2={mod.x + mod.w / 2} y2={sharedY + 10}
          stroke={mod.color} strokeWidth="2" strokeDasharray="5,3" markerEnd="url(#ma-arrow)" />
      ))}

      {/* Deployment info footer */}
      <rect x="40" y={svgH - 90} width={svgW - 80} height="80" rx="8"
        fill={darkMode ? "#111827" : "#f8fafc"} stroke={borderColor} strokeWidth="1" />
      <text x="60" y={svgH - 70} fontSize="12" fontWeight="700" fill={titleColor}>Deployment & Sharing</text>
      <text x="60" y={svgH - 52} fontSize="11" fill={labelColor}>
        All three modules are separate Next.js apps deployed independently on Vercel with shared environment variables.
      </text>
      <text x="60" y={svgH - 36} fontSize="11" fill={labelColor}>
        They share the same PostgreSQL database (Neon), Firebase project, and API keys but have isolated codebases for independent deployment.
      </text>
      <text x="60" y={svgH - 20} fontSize="11" fill={labelColor}>
        Cross-module navigation uses standard Next.js Link with full page loads (no shared React state between apps).
      </text>
    </svg>
  );
}
