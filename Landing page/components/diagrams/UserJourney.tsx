"use client";

interface DiagramProps {
  darkMode: boolean;
}

const STEPS = [
  { id: 1, label: "Discovery", sub: "Landing Page · Marketing", color: "#3b82f6", bg: "#dbeafe", darkBg: "#1e3a5f" },
  { id: 2, label: "Sign Up / Login", sub: "Better-auth · OAuth 2.0", color: "#6366f1", bg: "#e0e7ff", darkBg: "#1e1b4b" },
  { id: 3, label: "Profile Setup", sub: "Career goal · Skills · Experience", color: "#0891b2", bg: "#cffafe", darkBg: "#164e63" },
  { id: 4, label: "Skill Assessment", sub: "AI evaluates baseline · Readiness score", color: "#d97706", bg: "#fef3c7", darkBg: "#451a03" },
  { id: 5, label: "AI Roadmap Generation", sub: "Gemini creates personalized learning plan", color: "#9333ea", bg: "#f3e8ff", darkBg: "#3b0764" },
  { id: 6, label: "Main Dashboard", sub: "Progress · Tasks · Opportunities · Analytics", color: "#0E3B2F", bg: "#dcfce7", darkBg: "#14532d" },
];

const BRANCHES = [
  {
    id: "A",
    label: "Daily Learning",
    color: "#059669",
    bg: "#d1fae5",
    darkBg: "#064e3b",
    steps: ["Browse Learning Modules", "Complete AI-guided Tasks", "Take Quizzes & Assessments", "Get Instant AI Feedback", "Track Topic Mastery"],
  },
  {
    id: "B",
    label: "Mock Interview Prep",
    color: "#dc2626",
    bg: "#fee2e2",
    darkBg: "#450a0a",
    steps: ["Select Role / Domain", "AI Generates Questions", "Voice/Text via Vapi.ai", "Real-time Evaluation", "Detailed Report Generated"],
  },
  {
    id: "C",
    label: "Job Opportunity",
    color: "#d97706",
    bg: "#fef3c7",
    darkBg: "#451a03",
    steps: ["View Live Job Feed", "Filter by Skills Match", "Check Readiness Score", "Save / Apply to Jobs", "Get Interview Tips"],
  },
];

