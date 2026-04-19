"use client";

interface DiagramProps {
  darkMode: boolean;
}

export default function SystemArchitecture({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const clusterStroke = darkMode ? "#374151" : "#e2e8f0";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";

  const FE = { fill: darkMode ? "#1e3a5f" : "#dbeafe", stroke: "#3b82f6", text: darkMode ? "#93c5fd" : "#1e40af" };
  const BE = { fill: darkMode ? "#14532d" : "#dcfce7", stroke: "#16a34a", text: darkMode ? "#86efac" : "#15803d" };
  const DB = { fill: darkMode ? "#3b0764" : "#ede9fe", stroke: "#7c3aed", text: darkMode ? "#c4b5fd" : "#5b21b6" };
  const AI = { fill: darkMode ? "#451a03" : "#fef3c7", stroke: "#d97706", text: darkMode ? "#fcd34d" : "#92400e" };
  const RT = { fill: darkMode ? "#064e3b" : "#d1fae5", stroke: "#059669", text: darkMode ? "#6ee7b7" : "#065f46" };
  const EX = { fill: darkMode ? "#450a0a" : "#fee2e2", stroke: "#dc2626", text: darkMode ? "#fca5a5" : "#991b1b" };

  const arrowColor = darkMode ? "#6b7280" : "#94a3b8";

  return (
    <svg viewBox="0 0 1200 760" width="1200" height="760" style={{ background: bg, borderRadius: 12, display: "block" }} fontFamily="system-ui, -apple-system, sans-serif">
      <defs>
        <marker id="sa-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
        <marker id="sa-arrow-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={FE.stroke} />
        </marker>
        <marker id="sa-arrow-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={BE.stroke} />
        </marker>
      </defs>

      {/* Title */}
      <text x="600" y="32" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>SkillGPS — System Architecture Diagram</text>

      {/* FRONTEND CLUSTER */}
      <rect x="40" y="50" width="1120" height="110" rx="10" fill="none" stroke={FE.stroke} strokeWidth="2" strokeDasharray="8 4" />
      <rect x="48" y="44" width="155" height="20" rx="4" fill={FE.fill} />
      <text x="56" y="58" fontSize="11" fontWeight="600" fill={FE.text}>▸ FRONTEND LAYER (Vercel)</text>

      {/* Landing Page */}
      <rect x="70" y="68" width="200" height="70" rx="8" fill={FE.fill} stroke={FE.stroke} strokeWidth="1.5" />
      <text x="170" y="97" textAnchor="middle" fontSize="13" fontWeight="700" fill={FE.text}>Landing Page</text>
      <text x="170" y="115" textAnchor="middle" fontSize="11" fill={labelColor}>Next.js 16 · TailwindCSS</text>

      {/* AI Interview */}
      <rect x="500" y="68" width="200" height="70" rx="8" fill={FE.fill} stroke={FE.stroke} strokeWidth="1.5" />
      <text x="600" y="97" textAnchor="middle" fontSize="13" fontWeight="700" fill={FE.text}>AI Interview</text>
      <text x="600" y="115" textAnchor="middle" fontSize="11" fill={labelColor}>Next.js · Vapi.ai · Stream.io</text>

      {/* Prep Tool */}
      <rect x="930" y="68" width="200" height="70" rx="8" fill={FE.fill} stroke={FE.stroke} strokeWidth="1.5" />
      <text x="1030" y="97" textAnchor="middle" fontSize="13" fontWeight="700" fill={FE.text}>Preparation Tool</text>
      <text x="1030" y="115" textAnchor="middle" fontSize="11" fill={labelColor}>Next.js · tRPC · Drizzle</text>

      {/* Arrows: Frontend → Backend */}
      <line x1="170" y1="138" x2="260" y2="188" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#sa-arrow)" />
      <line x1="600" y1="138" x2="600" y2="188" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#sa-arrow)" />
      <line x1="1030" y1="138" x2="940" y2="188" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#sa-arrow)" />
      <text x="355" y="168" fontSize="10" fill={labelColor}>HTTP/tRPC</text>
      <text x="610" y="168" fontSize="10" fill={labelColor}>tRPC</text>
      <text x="960" y="168" fontSize="10" fill={labelColor}>tRPC</text>

      {/* BACKEND CLUSTER */}
      <rect x="40" y="190" width="1120" height="110" rx="10" fill="none" stroke={BE.stroke} strokeWidth="2" strokeDasharray="8 4" />
      <rect x="48" y="184" width="150" height="20" rx="4" fill={BE.fill} />
      <text x="56" y="198" fontSize="11" fontWeight="600" fill={BE.text}>▸ BACKEND / API LAYER</text>

      {/* tRPC Router */}
      <rect x="70" y="208" width="160" height="70" rx="8" fill={BE.fill} stroke={BE.stroke} strokeWidth="1.5" />
      <text x="150" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill={BE.text}>tRPC Router</text>
      <text x="150" y="255" textAnchor="middle" fontSize="11" fill={labelColor}>Type-safe API calls</text>

      {/* Auth Service */}
      <rect x="260" y="208" width="160" height="70" rx="8" fill={BE.fill} stroke={BE.stroke} strokeWidth="1.5" />
      <text x="340" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill={BE.text}>Auth Service</text>
      <text x="340" y="255" textAnchor="middle" fontSize="11" fill={labelColor}>Better-auth · JWT</text>

      {/* Drizzle ORM */}
      <rect x="450" y="208" width="160" height="70" rx="8" fill={BE.fill} stroke={BE.stroke} strokeWidth="1.5" />
      <text x="530" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill={BE.text}>Drizzle ORM</text>
      <text x="530" y="255" textAnchor="middle" fontSize="11" fill={labelColor}>Type-safe DB queries</text>

      {/* AI Orchestration */}
      <rect x="640" y="208" width="175" height="70" rx="8" fill={BE.fill} stroke={BE.stroke} strokeWidth="1.5" />
      <text x="727" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill={BE.text}>AI Orchestration</text>
      <text x="727" y="255" textAnchor="middle" fontSize="11" fill={labelColor}>Gemini · Vapi · OpenAI</text>

      {/* Inngest */}
      <rect x="845" y="208" width="150" height="70" rx="8" fill={BE.fill} stroke={BE.stroke} strokeWidth="1.5" />
      <text x="920" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill={BE.text}>Inngest</text>
      <text x="920" y="255" textAnchor="middle" fontSize="11" fill={labelColor}>Job processing · Events</text>

      {/* ngrok */}
      <rect x="1025" y="208" width="120" height="70" rx="8" fill={BE.fill} stroke={BE.stroke} strokeWidth="1.5" />
      <text x="1085" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill={BE.text}>ngrok</text>
      <text x="1085" y="255" textAnchor="middle" fontSize="11" fill={labelColor}>Webhook tunnel</text>

      {/* Arrows: Backend → Data/Services */}
      <line x1="150" y1="278" x2="150" y2="338" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#sa-arrow)" />
      <line x1="340" y1="278" x2="340" y2="338" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#sa-arrow)" />
      <line x1="530" y1="278" x2="530" y2="338" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#sa-arrow)" />
      <line x1="727" y1="278" x2="727" y2="338" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#sa-arrow)" />
      <line x1="920" y1="278" x2="920" y2="338" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#sa-arrow)" />
      <line x1="1085" y1="278" x2="1085" y2="338" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#sa-arrow)" />

      {/* DATA CLUSTER */}
      <rect x="40" y="340" width="350" height="120" rx="10" fill="none" stroke={DB.stroke} strokeWidth="2" strokeDasharray="8 4" />
      <rect x="48" y="334" width="130" height="20" rx="4" fill={DB.fill} />
      <text x="56" y="348" fontSize="11" fontWeight="600" fill={DB.text}>▸ DATA LAYER</text>

      <rect x="60" y="358" width="155" height="82" rx="8" fill={DB.fill} stroke={DB.stroke} strokeWidth="1.5" />
      <text x="137" y="393" textAnchor="middle" fontSize="13" fontWeight="700" fill={DB.text}>PostgreSQL</text>
      <text x="137" y="411" textAnchor="middle" fontSize="11" fill={labelColor}>Neon · Drizzle ORM</text>
      <text x="137" y="428" textAnchor="middle" fontSize="10" fill={DB.text}>Users · Tasks · Roadmaps</text>

      <rect x="230" y="358" width="145" height="82" rx="8" fill={DB.fill} stroke={DB.stroke} strokeWidth="1.5" />
      <text x="302" y="393" textAnchor="middle" fontSize="13" fontWeight="700" fill={DB.text}>Firebase</text>
      <text x="302" y="411" textAnchor="middle" fontSize="11" fill={labelColor}>Firestore · Auth</text>
      <text x="302" y="428" textAnchor="middle" fontSize="10" fill={DB.text}>Sessions · User state</text>

      {/* AUTH CLUSTER */}
      <rect x="410" y="340" width="170" height="120" rx="10" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="8 4" />
      <rect x="418" y="334" width="130" height="20" rx="4" fill={darkMode ? "#1e1b4b" : "#e0e7ff"} />
      <text x="426" y="348" fontSize="11" fontWeight="600" fill={darkMode ? "#818cf8" : "#3730a3"}>▸ AUTH SERVICE</text>

      <rect x="425" y="358" width="145" height="82" rx="8" fill={darkMode ? "#1e1b4b" : "#e0e7ff"} stroke="#6366f1" strokeWidth="1.5" />
      <text x="497" y="387" textAnchor="middle" fontSize="13" fontWeight="700" fill={darkMode ? "#818cf8" : "#3730a3"}>Better-auth</text>
      <text x="497" y="405" textAnchor="middle" fontSize="11" fill={labelColor}>OAuth · JWT</text>
      <text x="497" y="423" textAnchor="middle" fontSize="10" fill={darkMode ? "#818cf8" : "#3730a3"}>Sessions · Tokens</text>

      {/* AI SERVICES CLUSTER */}
      <rect x="600" y="340" width="400" height="120" rx="10" fill="none" stroke={AI.stroke} strokeWidth="2" strokeDasharray="8 4" />
      <rect x="608" y="334" width="130" height="20" rx="4" fill={AI.fill} />
      <text x="616" y="348" fontSize="11" fontWeight="600" fill={AI.text}>▸ AI SERVICES</text>

      <rect x="615" y="358" width="115" height="82" rx="8" fill={AI.fill} stroke={AI.stroke} strokeWidth="1.5" />
      <text x="672" y="387" textAnchor="middle" fontSize="12" fontWeight="700" fill={AI.text}>Google Gemini</text>
      <text x="672" y="405" textAnchor="middle" fontSize="11" fill={labelColor}>Questions</text>
      <text x="672" y="422" textAnchor="middle" fontSize="10" fill={AI.text}>Roadmaps · Feedback</text>

      <rect x="745" y="358" width="115" height="82" rx="8" fill={AI.fill} stroke={AI.stroke} strokeWidth="1.5" />
      <text x="802" y="387" textAnchor="middle" fontSize="12" fontWeight="700" fill={AI.text}>Vapi.ai</text>
      <text x="802" y="405" textAnchor="middle" fontSize="11" fill={labelColor}>Voice/Text</text>
      <text x="802" y="422" textAnchor="middle" fontSize="10" fill={AI.text}>Interview agent</text>

      <rect x="875" y="358" width="115" height="82" rx="8" fill={AI.fill} stroke={AI.stroke} strokeWidth="1.5" />
      <text x="932" y="387" textAnchor="middle" fontSize="12" fontWeight="700" fill={AI.text}>OpenAI</text>
      <text x="932" y="405" textAnchor="middle" fontSize="11" fill={labelColor}>GPT</text>
      <text x="932" y="422" textAnchor="middle" fontSize="10" fill={AI.text}>Eval · Analysis</text>

      {/* REAL-TIME CLUSTER */}
      <rect x="1020" y="340" width="140" height="120" rx="10" fill="none" stroke={RT.stroke} strokeWidth="2" strokeDasharray="8 4" />
      <rect x="1028" y="334" width="120" height="20" rx="4" fill={RT.fill} />
      <text x="1036" y="348" fontSize="11" fontWeight="600" fill={RT.text}>▸ REAL-TIME</text>

      <rect x="1035" y="358" width="115" height="82" rx="8" fill={RT.fill} stroke={RT.stroke} strokeWidth="1.5" />
      <text x="1092" y="387" textAnchor="middle" fontSize="12" fontWeight="700" fill={RT.text}>Stream.io</text>
      <text x="1092" y="405" textAnchor="middle" fontSize="11" fill={labelColor}>WebRTC</text>
      <text x="1092" y="422" textAnchor="middle" fontSize="10" fill={RT.text}>Video · Chat · Calls</text>

      {/* EXTERNAL APIs / JOB SOURCES */}
      <rect x="40" y="490" width="560" height="80" rx="10" fill="none" stroke={EX.stroke} strokeWidth="2" strokeDasharray="8 4" />
      <rect x="48" y="484" width="160" height="20" rx="4" fill={EX.fill} />
      <text x="56" y="498" fontSize="11" fontWeight="600" fill={EX.text}>▸ EXTERNAL JOB DATA SOURCES</text>

      <rect x="60" y="508" width="140" height="52" rx="8" fill={EX.fill} stroke={EX.stroke} strokeWidth="1.5" />
      <text x="130" y="530" textAnchor="middle" fontSize="12" fontWeight="700" fill={EX.text}>Job APIs</text>
      <text x="130" y="548" textAnchor="middle" fontSize="11" fill={labelColor}>LinkedIn, Indeed</text>

      <rect x="218" y="508" width="140" height="52" rx="8" fill={EX.fill} stroke={EX.stroke} strokeWidth="1.5" />
      <text x="288" y="530" textAnchor="middle" fontSize="12" fontWeight="700" fill={EX.text}>Webhooks</text>
      <text x="288" y="548" textAnchor="middle" fontSize="11" fill={labelColor}>Real-time alerts</text>

      <rect x="376" y="508" width="210" height="52" rx="8" fill={EX.fill} stroke={EX.stroke} strokeWidth="1.5" />
      <text x="481" y="530" textAnchor="middle" fontSize="12" fontWeight="700" fill={EX.text}>Market Data APIs</text>
      <text x="481" y="548" textAnchor="middle" fontSize="11" fill={labelColor}>Salary, trends, skills</text>

      {/* JOB FLOW arrows */}
      <line x1="130" y1="490" x2="920" y2="278" stroke={arrowColor} strokeWidth="1" strokeDasharray="5,4" markerEnd="url(#sa-arrow)" />

      {/* NOTIFICATION BLOCK */}
      <rect x="620" y="490" width="540" height="80" rx="10" fill={darkMode ? "#1c1917" : "#fafaf9"} stroke={darkMode ? "#57534e" : "#d6d3d1"} strokeWidth="1.5" />
      <text x="890" y="520" textAnchor="middle" fontSize="13" fontWeight="700" fill={darkMode ? "#e7e5e4" : "#292524"}>📨 Notification Service</text>
      <text x="890" y="540" textAnchor="middle" fontSize="11" fill={labelColor}>Job alerts · Interview feedback · Daily reminders · Progress reports</text>
      <text x="890" y="558" textAnchor="middle" fontSize="11" fill={labelColor}>Push · Email · In-app (Inngest workflows)</text>

      {/* Legend */}
      <rect x="40" y="595" width="1120" height="145" rx="8" fill={darkMode ? "#111827" : "#f8fafc"} stroke={clusterStroke} strokeWidth="1" />
      <text x="60" y="618" fontSize="12" fontWeight="700" fill={titleColor}>Legend</text>

      {[
        { x: 60, color: FE, label: "Frontend (Next.js on Vercel)" },
        { x: 310, color: BE, label: "Backend / API Layer" },
        { x: 560, color: DB, label: "Databases (Neon, Firebase)" },
        { x: 810, color: AI, label: "AI Services (Gemini, Vapi, OpenAI)" },
      ].map(({ x, color, label }) => (
        <g key={label}>
          <rect x={x} y="628" width="14" height="14" rx="3" fill={color.fill} stroke={color.stroke} strokeWidth="1.5" />
          <text x={x + 20} y="640" fontSize="11" fill={labelColor}>{label}</text>
        </g>
      ))}

      {[
        { x: 60, color: RT, label: "Real-time (Stream.io)" },
        { x: 310, color: EX, label: "External APIs & Data Sources" },
        { x: 560, fill: darkMode ? "#1e1b4b" : "#e0e7ff", stroke: "#6366f1", text: darkMode ? "#818cf8" : "#3730a3", label: "Auth (Better-auth)" },
      ].map(({ x, color, fill, stroke, text: t, label }) => (
        <g key={label}>
          <rect x={x} y="656" width="14" height="14" rx="3"
            fill={color ? color.fill : fill}
            stroke={color ? color.stroke : stroke}
            strokeWidth="1.5" />
          <text x={x + 20} y="668" fontSize="11" fill={labelColor}>{label}</text>
        </g>
      ))}

      <text x="60" y="700" fontSize="11" fill={labelColor}>━━━━</text>
      <text x="84" y="700" fontSize="11" fill={labelColor}>HTTP / tRPC API calls (synchronous)</text>
      <text x="60" y="718" fontSize="11" fill={labelColor}>╌╌╌╌</text>
      <text x="84" y="718" fontSize="11" fill={labelColor}>Event-driven / async flow (Inngest, webhooks)</text>
      <text x="550" y="700" fontSize="11" fill={labelColor}>Arrows show data flow direction →</text>
      <text x="550" y="718" fontSize="11" fill={labelColor}>Dashed clusters group related services</text>
    </svg>
  );
}
