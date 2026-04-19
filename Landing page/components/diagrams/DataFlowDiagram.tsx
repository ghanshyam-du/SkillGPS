"use client";

interface DiagramProps {
  darkMode: boolean;
}

export default function DataFlowDiagram({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";
  const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
  const borderColor = darkMode ? "#374151" : "#e2e8f0";

  const svgW = 1200;
  const svgH = 780;

  // Color scheme
  const FE = { fill: darkMode ? "#1e3a5f" : "#dbeafe", stroke: "#3b82f6", text: darkMode ? "#93c5fd" : "#1e40af" };
  const BE = { fill: darkMode ? "#14532d" : "#dcfce7", stroke: "#16a34a", text: darkMode ? "#86efac" : "#15803d" };
  const DB = { fill: darkMode ? "#3b0764" : "#ede9fe", stroke: "#7c3aed", text: darkMode ? "#c4b5fd" : "#5b21b6" };
  const RT = { fill: darkMode ? "#064e3b" : "#d1fae5", stroke: "#059669", text: darkMode ? "#6ee7b7" : "#065f46" };
  const EV = { fill: darkMode ? "#451a03" : "#fef3c7", stroke: "#d97706", text: darkMode ? "#fcd34d" : "#92400e" };
  const WS = { fill: darkMode ? "#1c1917" : "#f5f5f4", stroke: "#78716c", text: darkMode ? "#d6d3d1" : "#44403c" };

  // Node definitions
  type Node = { id: string; x: number; y: number; w: number; h: number; label: string; sub: string; color: typeof FE };

  const nodes: Node[] = [
    // Browser
    { id: "browser", x: 40, y: 60, w: 160, h: 60, label: "Browser / Client", sub: "React 19 + Hooks", color: FE },

    // tRPC
    { id: "trpc", x: 280, y: 60, w: 160, h: 60, label: "tRPC Router", sub: "HTTP / WS transport", color: BE },

    // Auth
    { id: "auth", x: 520, y: 60, w: 160, h: 60, label: "Auth Service", sub: "Better-auth + JWT", color: { fill: darkMode ? "#1e1b4b" : "#e0e7ff", stroke: "#6366f1", text: darkMode ? "#818cf8" : "#3730a3" } },

    // DB
    { id: "db", x: 760, y: 60, w: 180, h: 60, label: "PostgreSQL (Neon)", sub: "Drizzle ORM", color: DB },

    // Firebase
    { id: "firebase", x: 1000, y: 60, w: 160, h: 60, label: "Firebase", sub: "Auth + Firestore", color: { fill: darkMode ? "#1c1917" : "#fef3c7", stroke: "#f59e0b", text: darkMode ? "#fcd34d" : "#92400e" } },

    // AI
    { id: "ai", x: 280, y: 220, w: 160, h: 60, label: "AI Orchestration", sub: "Gemini + Vapi + OpenAI", color: EV },

    // Stream.io
    { id: "stream", x: 520, y: 220, w: 160, h: 60, label: "Stream.io", sub: "WebRTC + Chat", color: RT },

    // Inngest
    { id: "inngest", x: 760, y: 220, w: 160, h: 60, label: "Inngest", sub: "Event queue", color: EV },

    // ngrok/webhook
    { id: "webhook", x: 1000, y: 220, w: 160, h: 60, label: "Webhook Source", sub: "ngrok + Job APIs", color: WS },

    // Notification
    { id: "notify", x: 40, y: 380, w: 200, h: 60, label: "Notification Layer", sub: "Push + Email + In-app", color: BE },

    // State store
    { id: "state", x: 310, y: 380, w: 200, h: 60, label: "Client State", sub: "React Query + tRPC cache", color: FE },

    // Dashboard
    { id: "dashboard", x: 580, y: 380, w: 200, h: 60, label: "Dashboard UI", sub: "Real-time updates", color: FE },

    // Analytics
    { id: "analytics", x: 850, y: 380, w: 200, h: 60, label: "Analytics Engine", sub: "Progress + Insights", color: EV },
  ];

  // Event flows (label, from, to, color, dashed)
  type Flow = { from: string; to: string; label: string; color: string; dashed?: boolean; bidirectional?: boolean };

  const flows: Flow[] = [
    { from: "browser", to: "trpc", label: "API request", color: "#3b82f6" },
    { from: "trpc", to: "browser", label: "typed response", color: "#3b82f6", dashed: true },
    { from: "trpc", to: "auth", label: "verify token", color: "#6366f1" },
    { from: "trpc", to: "db", label: "DB query", color: "#7c3aed" },
    { from: "db", to: "trpc", label: "result set", color: "#7c3aed", dashed: true },
    { from: "trpc", to: "ai", label: "AI request", color: "#d97706" },
    { from: "ai", to: "trpc", label: "AI response", color: "#d97706", dashed: true },
    { from: "trpc", to: "stream", label: "init session", color: "#059669" },
    { from: "webhook", to: "inngest", label: "job event", color: "#d97706" },
    { from: "inngest", to: "db", label: "write job", color: "#7c3aed" },
    { from: "inngest", to: "notify", label: "send alert", color: "#16a34a" },
    { from: "stream", to: "dashboard", label: "WS push", color: "#059669" },
    { from: "db", to: "analytics", label: "metrics query", color: "#d97706" },
    { from: "analytics", to: "dashboard", label: "analytics data", color: "#d97706", dashed: true },
    { from: "notify", to: "browser", label: "notification", color: "#16a34a" },
    { from: "state", to: "dashboard", label: "sync state", color: "#3b82f6" },
    { from: "auth", to: "firebase", label: "session sync", color: "#f59e0b" },
  ];

  const getNodeCenter = (nodeId: string) => {
    const n = nodes.find((nd) => nd.id === nodeId);
    if (!n) return { x: 0, y: 0 };
    return { x: n.x + n.w / 2, y: n.y + n.h / 2 };
  };

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      width={svgW}
      height={svgH}
      style={{ background: bg, borderRadius: 12, display: "block" }}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      <defs>
        <marker id="df-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
        <marker id="df-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
        </marker>
        <marker id="df-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#059669" />
        </marker>
        <marker id="df-amber" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#d97706" />
        </marker>
        <marker id="df-purple" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#7c3aed" />
        </marker>
      </defs>

      {/* Title */}
      <text x={svgW / 2} y="30" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>
        SkillGPS — Real-time Data Flow Diagram
      </text>
      <text x={svgW / 2} y="50" textAnchor="middle" fontSize="12" fill={labelColor}>
        WebSocket events, API calls, and data propagation across the SkillGPS platform
      </text>

      {/* Layer labels */}
      <text x="20" y="80" fontSize="11" fontWeight="600" fill={labelColor}>LAYER 1: CORE SERVICES</text>
      <text x="20" y="240" fontSize="11" fontWeight="600" fill={labelColor}>LAYER 2: INTEGRATION</text>
      <text x="20" y="400" fontSize="11" fontWeight="600" fill={labelColor}>LAYER 3: PRESENTATION</text>

      {/* Render flow arrows (below nodes) */}
      {[
        { from: "browser", to: "trpc", offset: -8, color: "#3b82f6", label: "1. API Request (HTTP/WS)", dashed: false },
        { from: "trpc", to: "browser", offset: 8, color: "#3b82f6", label: "← response", dashed: true },
      ].map(({ from, to, offset, color, label, dashed }) => {
        const a = getNodeCenter(from);
        const b = getNodeCenter(to);
        return (
          <g key={`${from}-${to}-${label}`}>
            <line
              x1={a.x} y1={a.y + offset} x2={b.x} y2={b.y + offset}
              stroke={color} strokeWidth="2"
              strokeDasharray={dashed ? "5,3" : undefined}
              markerEnd="url(#df-blue)"
            />
            <text x={(a.x + b.x) / 2} y={a.y + offset - 5} textAnchor="middle" fontSize="9" fill={color}>{label}</text>
          </g>
        );
      })}

      {/* Nodes */}
      {nodes.map((n) => (
        <g key={n.id}>
          <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="8"
            fill={n.color.fill} stroke={n.color.stroke} strokeWidth="2" />
          <text x={n.x + n.w / 2} y={n.y + 24} textAnchor="middle" fontSize="12" fontWeight="700" fill={n.color.text}>
            {n.label}
          </text>
          <text x={n.x + n.w / 2} y={n.y + 42} textAnchor="middle" fontSize="10" fill={labelColor}>
            {n.sub}
          </text>
        </g>
      ))}

      {/* Key flow annotations */}
      {[
        { x: 160, y: 100, text: "① REST/WS calls", color: "#3b82f6" },
        { x: 360, y: 100, text: "② Auth check", color: "#6366f1" },
        { x: 600, y: 100, text: "③ DB read/write", color: "#7c3aed" },
        { x: 840, y: 100, text: "④ Firebase sync", color: "#f59e0b" },
        { x: 210, y: 260, text: "⑤ AI queries", color: "#d97706" },
        { x: 450, y: 260, text: "⑥ Video/chat WS", color: "#059669" },
        { x: 700, y: 260, text: "⑦ Job events", color: "#d97706" },
        { x: 940, y: 260, text: "⑧ Webhook in", color: "#78716c" },
      ].map(({ x, y, text, color }) => (
        <text key={text} x={x} y={y} textAnchor="middle" fontSize="10" fill={color} opacity="0.9">{text}</text>
      ))}

      {/* Vertical connectors between layers */}
      {[
        { x: 120, y1: 120, y2: 220, color: "#3b82f6" },
        { x: 360, y1: 120, y2: 220, color: "#d97706" },
        { x: 600, y1: 120, y2: 220, color: "#059669" },
        { x: 840, y1: 120, y2: 220, color: "#d97706" },
        { x: 1080, y1: 120, y2: 220, color: "#f59e0b" },
      ].map(({ x, y1, y2, color }) => (
        <line key={`${x}-${y1}`} x1={x} y1={y1} x2={x} y2={y2}
          stroke={color} strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#df-arrow)" />
      ))}

      {/* Layer 2 to Layer 3 connectors */}
      {[
        { x: 140, y1: 280, y2: 380, color: "#16a34a" },
        { x: 410, y1: 280, y2: 380, color: "#3b82f6" },
        { x: 600, y1: 280, y2: 380, color: "#059669" },
        { x: 950, y1: 280, y2: 380, color: "#d97706" },
      ].map(({ x, y1, y2, color }) => (
        <line key={`${x}-${y1}`} x1={x} y1={y1} x2={x} y2={y2}
          stroke={color} strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#df-arrow)" />
      ))}

      {/* WebSocket real-time section */}
      <rect x="40" y="480" width="1120" height="120" rx="10"
        fill={darkMode ? "#0a1628" : "#eff6ff"} stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6,3" />
      <text x="60" y="502" fontSize="12" fontWeight="700" fill="#3b82f6">⚡ Real-time WebSocket Event Flow</text>
      <text x="60" y="522" fontSize="11" fill={labelColor}>
        1. Student submits interview answer → tRPC mutation fired
      </text>
      <text x="60" y="540" fontSize="11" fill={labelColor}>
        2. AI evaluates response → score computed → DB updated (PostgreSQL)
      </text>
      <text x="60" y="558" fontSize="11" fill={labelColor}>
        3. Inngest event triggered → notification sent → dashboard refreshed via React Query invalidation
      </text>
      <text x="60" y="576" fontSize="11" fill={labelColor}>
        4. Stream.io WebSocket pushes UI update to all connected sessions in real-time ({"<"} 100ms latency)
      </text>
      <text x="60" y="594" fontSize="11" fill={labelColor}>
        5. Firestore listener on client → instant job-match notification displayed without page reload
      </text>

      {/* Legend */}
      <rect x="40" y="620" width="1120" height="130" rx="8"
        fill={darkMode ? "#111827" : "#f8fafc"} stroke={borderColor} strokeWidth="1" />
      <text x="60" y="640" fontSize="12" fontWeight="700" fill={titleColor}>Data Flow Legend</text>

      {[
        { x: 60, color: "#3b82f6", label: "Frontend ↔ tRPC (synchronous HTTP/WS)" },
        { x: 380, color: "#7c3aed", label: "Database read/write (Drizzle ORM)" },
        { x: 700, color: "#059669", label: "Real-time WebRTC (Stream.io)" },
        { x: 60, color: "#d97706", label: "AI service calls (Gemini, Vapi, OpenAI)" },
        { x: 380, color: "#6366f1", label: "Authentication (Better-auth + Firebase)" },
        { x: 700, color: "#16a34a", label: "Event-driven (Inngest job processing)" },
      ].map(({ x, color, label }, i) => {
        const rowY = 652 + Math.floor(i / 3) * 26;
        return (
          <g key={label}>
            <rect x={x} y={rowY + 4} width="14" height="14" rx="3" fill={color} />
            <text x={x + 20} y={rowY + 15} fontSize="11" fill={labelColor}>{label}</text>
          </g>
        );
      })}

      <text x="60" y="720" fontSize="11" fill={labelColor}>━━━ Solid arrows = synchronous request/response</text>
      <text x="60" y="735" fontSize="11" fill={labelColor}>╌╌╌ Dashed arrows = async events / push updates</text>
      <text x="500" y="720" fontSize="11" fill={labelColor}>Numbered circles ① ② ③ = event sequence order</text>
      <text x="500" y="735" fontSize="11" fill={labelColor}>All data flows secured via JWT auth middleware</text>
    </svg>
  );
}
