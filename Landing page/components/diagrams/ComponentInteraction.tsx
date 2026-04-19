"use client";

interface DiagramProps {
  darkMode: boolean;
}

export default function ComponentInteraction({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";
  const arrowColor = darkMode ? "#4b5563" : "#94a3b8";

  const FE = { fill: darkMode ? "#1e3a5f" : "#dbeafe", stroke: "#3b82f6", text: darkMode ? "#93c5fd" : "#1e40af" };
  const Hook = { fill: darkMode ? "#1e1b4b" : "#e0e7ff", stroke: "#6366f1", text: darkMode ? "#818cf8" : "#3730a3" };
  const API = { fill: darkMode ? "#14532d" : "#dcfce7", stroke: "#16a34a", text: darkMode ? "#86efac" : "#15803d" };
  const DB = { fill: darkMode ? "#3b0764" : "#ede9fe", stroke: "#7c3aed", text: darkMode ? "#c4b5fd" : "#5b21b6" };
  const AI = { fill: darkMode ? "#451a03" : "#fef3c7", stroke: "#d97706", text: darkMode ? "#fcd34d" : "#92400e" };
  const RT = { fill: darkMode ? "#064e3b" : "#d1fae5", stroke: "#059669", text: darkMode ? "#6ee7b7" : "#065f46" };

  type RowItem = { label: string; sub: string; color: typeof FE; w?: number };

  const rows: { title: string; color: string; bgColor: string; darkBgColor: string; items: RowItem[] }[] = [
    {
      title: "BROWSER / CLIENT",
      color: FE.stroke,
      bgColor: "#eff6ff",
      darkBgColor: "#0f172a",
      items: [
        { label: "Landing Page", sub: "Marketing · Jobs · Guide", color: FE },
        { label: "Dashboard UI", sub: "Progress · Roadmap · Tasks", color: FE },
        { label: "Interview UI", sub: "Voice · Chat · Stream.io", color: FE },
        { label: "Job Board", sub: "Search · Filter · Apply", color: FE },
      ],
    },
    {
      title: "REACT HOOKS / STATE",
      color: Hook.stroke,
      bgColor: "#eef2ff",
      darkBgColor: "#1e1b4b",
      items: [
        { label: "useTRPC()", sub: "Type-safe API calls", color: Hook },
        { label: "useAuth()", sub: "Session management", color: Hook },
        { label: "useStream()", sub: "Video / chat state", color: Hook },
        { label: "useProgress()", sub: "Analytics & metrics", color: Hook },
      ],
    },
    {
      title: "tRPC API ROUTES (Next.js API Layer)",
      color: API.stroke,
      bgColor: "#f0fdf4",
      darkBgColor: "#052e16",
      items: [
        { label: "auth.router", sub: "login · register · session", color: API },
        { label: "user.router", sub: "profile · skills · goals", color: API },
        { label: "interview.router", sub: "create · evaluate · report", color: API },
        { label: "jobs.router", sub: "list · filter · match", color: API },
        { label: "tasks.router", sub: "daily · progress · complete", color: API },
      ],
    },
    {
      title: "AI ORCHESTRATION LAYER",
      color: AI.stroke,
      bgColor: "#fffbeb",
      darkBgColor: "#1c0a00",
      items: [
        { label: "Gemini API", sub: "Questions · Roadmaps · Eval", color: AI },
        { label: "Vapi.ai SDK", sub: "Voice session management", color: AI },
        { label: "OpenAI GPT", sub: "Analysis · Scoring", color: AI },
        { label: "Inngest Agent", sub: "Job processing events", color: AI },
      ],
    },
    {
      title: "DATA PERSISTENCE LAYER",
      color: DB.stroke,
      bgColor: "#faf5ff",
      darkBgColor: "#1a0533",
      items: [
        { label: "Drizzle ORM", sub: "Type-safe SQL queries", color: DB },
        { label: "Neon PostgreSQL", sub: "Users · Tasks · Roadmaps", color: DB },
        { label: "Firebase Auth", sub: "Sessions · Tokens · OAuth", color: DB },
        { label: "Firestore", sub: "Real-time user state", color: DB },
      ],
    },
    {
      title: "REAL-TIME / EXTERNAL",
      color: RT.stroke,
      bgColor: "#f0fdf4",
      darkBgColor: "#022c22",
      items: [
        { label: "Stream.io SDK", sub: "WebRTC video · Chat", color: RT },
        { label: "Job APIs", sub: "LinkedIn · Indeed webhooks", color: RT },
        { label: "ngrok tunnel", sub: "Local webhook dev", color: RT },
      ],
    },
  ];

  const rowH = 100;
  const rowPadY = 14;
  const itemW = 190;
  const itemH = 64;
  const startX = 40;
  const svgW = 1200;
  let currentY = 55;

  const renderedRows: React.ReactElement[] = [];

  rows.forEach((row, ri) => {
    const clusterBg = darkMode ? row.darkBgColor : row.bgColor;
    const totalW = svgW - startX * 2;
    const clusterH = rowH;
    const y = currentY;

    renderedRows.push(
      <g key={row.title}>
        <rect x={startX} y={y} width={totalW} height={clusterH} rx="8"
          fill={clusterBg} stroke={row.color} strokeWidth="1.5" />
        <text x={startX + 12} y={y + 18} fontSize="11" fontWeight="700" fill={row.color}>{row.title}</text>

        {row.items.map((item, ii) => {
          const ix = startX + 16 + ii * (itemW + 12);
          const iy = y + 26;
          return (
            <g key={item.label}>
              <rect x={ix} y={iy} width={itemW} height={itemH} rx="6"
                fill={item.color.fill} stroke={item.color.stroke} strokeWidth="1.5" />
              <text x={ix + itemW / 2} y={iy + 24} textAnchor="middle" fontSize="12" fontWeight="700" fill={item.color.text}>{item.label}</text>
              <text x={ix + itemW / 2} y={iy + 42} textAnchor="middle" fontSize="10" fill={labelColor}>{item.sub}</text>
            </g>
          );
        })}

        {/* Arrow down to next row */}
        {ri < rows.length - 1 && (
          <g>
            <line x1={svgW / 2} y1={y + clusterH} x2={svgW / 2} y2={y + clusterH + 16}
              stroke={arrowColor} strokeWidth="2" markerEnd="url(#ci-arrow)" />
          </g>
        )}
      </g>
    );

    currentY += clusterH + 24;
  });

  // Add bidirectional labels on arrows
  const arrowLabels = [
    { y: 55 + rowH + 4, label: "React state updates → API mutations | ← Response data / errors" },
    { y: 55 + (rowH + 24) * 2 - 20, label: "Hook calls router procedures | ← Type-safe responses" },
    { y: 55 + (rowH + 24) * 3 - 20, label: "Router invokes AI SDK | ← Generated content" },
    { y: 55 + (rowH + 24) * 4 - 20, label: "ORM executes queries | ← Typed results" },
    { y: 55 + (rowH + 24) * 5 - 20, label: "Real-time events pushed back ↑ via WebSocket / SSE" },
  ];

  const svgH = currentY + 110;

  return (
    <svg
      viewBox={`0 0 1200 ${svgH}`}
      width="1200"
      height={svgH}
      style={{ background: bg, borderRadius: 12, display: "block" }}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      <defs>
        <marker id="ci-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
      </defs>

      <text x="600" y="30" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>
        SkillGPS — Component Interaction Diagram
      </text>
      <text x="600" y="50" textAnchor="middle" fontSize="12" fill={labelColor}>
        How frontend components, hooks, API routes, AI services, and databases communicate
      </text>

      {renderedRows}

      {arrowLabels.map((a, i) => (
        <text key={i} x="600" y={a.y} textAnchor="middle" fontSize="9" fill={labelColor}>{a.label}</text>
      ))}

      {/* Bidirectional note */}
      <rect x="40" y={svgH - 95} width="1120" height="80" rx="8"
        fill={darkMode ? "#111827" : "#f8fafc"} stroke={darkMode ? "#374151" : "#e2e8f0"} strokeWidth="1" />
      <text x="60" y={svgH - 75} fontSize="12" fontWeight="700" fill={titleColor}>Communication Patterns</text>
      <text x="60" y={svgH - 58} fontSize="11" fill={labelColor}>→ Synchronous: tRPC (HTTP/WebSocket) — fully typed, end-to-end type safety from API to UI</text>
      <text x="60" y={svgH - 42} fontSize="11" fill={labelColor}>⇌ Real-time: Stream.io WebRTC + Firestore listeners — push updates to connected clients</text>
      <text x="60" y={svgH - 26} fontSize="11" fill={labelColor}>⟳ Async: Inngest event-driven workflows — background job processing, retry logic, webhooks</text>
    </svg>
  );
}
