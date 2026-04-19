"use client";

interface DiagramProps {
  darkMode: boolean;
}

export default function DeploymentArchitecture({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";
  const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
  const borderColor = darkMode ? "#374151" : "#e2e8f0";

  const svgW = 1200;
  const svgH = 760;

  // Internet / User zone
  const userZ = { x: 40, y: 60, w: 220, h: 120, color: "#3b82f6", fill: darkMode ? "#1e3a5f" : "#dbeafe" };

  // CDN layer
  const cdnZ = { x: 320, y: 60, w: 200, h: 120, color: "#6366f1", fill: darkMode ? "#1e1b4b" : "#e0e7ff" };

  // Vercel zone
  const vercelZ = { x: 580, y: 40, w: 580, h: 160, color: "#16a34a", fill: darkMode ? "#052e16" : "#f0fdf4" };
  const vercelApps = [
    { label: "Landing Page", sub: "skillgps.com", x: 600, y: 90, w: 150, h: 85 },
    { label: "AI Interview", sub: "interview.skillgps.com", x: 770, y: 90, w: 160, h: 85 },
    { label: "Prep Tool", sub: "app.skillgps.com", x: 945, y: 90, w: 150, h: 85 },
  ];

  // Database zone
  const dbZ = { x: 40, y: 240, w: 460, h: 180, color: "#7c3aed", fill: darkMode ? "#1a0533" : "#faf5ff" };
  const dbItems = [
    { label: "Neon PostgreSQL", sub: "Primary DB · Serverless", x: 60, y: 285, w: 190, h: 115, color: "#7c3aed" },
    { label: "Firebase", sub: "Auth + Firestore", x: 270, y: 285, w: 200, h: 115, color: "#f59e0b" },
  ];

  // AI Services zone
  const aiZ = { x: 560, y: 240, w: 600, h: 180, color: "#d97706", fill: darkMode ? "#1c0a00" : "#fffbeb" };
  const aiItems = [
    { label: "Google Gemini", sub: "Questions · Roadmaps · Eval", x: 580, y: 285, w: 165, h: 115, color: "#d97706" },
    { label: "Vapi.ai", sub: "Voice sessions", x: 765, y: 285, w: 145, h: 115, color: "#7c3aed" },
    { label: "OpenAI", sub: "GPT models", x: 920, y: 285, w: 140, h: 115, color: "#16a34a" },
    { label: "Stream.io", sub: "WebRTC · Video", x: 1070, y: 285, w: 70, h: 115, color: "#059669" },
  ];

  // Event / Async zone
  const asyncZ = { x: 40, y: 470, w: 460, h: 150, color: "#0891b2", fill: darkMode ? "#0c1a2e" : "#ecfeff" };
  const asyncItems = [
    { label: "Inngest Cloud", sub: "Background jobs · Retry logic", x: 60, y: 510, w: 190, h: 90, color: "#0891b2" },
    { label: "ngrok", sub: "Webhook tunneling (dev)", x: 270, y: 510, w: 200, h: 90, color: "#6366f1" },
  ];

  // Monitoring zone
  const monZ = { x: 560, y: 470, w: 600, h: 150, color: "#78716c", fill: darkMode ? "#1c1917" : "#fafaf9" };
  const monItems = [
    { label: "Vercel Analytics", sub: "Page views · Web vitals", x: 580, y: 510, w: 170, h: 90, color: "#16a34a" },
    { label: "Error Monitoring", sub: "Runtime errors · Logs", x: 768, y: 510, w: 170, h: 90, color: "#dc2626" },
    { label: "Uptime Monitor", sub: "Health checks · Alerts", x: 956, y: 510, w: 180, h: 90, color: "#0891b2" },
  ];

  const renderZone = (z: typeof dbZ, title: string, badge?: string) => (
    <g>
      <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="12"
        fill={z.fill} stroke={z.color} strokeWidth="2" strokeDasharray="8 4" />
      <text x={z.x + 14} y={z.y + 20} fontSize="12" fontWeight="700" fill={z.color}>{title}</text>
      {badge && (
        <g>
          <rect x={z.x + z.w - 90} y={z.y + 8} width="82" height="20" rx="10"
            fill={darkMode ? "#374151" : "white"} stroke={z.color} strokeWidth="1" />
          <text x={z.x + z.w - 49} y={z.y + 21} textAnchor="middle" fontSize="9" fontWeight="600" fill={z.color}>{badge}</text>
        </g>
      )}
    </g>
  );

  const renderItem = (item: { label: string; sub: string; x: number; y: number; w: number; h: number; color: string }, extraLines?: string[]) => (
    <g key={item.label}>
      <rect x={item.x} y={item.y} width={item.w} height={item.h} rx="8"
        fill={darkMode ? "#1f2937" : "white"} stroke={item.color} strokeWidth="1.5" />
      <text x={item.x + item.w / 2} y={item.y + 25} textAnchor="middle" fontSize="12" fontWeight="700" fill={item.color}>
        {item.label}
      </text>
      <text x={item.x + item.w / 2} y={item.y + 43} textAnchor="middle" fontSize="10" fill={labelColor}>
        {item.sub}
      </text>
      {extraLines?.map((line, i) => (
        <text key={i} x={item.x + item.w / 2} y={item.y + 60 + i * 16} textAnchor="middle" fontSize="9" fill={labelColor}>
          {line}
        </text>
      ))}
    </g>
  );

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      width={svgW}
      height={svgH}
      style={{ background: bg, borderRadius: 12, display: "block" }}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      <defs>
        <marker id="dep-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
        <marker id="dep-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
        </marker>
        <marker id="dep-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#16a34a" />
        </marker>
      </defs>

      {/* Title */}
      <text x={svgW / 2} y="28" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>
        SkillGPS — Deployment Architecture
      </text>

      {/* USER / INTERNET ZONE */}
      {renderZone(userZ, "👤 End Users", "Internet")}
      {/* User devices */}
      <rect x="60" y="90" width="85" height="75" rx="6"
        fill={darkMode ? "#1e3a5f" : "white"} stroke="#3b82f6" strokeWidth="1.5" />
      <text x="102" y="115" textAnchor="middle" fontSize="11" fontWeight="600" fill="#3b82f6">💻 Desktop</text>
      <text x="102" y="133" textAnchor="middle" fontSize="9" fill={labelColor}>Browser</text>
      <text x="102" y="148" textAnchor="middle" fontSize="9" fill={labelColor}>HTTPS</text>

      <rect x="165" y="90" width="80" height="75" rx="6"
        fill={darkMode ? "#1e3a5f" : "white"} stroke="#3b82f6" strokeWidth="1.5" />
      <text x="205" y="115" textAnchor="middle" fontSize="11" fontWeight="600" fill="#3b82f6">📱 Mobile</text>
      <text x="205" y="133" textAnchor="middle" fontSize="9" fill={labelColor}>Browser</text>
      <text x="205" y="148" textAnchor="middle" fontSize="9" fill={labelColor}>PWA</text>

      {/* CDN / Edge zone */}
      {renderZone(cdnZ, "🌐 Edge / CDN", "Global")}
      <rect x="340" y="90" width="160" height="75" rx="6"
        fill={darkMode ? "#1e1b4b" : "white"} stroke="#6366f1" strokeWidth="1.5" />
      <text x="420" y="115" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6366f1">Vercel Edge</text>
      <text x="420" y="133" textAnchor="middle" fontSize="9" fill={labelColor}>100+ PoPs worldwide</text>
      <text x="420" y="150" textAnchor="middle" fontSize="9" fill={labelColor}>Static + ISR caching</text>

      {/* Vercel zone */}
      {renderZone(vercelZ, "▲ Vercel Cloud — Serverless Next.js", "Auto-scaling")}
      {vercelApps.map((app) => (
        <g key={app.label}>
          <rect x={app.x} y={app.y} width={app.w} height={app.h} rx="8"
            fill={darkMode ? "#14532d" : "white"} stroke="#16a34a" strokeWidth="1.5" />
          <text x={app.x + app.w / 2} y={app.y + 22} textAnchor="middle" fontSize="11" fontWeight="700" fill="#16a34a">
            {app.label}
          </text>
          <text x={app.x + app.w / 2} y={app.y + 38} textAnchor="middle" fontSize="9" fill={labelColor}>
            {app.sub}
          </text>
          <text x={app.x + app.w / 2} y={app.y + 54} textAnchor="middle" fontSize="9" fill={labelColor}>
            Next.js 16
          </text>
          <text x={app.x + app.w / 2} y={app.y + 70} textAnchor="middle" fontSize="9" fill="#16a34a">
            ✓ Serverless Functions
          </text>
        </g>
      ))}

      {/* Arrows: User → CDN → Vercel */}
      <line x1="260" y1="120" x2="320" y2="120" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#dep-blue)" />
      <text x="290" y="112" textAnchor="middle" fontSize="9" fill="#3b82f6">HTTPS</text>

      <line x1="520" y1="120" x2="580" y2="120" stroke="#6366f1" strokeWidth="2" markerEnd="url(#dep-arrow)" />
      <text x="550" y="112" textAnchor="middle" fontSize="9" fill="#6366f1">Origin</text>

      {/* Database zone */}
      {renderZone(dbZ, "🗄️ Data Persistence Layer", "Managed Cloud")}
      {dbItems.map((item) => renderItem(item, ["Serverless", "Auto-scaling", "Backups"]))}

      {/* AI zone */}
      {renderZone(aiZ, "🤖 AI Services (External APIs)", "3rd Party")}
      {aiItems.map((item) => renderItem(item, ["REST API", "Streaming"]))}

      {/* Async zone */}
      {renderZone(asyncZ, "⚡ Async / Event Processing", "Background")}
      {asyncItems.map((item) => renderItem(item, ["Retry logic", "Cron jobs"]))}

      {/* Monitoring zone */}
      {renderZone(monZ, "📊 Observability & Monitoring", "Ops")}
      {monItems.map((item) => renderItem(item))}

      {/* Arrows: Vercel → DB */}
      <line x1="750" y1="200" x2="350" y2="265" stroke="#7c3aed" strokeWidth="2" strokeDasharray="6,3" markerEnd="url(#dep-arrow)" />
      <text x="560" y="235" textAnchor="middle" fontSize="9" fill="#7c3aed">DB queries (SSL/TLS)</text>

      {/* Vercel → AI */}
      <line x1="870" y1="200" x2="870" y2="240" stroke="#d97706" strokeWidth="2" strokeDasharray="6,3" markerEnd="url(#dep-arrow)" />
      <text x="910" y="225" textAnchor="middle" fontSize="9" fill="#d97706">API calls</text>

      {/* Vercel → Async */}
      <line x1="700" y1="200" x2="250" y2="470" stroke="#0891b2" strokeWidth="2" strokeDasharray="6,3" markerEnd="url(#dep-arrow)" />

      {/* Vercel → Monitoring */}
      <line x1="1000" y1="200" x2="1000" y2="470" stroke="#78716c" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#dep-arrow)" />

      {/* Legend */}
      <rect x="40" y={svgH - 90} width={svgW - 80} height="80" rx="8"
        fill={darkMode ? "#111827" : "#f8fafc"} stroke={borderColor} strokeWidth="1" />
      <text x="60" y={svgH - 70} fontSize="12" fontWeight="700" fill={titleColor}>Deployment Details</text>
      <text x="60" y={svgH - 52} fontSize="11" fill={labelColor}>▲ Vercel: Automatic deployments from GitHub. Zero-downtime. Edge functions. Preview deployments per PR.</text>
      <text x="60" y={svgH - 36} fontSize="11" fill={labelColor}>🔒 Security: HTTPS everywhere · JWT tokens · Row-level security in PostgreSQL · Environment variables in Vercel vault</text>
      <text x="60" y={svgH - 20} fontSize="11" fill={labelColor}>⚡ Performance: ISR (Incremental Static Regeneration) · CDN caching · Serverless function auto-scaling · Connection pooling (Neon)</text>
    </svg>
  );
}
