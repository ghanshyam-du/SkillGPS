"use client";

interface DiagramProps {
  darkMode: boolean;
}

export default function JobMatchingFlow({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";
  const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
  const borderColor = darkMode ? "#374151" : "#e2e8f0";

  const svgW = 1200;

  // Two-column layout: Job Source (left) and User Skills (right) merge into matching engine
  const colL = 140;
  const colR = 800;
  const colMid = 470;
  const boxW = 220;
  const boxH = 60;

  type Block = { x: number; y: number; label: string; sub: string; color: string; fill: string; darkFill: string };

  const jobBlocks: Block[] = [
    { x: colL, y: 90, label: "Job Webhook Received", sub: "ngrok → Inngest event", color: "#dc2626", fill: "#fee2e2", darkFill: "#450a0a" },
    { x: colL, y: 200, label: "Parse Job Listing", sub: "Title, company, description", color: "#dc2626", fill: "#fee2e2", darkFill: "#450a0a" },
    { x: colL, y: 310, label: "Extract Required Skills", sub: "NLP via Gemini AI", color: "#d97706", fill: "#fef3c7", darkFill: "#451a03" },
    { x: colL, y: 420, label: "Normalize Skill Tags", sub: "Standardize skill names", color: "#d97706", fill: "#fef3c7", darkFill: "#451a03" },
  ];

  const userBlocks: Block[] = [
    { x: colR, y: 90, label: "User Skill Profile", sub: "Completed assessments", color: "#3b82f6", fill: "#dbeafe", darkFill: "#1e3a5f" },
    { x: colR, y: 200, label: "Readiness Score", sub: "Overall skill level 0–100", color: "#3b82f6", fill: "#dbeafe", darkFill: "#1e3a5f" },
    { x: colR, y: 310, label: "Completed Roadmaps", sub: "Topics mastered", color: "#6366f1", fill: "#e0e7ff", darkFill: "#1e1b4b" },
    { x: colR, y: 420, label: "Interview Performance", sub: "Historical scores", color: "#6366f1", fill: "#e0e7ff", darkFill: "#1e1b4b" },
  ];

  const matchingSteps: Block[] = [
    { x: colMid, y: 510, label: "🔀 SKILL MATCHING ENGINE", sub: "Inngest Agent — AI-powered", color: "#059669", fill: "#d1fae5", darkFill: "#064e3b" },
    { x: colMid, y: 610, label: "Calculate Match Score", sub: "Required skills ∩ User skills", color: "#059669", fill: "#d1fae5", darkFill: "#064e3b" },
    { x: colMid, y: 710, label: "Identify Skill Gaps", sub: "Missing skills → learning path", color: "#d97706", fill: "#fef3c7", darkFill: "#451a03" },
  ];

  const decisionY = 810;
  const thresholdY = 910;

  const outcomes: Block[] = [
    { x: colL - 20, y: thresholdY + 80, label: "High Match (≥70%)", sub: "Job added to user's feed", color: "#059669", fill: "#d1fae5", darkFill: "#064e3b" },
    { x: colMid - 10, y: thresholdY + 80, label: "Partial Match (40–69%)", sub: "Suggested with gap training", color: "#d97706", fill: "#fef3c7", darkFill: "#451a03" },
    { x: colR - 20, y: thresholdY + 80, label: "Low Match (<40%)", sub: "Saved for future reference", color: "#dc2626", fill: "#fee2e2", darkFill: "#450a0a" },
  ];

  const svgH = thresholdY + 80 + boxH + 130;

  const renderBlock = (b: Block, index?: number) => (
    <g key={b.label}>
      <rect x={b.x} y={b.y} width={boxW} height={boxH} rx="8"
        fill={darkMode ? b.darkFill : b.fill} stroke={b.color} strokeWidth="2" />
      {index !== undefined && (
        <circle cx={b.x + 18} cy={b.y + 18} r="12" fill={b.color} />
      )}
      {index !== undefined && (
        <text x={b.x + 18} y={b.y + 22} textAnchor="middle" fontSize="10" fontWeight="800" fill="white">{index}</text>
      )}
      <text x={b.x + boxW / 2} y={b.y + 22} textAnchor="middle" fontSize="12" fontWeight="700" fill={b.color}>{b.label}</text>
      <text x={b.x + boxW / 2} y={b.y + 42} textAnchor="middle" fontSize="10" fill={labelColor}>{b.sub}</text>
    </g>
  );

  const renderArrowV = (x: number, y1: number, y2: number) => (
    <line key={`${x}-${y1}-${y2}`} x1={x + boxW / 2} y1={y1} x2={x + boxW / 2} y2={y2}
      stroke={arrowColor} strokeWidth="2" markerEnd="url(#jm-arrow)" />
  );

  const notifyY = thresholdY + 80 + boxH + 30;

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      width={svgW}
      height={svgH}
      style={{ background: bg, borderRadius: 12, display: "block" }}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      <defs>
        <marker id="jm-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
        <marker id="jm-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#059669" />
        </marker>
      </defs>

      <text x={svgW / 2} y="32" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>
        SkillGPS — Job Matching Algorithm Flow
      </text>
      <text x={svgW / 2} y="52" textAnchor="middle" fontSize="12" fill={labelColor}>
        How job listings are processed and matched to users using AI-powered skill analysis
      </text>

      {/* Column labels */}
      <rect x={colL - 10} y="68" width={boxW + 20} height="18" rx="4" fill={darkMode ? "#450a0a" : "#fee2e2"} />
      <text x={colL + boxW / 2} y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">JOB DATA PIPELINE</text>
      <rect x={colR - 10} y="68" width={boxW + 20} height="18" rx="4" fill={darkMode ? "#1e3a5f" : "#dbeafe"} />
      <text x={colR + boxW / 2} y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3b82f6">USER PROFILE DATA</text>

      {/* Job pipeline blocks */}
      {jobBlocks.map((b, i) => renderBlock(b, i + 1))}
      {jobBlocks.slice(0, -1).map((b) => renderArrowV(b.x, b.y + boxH, b.y + boxH + 30))}

      {/* User profile blocks */}
      {userBlocks.map((b, i) => renderBlock(b, i + 1))}
      {userBlocks.slice(0, -1).map((b) => renderArrowV(b.x, b.y + boxH, b.y + boxH + 30))}

      {/* Convergence arrows into matching engine */}
      <path d={`M ${colL + boxW / 2} ${jobBlocks[jobBlocks.length - 1].y + boxH} L ${colL + boxW / 2} ${matchingSteps[0].y - 15} L ${colMid + boxW / 2} ${matchingSteps[0].y - 15} L ${colMid + boxW / 2} ${matchingSteps[0].y}`}
        fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#jm-green)" />
      <path d={`M ${colR + boxW / 2} ${userBlocks[userBlocks.length - 1].y + boxH} L ${colR + boxW / 2} ${matchingSteps[0].y - 15} L ${colMid + boxW / 2} ${matchingSteps[0].y - 15}`}
        fill="none" stroke="#059669" strokeWidth="2" />
      <text x={colMid + boxW / 2} y={matchingSteps[0].y - 20} textAnchor="middle" fontSize="10" fill="#059669">Merge & Analyze</text>

      {/* Matching engine block (larger) */}
      <rect x={colMid - 30} y={matchingSteps[0].y} width={boxW + 60} height={70} rx="10"
        fill={darkMode ? "#064e3b" : "#d1fae5"} stroke="#059669" strokeWidth="2.5" />
      <text x={colMid + boxW / 2} y={matchingSteps[0].y + 26} textAnchor="middle" fontSize="14" fontWeight="800" fill="#059669">🔀 SKILL MATCHING ENGINE</text>
      <text x={colMid + boxW / 2} y={matchingSteps[0].y + 46} textAnchor="middle" fontSize="11" fill={labelColor}>Inngest Agent — AI-powered analysis</text>
      <text x={colMid + boxW / 2} y={matchingSteps[0].y + 62} textAnchor="middle" fontSize="10" fill="#059669">Cosine similarity on skill vectors</text>

      {/* Matching steps */}
      {renderArrowV(colMid, matchingSteps[0].y + 70, matchingSteps[1].y)}
      {renderBlock(matchingSteps[1])}
      {renderArrowV(colMid, matchingSteps[1].y + boxH, matchingSteps[2].y)}
      {renderBlock(matchingSteps[2])}
      {renderArrowV(colMid, matchingSteps[2].y + boxH, decisionY)}

      {/* Decision diamond */}
      <polygon
        points={`${colMid + boxW / 2},${decisionY} ${colMid + boxW},${decisionY + 40} ${colMid + boxW / 2},${decisionY + 80} ${colMid},${decisionY + 40}`}
        fill={darkMode ? "#1c2a3a" : "#f0f9ff"} stroke="#38bdf8" strokeWidth="2"
      />
      <text x={colMid + boxW / 2} y={decisionY + 34} textAnchor="middle" fontSize="11" fontWeight="700" fill={darkMode ? "#38bdf8" : "#0284c7"}>Match</text>
      <text x={colMid + boxW / 2} y={decisionY + 52} textAnchor="middle" fontSize="11" fontWeight="700" fill={darkMode ? "#38bdf8" : "#0284c7"}>Score?</text>

      {/* Three outcome paths */}
      {/* High match - left */}
      <path d={`M ${colMid} ${decisionY + 40} L ${outcomes[0].x + boxW / 2} ${decisionY + 40} L ${outcomes[0].x + boxW / 2} ${thresholdY + 80}`}
        fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#jm-green)" />
      <text x={(colMid + outcomes[0].x + boxW / 2) / 2} y={decisionY + 34} fontSize="10" fill="#059669" textAnchor="middle">≥ 70%</text>

      {/* Partial match - center */}
      <line x1={colMid + boxW / 2} y1={decisionY + 80} x2={colMid + boxW / 2} y2={thresholdY + 80}
        stroke="#d97706" strokeWidth="2" markerEnd="url(#jm-arrow)" />
      <text x={colMid + boxW / 2 + 12} y={decisionY + 100} fontSize="10" fill="#d97706">40-69%</text>

      {/* Low match - right */}
      <path d={`M ${colMid + boxW} ${decisionY + 40} L ${outcomes[2].x + boxW / 2} ${decisionY + 40} L ${outcomes[2].x + boxW / 2} ${thresholdY + 80}`}
        fill="none" stroke="#dc2626" strokeWidth="2" markerEnd="url(#jm-arrow)" />
      <text x={(colMid + boxW + outcomes[2].x + boxW / 2) / 2} y={decisionY + 34} fontSize="10" fill="#dc2626" textAnchor="middle">{"< 40%"}</text>

      {/* Outcome blocks */}
      {outcomes.map((b) => renderBlock(b))}

      {/* Notification layer */}
      <rect x="40" y={notifyY} width={svgW - 80} height="60" rx="8"
        fill={darkMode ? "#1f2937" : "#f8fafc"} stroke={borderColor} strokeWidth="1.5" />
      <text x={svgW / 2} y={notifyY + 22} textAnchor="middle" fontSize="13" fontWeight="700" fill={titleColor}>
        📨 Notification & Personalization Layer
      </text>
      <text x={svgW / 2} y={notifyY + 42} textAnchor="middle" fontSize="11" fill={labelColor}>
        Push job alerts · Suggest gap-filling courses · Update job board · Track application status
      </text>

      {outcomes.map((b) => (
        <line key={b.label}
          x1={b.x + boxW / 2} y1={b.y + boxH}
          x2={b.x + boxW / 2} y2={notifyY}
          stroke={arrowColor} strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#jm-arrow)" />
      ))}

      {/* Legend */}
      <rect x="40" y={svgH - 80} width="1120" height="65" rx="8"
        fill={darkMode ? "#111827" : "#f8fafc"} stroke={borderColor} strokeWidth="1" />
      <text x="60" y={svgH - 60} fontSize="12" fontWeight="700" fill={titleColor}>How matching works</text>
      <text x="60" y={svgH - 43} fontSize="11" fill={labelColor}>
        1. Job requirements extracted by Gemini AI  2. User skills loaded from PostgreSQL  3. Cosine similarity between skill vectors computed
      </text>
      <text x="60" y={svgH - 27} fontSize="11" fill={labelColor}>
        4. Score normalized 0–100%  5. Gaps identified → learning suggestions  6. Match above threshold → notification sent
      </text>
    </svg>
  );
}