export default function UserJourney({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";
  const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
  const borderColor = darkMode ? "#374151" : "#e2e8f0";

  const mainX = 600;
  const stepW = 320;
  const stepH = 68;
  const topY = 55;
  const gap = 90;

  const branchY = topY + STEPS.length * gap + 20;
  const branchW = 310;
  const branchH = 52;
  const branchStepH = 44;
  const branchGap = 52;
  const branchXs = [100, 450, 800];

  const endY = branchY + BRANCHES[0].steps.length * branchGap + 80;

  return (
    <svg
      viewBox={`0 0 1200 ${endY + 120}`}
      width="1200"
      height={endY + 120}
      style={{ background: bg, borderRadius: 12, display: "block" }}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      <defs>
        <marker id="uj-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
        <marker id="uj-arrow-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#059669" />
        </marker>
        <marker id="uj-arrow-red" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#dc2626" />
        </marker>
        <marker id="uj-arrow-amber" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#d97706" />
        </marker>
      </defs>

      <text x="600" y="30" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>
        SkillGPS — User Journey Flowchart
      </text>

      {/* START */}
      <ellipse cx={mainX} cy={topY - 5} rx="60" ry="22" fill="#0E3B2F" />
      <text x={mainX} y={topY - 1} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="700" fill="white">START</text>

      {/* Main vertical flow steps */}
      {STEPS.map((step, i) => {
        const y = topY + 30 + i * gap;
        const fillColor = darkMode ? step.darkBg : step.bg;
        const prevCy = i === 0 ? topY + 17 : topY + 30 + (i - 1) * gap + stepH / 2;
        return (
          <g key={step.id}>
            {i === 0 && (
              <line x1={mainX} y1={topY + 17} x2={mainX} y2={y} stroke={arrowColor} strokeWidth="2" markerEnd="url(#uj-arrow)" />
            )}
            {i > 0 && (
              <line x1={mainX} y1={topY + 30 + (i - 1) * gap + stepH} x2={mainX} y2={y} stroke={arrowColor} strokeWidth="2" markerEnd="url(#uj-arrow)" />
            )}
            <rect x={mainX - stepW / 2} y={y} width={stepW} height={stepH} rx="10" fill={fillColor} stroke={step.color} strokeWidth="2" />
            <text x={mainX} y={y + 24} textAnchor="middle" fontSize="14" fontWeight="700" fill={step.color}>
              {step.id}. {step.label}
            </text>
            <text x={mainX} y={y + 44} textAnchor="middle" fontSize="11" fill={labelColor}>{step.sub}</text>
          </g>
        );
      })}

      {/* Decision diamond */}
      {(() => {
        const lastStepY = topY + 30 + (STEPS.length - 1) * gap + stepH;
        const dY = lastStepY + 25;
        const dX = mainX;
        const dW = 160;
        const dH = 48;
        return (
          <g>
            <line x1={mainX} y1={lastStepY} x2={mainX} y2={dY} stroke={arrowColor} strokeWidth="2" markerEnd="url(#uj-arrow)" />
            <polygon
              points={`${dX},${dY} ${dX + dW / 2},${dY + dH / 2} ${dX},${dY + dH} ${dX - dW / 2},${dY + dH / 2}`}
              fill={darkMode ? "#1c2a3a" : "#f0f9ff"}
              stroke="#38bdf8"
              strokeWidth="2"
            />
            <text x={dX} y={dY + dH / 2 + 1} textAnchor="middle" dominantBaseline="middle" fontSize="12" fontWeight="600" fill={darkMode ? "#38bdf8" : "#0284c7"}>
              User chooses...
            </text>
          </g>
        );
      })()}

      {/* Branch connectors */}
      {BRANCHES.map((branch, bi) => {
        const decisionBaseY = topY + 30 + (STEPS.length - 1) * gap + stepH + 25 + 24;
        const bx = branchXs[bi] + branchW / 2;
        const headerY = decisionBaseY + 40;
        const arrowMarker = bi === 0 ? "url(#uj-arrow-blue)" : bi === 1 ? "url(#uj-arrow-red)" : "url(#uj-arrow-amber)";

        return (
          <g key={branch.id}>
            {/* Line from diamond to branch column */}
            <line
              x1={mainX}
              y1={decisionBaseY + 16}
              x2={bx}
              y2={decisionBaseY + 16}
              stroke={branch.color}
              strokeWidth="1.5"
              strokeDasharray="5,3"
            />
            <line
              x1={bx}
              y1={decisionBaseY + 16}
              x2={bx}
              y2={headerY}
              stroke={branch.color}
              strokeWidth="1.5"
              markerEnd={arrowMarker}
            />

            {/* Branch header */}
            <rect x={branchXs[bi]} y={headerY} width={branchW} height={50} rx="8" fill={darkMode ? branch.darkBg : branch.bg} stroke={branch.color} strokeWidth="2" />
            <text x={bx} y={headerY + 20} textAnchor="middle" fontSize="13" fontWeight="700" fill={branch.color}>Path {branch.id}: {branch.label}</text>
            <text x={bx} y={headerY + 38} textAnchor="middle" fontSize="10" fill={labelColor}>↓ Sequential steps</text>

            {/* Branch steps */}
            {branch.steps.map((s, si) => {
              const sy = headerY + 50 + si * branchGap + 8;
              return (
                <g key={s}>
                  <line x1={bx} y1={sy - 8} x2={bx} y2={sy} stroke={branch.color} strokeWidth="1.5" markerEnd={arrowMarker} />
                  <rect x={branchXs[bi] + 10} y={sy} width={branchW - 20} height={branchStepH} rx="6" fill={darkMode ? "#1f2937" : "#f8fafc"} stroke={branch.color} strokeWidth="1" />
                  <text x={bx} y={sy + branchStepH / 2 + 1} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill={darkMode ? "#e5e7eb" : "#1e293b"}>{si + 1}. {s}</text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Convergence: Analytics Block */}
      {(() => {
        const lastBranchY = topY + 30 + (STEPS.length - 1) * gap + stepH + 25 + 24 + 40 + 50 + BRANCHES[0].steps.length * branchGap + 8 + branchStepH + 16;
        const analyticsY = lastBranchY + 20;
        return (
          <g>
            {branchXs.map((bx, bi) => {
              const endStepY = topY + 30 + (STEPS.length - 1) * gap + stepH + 25 + 24 + 40 + 50 + (BRANCHES[0].steps.length - 1) * branchGap + 8 + branchStepH;
              return (
                <g key={bi}>
                  <line x1={bx + branchW / 2} y1={endStepY} x2={bx + branchW / 2} y2={analyticsY + 15} stroke={BRANCHES[bi].color} strokeWidth="1" strokeDasharray="4,3" />
                  <line x1={bx + branchW / 2} y1={analyticsY + 15} x2={mainX} y2={analyticsY + 15} stroke={arrowColor} strokeWidth="1" strokeDasharray="4,3" />
                </g>
              );
            })}
            <line x1={mainX} y1={analyticsY + 15} x2={mainX} y2={analyticsY + 20} stroke={arrowColor} strokeWidth="2" markerEnd="url(#uj-arrow)" />
            <rect x={mainX - 200} y={analyticsY + 20} width="400" height="60" rx="10" fill={darkMode ? "#14532d" : "#dcfce7"} stroke="#16a34a" strokeWidth="2" />
            <text x={mainX} y={analyticsY + 45} textAnchor="middle" fontSize="14" fontWeight="700" fill={darkMode ? "#86efac" : "#15803d"}>📊 Progress Analytics & Feedback</text>
            <text x={mainX} y={analyticsY + 62} textAnchor="middle" fontSize="11" fill={labelColor}>Skill gaps · Recommendations · Readiness score</text>

            <line x1={mainX} y1={analyticsY + 80} x2={mainX} y2={analyticsY + 110} stroke={arrowColor} strokeWidth="2" markerEnd="url(#uj-arrow)" />
            <ellipse cx={mainX} cy={analyticsY + 125} rx="80" ry="22" fill="#0E3B2F" />
            <text x={mainX} y={analyticsY + 129} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="700" fill="white">🎯 JOB PLACEMENT</text>
          </g>
        );
      })()}

      {/* Legend */}
      <rect x="20" y={endY + 10} width="1160" height="90" rx="8" fill={darkMode ? "#111827" : "#f8fafc"} stroke={borderColor} strokeWidth="1" />
      <text x="40" y={endY + 30} fontSize="12" fontWeight="700" fill={titleColor}>Legend</text>
      {[
        { x: 40, fill: darkMode ? "#1e3a5f" : "#dbeafe", stroke: "#3b82f6", label: "User interaction / choice" },
        { x: 320, fill: darkMode ? "#1e1b4b" : "#e0e7ff", stroke: "#6366f1", label: "Authentication / Security" },
        { x: 600, fill: darkMode ? "#451a03" : "#fef3c7", stroke: "#d97706", label: "AI-powered steps" },
        { x: 880, fill: darkMode ? "#14532d" : "#dcfce7", stroke: "#16a34a", label: "Outcome / Analytics" },
      ].map(({ x, fill, stroke, label }) => (
        <g key={label}>
          <rect x={x} y={endY + 42} width="14" height="14" rx="3" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <text x={x + 20} y={endY + 54} fontSize="11" fill={labelColor}>{label}</text>
        </g>
      ))}
      <text x="40" y={endY + 80} fontSize="11" fill={labelColor}>↓ Vertical arrows = sequential flow   ╌╌╌ Dashed = optional / async   ◇ Diamond = decision point</text>
    </svg>
  );
}
