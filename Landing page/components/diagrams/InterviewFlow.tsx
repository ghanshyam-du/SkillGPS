"use client";

interface DiagramProps {
  darkMode: boolean;
}

type Step = {
  label: string;
  sub: string;
  color: string;
  fill: string;
  darkFill: string;
  shape?: "diamond" | "rect" | "oval";
  actor?: string;
};

export default function InterviewFlow({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";
  const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
  const borderColor = darkMode ? "#374151" : "#e2e8f0";

  const steps: Step[] = [
    { label: "User Selects Interview", sub: "Choose role, difficulty, domain", color: "#3b82f6", fill: "#dbeafe", darkFill: "#1e3a5f", actor: "Student" },
    { label: "System Initializes Session", sub: "Create interview record in DB", color: "#16a34a", fill: "#dcfce7", darkFill: "#14532d", actor: "Backend" },
    { label: "Gemini AI Generates Questions", sub: "10-15 role-specific Q&As prepared", color: "#d97706", fill: "#fef3c7", darkFill: "#451a03", actor: "Gemini AI" },
    { label: "Vapi.ai Voice Session Starts", sub: "WebRTC connection established", color: "#7c3aed", fill: "#ede9fe", darkFill: "#3b0764", actor: "Vapi.ai" },
    { label: "Interview in Progress", sub: "AI asks questions, student responds", color: "#dc2626", fill: "#fee2e2", darkFill: "#450a0a", actor: "Student + AI" },
    { label: "Evaluate Response", sub: "Technical accuracy, clarity, confidence", color: "#d97706", fill: "#fef3c7", darkFill: "#451a03", actor: "Gemini AI", shape: "diamond" as const },
    { label: "Partial Score Computed", sub: "Per-question scoring with feedback", color: "#059669", fill: "#d1fae5", darkFill: "#064e3b", actor: "Backend" },
    { label: "More Questions?", sub: "Loop until all questions answered", color: "#6366f1", fill: "#e0e7ff", darkFill: "#1e1b4b", shape: "diamond" as const, actor: "System" },
    { label: "Generate Full Report", sub: "Aggregate scores, write detailed feedback", color: "#d97706", fill: "#fef3c7", darkFill: "#451a03", actor: "Gemini AI" },
    { label: "Store Results in Database", sub: "Save interview, scores, transcript", color: "#16a34a", fill: "#dcfce7", darkFill: "#14532d", actor: "Backend" },
    { label: "Update User Dashboard", sub: "Analytics, progress, recommendations", color: "#3b82f6", fill: "#dbeafe", darkFill: "#1e3a5f", actor: "Frontend" },
    { label: "Send Feedback to Student", sub: "Strengths, improvements, next steps", color: "#059669", fill: "#d1fae5", darkFill: "#064e3b", actor: "Student" },
  ];

  const svgW = 1200;
  const stepW = 360;
  const stepH = 68;
  const diamondH = 55;
  const gap = 18;
  const leftX = 140; // actor column
  const mainX = 600;
  const topY = 70;

  const getStepH = (s: Step) => s.shape === "diamond" ? diamondH : stepH;
  const totalStepsH = steps.reduce((acc, s) => acc + getStepH(s) + gap, 0);
  const svgH = topY + totalStepsH + 140;

  let currentY = topY;
  const positions: number[] = [];
  steps.forEach((s) => {
    positions.push(currentY);
    currentY += getStepH(s) + gap;
  });

  // Unique actors for the actor column
  const actors = ["Student", "Backend", "Gemini AI", "Vapi.ai", "Frontend", "System", "Student + AI"];
  const actorColors: Record<string, string> = {
    Student: "#3b82f6",
    Backend: "#16a34a",
    "Gemini AI": "#d97706",
    "Vapi.ai": "#7c3aed",
    Frontend: "#3b82f6",
    System: "#6366f1",
    "Student + AI": "#dc2626",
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
        <marker id="if-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
        <marker id="if-arrow-back" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#059669" />
        </marker>
      </defs>

      {/* Title */}
      <text x={svgW / 2} y="32" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>
        SkillGPS — Mock Interview Process Flow
      </text>
      <text x={svgW / 2} y="52" textAnchor="middle" fontSize="12" fill={labelColor}>
        Step-by-step interview preparation and evaluation pipeline
      </text>

      {/* Actor header column */}
      <rect x="20" y="60" width="115" height={svgH - 140} rx="6"
        fill={darkMode ? "#111827" : "#f8fafc"} stroke={borderColor} strokeWidth="1" />
      <text x="77" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill={titleColor}>ACTOR</text>

      {/* Steps */}
      {steps.map((step, i) => {
        const y = positions[i];
        const fillColor = darkMode ? step.darkFill : step.fill;
        const prevY = i > 0 ? positions[i - 1] + getStepH(steps[i - 1]) : topY - 16;

        const isLoop = i === 7; // "More Questions?"
        const isLoopBack = i === 6;

        return (
          <g key={step.label}>
            {/* Vertical connector */}
            {i > 0 && !isLoop && (
              <line
                x1={mainX}
                y1={positions[i - 1] + getStepH(steps[i - 1])}
                x2={mainX}
                y2={y}
                stroke={arrowColor}
                strokeWidth="2"
                markerEnd="url(#if-arrow)"
              />
            )}

            {/* Actor indicator */}
            {step.actor && (
              <g>
                <rect x="26" y={y} width="103" height={getStepH(step)} rx="5"
                  fill={darkMode ? "#1f2937" : "#ffffff"} stroke={actorColors[step.actor] || "#94a3b8"} strokeWidth="1.5" />
                <text x="77" y={y + getStepH(step) / 2 - 5} textAnchor="middle" fontSize="10" fontWeight="600"
                  fill={actorColors[step.actor] || "#64748b"}>
                  {step.actor.split(" + ")[0]}
                </text>
                {step.actor.includes("+") && (
                  <text x="77" y={y + getStepH(step) / 2 + 10} textAnchor="middle" fontSize="10" fontWeight="600"
                    fill={actorColors[step.actor] || "#64748b"}>
                    + AI
                  </text>
                )}
                {/* Connect actor box to step */}
                <line x1="129" y1={y + getStepH(step) / 2} x2={mainX - stepW / 2} y2={y + getStepH(step) / 2}
                  stroke={actorColors[step.actor] || "#94a3b8"} strokeWidth="1" strokeDasharray="3,2" />
              </g>
            )}

            {/* Step shape */}
            {step.shape === "diamond" ? (
              <g>
                <polygon
                  points={`${mainX},${y} ${mainX + stepW / 2},${y + diamondH / 2} ${mainX},${y + diamondH} ${mainX - stepW / 2},${y + diamondH / 2}`}
                  fill={fillColor} stroke={step.color} strokeWidth="2"
                />
                <text x={mainX} y={y + diamondH / 2 - 5} textAnchor="middle" fontSize="12" fontWeight="700" fill={step.color}>
                  {step.label}
                </text>
                <text x={mainX} y={y + diamondH / 2 + 10} textAnchor="middle" fontSize="10" fill={labelColor}>
                  {step.sub}
                </text>
              </g>
            ) : (
              <g>
                <rect x={mainX - stepW / 2} y={y} width={stepW} height={stepH} rx="10"
                  fill={fillColor} stroke={step.color} strokeWidth="2" />
                <text x={mainX} y={y + 25} textAnchor="middle" fontSize="13" fontWeight="700" fill={step.color}>
                  {i + 1}. {step.label}
                </text>
                <text x={mainX} y={y + 45} textAnchor="middle" fontSize="11" fill={labelColor}>
                  {step.sub}
                </text>
              </g>
            )}

            {/* Step number badge */}
            {step.shape !== "diamond" && (
              <circle cx={mainX - stepW / 2 + 14} cy={y + 14} r="12" fill={step.color} />
            )}
            {step.shape !== "diamond" && (
              <text x={mainX - stepW / 2 + 14} y={y + 18} textAnchor="middle" fontSize="10" fontWeight="800" fill="white">{i + 1}</text>
            )}
          </g>
        );
      })}

      {/* Loop-back arrow for "More Questions?" */}
      {(() => {
        const loopStepI = 7;
        const loopY = positions[loopStepI];
        const loopH = getStepH(steps[loopStepI]);
        const goBackY = positions[4]; // go back to "Interview in Progress"
        return (
          <g>
            <text x={mainX + stepW / 2 + 15} y={loopY + loopH / 2 - 12} fontSize="11" fontWeight="600" fill="#16a34a">YES</text>
            <path
              d={`M ${mainX + stepW / 2} ${loopY + loopH / 2} L ${mainX + stepW / 2 + 65} ${loopY + loopH / 2} L ${mainX + stepW / 2 + 65} ${goBackY + stepH / 2} L ${mainX + stepW / 2} ${goBackY + stepH / 2}`}
              fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="6,3" markerEnd="url(#if-arrow-back)"
            />
            <text x={mainX + stepW / 2 + 75} y={(loopY + goBackY) / 2} fontSize="10" fill="#16a34a">Next question</text>

            <text x={mainX - stepW / 2 - 40} y={loopY + loopH / 2 + 4} fontSize="11" fontWeight="600" fill="#dc2626">NO</text>
            <path
              d={`M ${mainX - stepW / 2} ${loopY + loopH / 2} L ${mainX - stepW / 2 - 55} ${loopY + loopH / 2} L ${mainX - stepW / 2 - 55} ${positions[8] + stepH / 2} L ${mainX - stepW / 2} ${positions[8] + stepH / 2}`}
              fill="none" stroke="#dc2626" strokeWidth="2" markerEnd="url(#if-arrow)"
            />
            <text x={mainX - stepW / 2 - 100} y={(loopY + positions[8]) / 2} fontSize="10" fill="#dc2626" textAnchor="middle">All done</text>
          </g>
        );
      })()}

      {/* Evaluation diamond: YES/NO branches */}
      {(() => {
        const evalI = 5;
        const evalY = positions[evalI];
        const evalH = getStepH(steps[evalI]);
        return (
          <g>
            <text x={mainX + stepW / 2 + 15} y={evalY + evalH / 2 - 6} fontSize="11" fontWeight="600" fill="#dc2626">Poor</text>
            <text x={mainX - stepW / 2 - 50} y={evalY + evalH / 2 - 6} fontSize="11" fontWeight="600" fill="#16a34a">Good ✓</text>
          </g>
        );
      })()}

      {/* END node */}
      <ellipse cx={mainX} cy={svgH - 60} rx="80" ry="22" fill="#0E3B2F" />
      <text x={mainX} y={svgH - 56} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="700" fill="white">COMPLETE</text>

      {/* Legend */}
      <rect x="860" y="70" width="310" height="200" rx="8"
        fill={darkMode ? "#111827" : "#f8fafc"} stroke={borderColor} strokeWidth="1" />
      <text x="875" y="90" fontSize="12" fontWeight="700" fill={titleColor}>Legend</text>
      <rect x="875" y="100" width="30" height="20" rx="4" fill={darkMode ? "#dbeafe" : "#dbeafe"} stroke="#3b82f6" strokeWidth="1.5" />
      <text x="915" y="114" fontSize="11" fill={labelColor}>Rectangular box = Process step</text>
      <polygon points="875,135 910,148 875,162 840,148" fill={darkMode ? "#fef3c7" : "#fef3c7"} stroke="#d97706" strokeWidth="1.5" transform="translate(30,0)" />
      <text x="915" y="152" fontSize="11" fill={labelColor}>Diamond = Decision point</text>
      <line x1="875" y1="176" x2="905" y2="176" stroke="#16a34a" strokeWidth="2" strokeDasharray="4,2" markerEnd="url(#if-arrow-back)" />
      <text x="915" y="180" fontSize="11" fill={labelColor}>Dashed = Loop/back-flow</text>
      <line x1="875" y1="196" x2="905" y2="196" stroke={arrowColor} strokeWidth="2" markerEnd="url(#if-arrow)" />
      <text x="915" y="200" fontSize="11" fill={labelColor}>Solid = Forward flow</text>
      <text x="875" y="220" fontSize="11" fill={labelColor}>Left column = Responsible</text>
      <text x="875" y="236" fontSize="11" fill={labelColor}>actor for each step</text>
      <text x="875" y="260" fontSize="10" fill={labelColor}>Average interview: 20-30 mins</text>
    </svg>
  );
}
