"use client";

interface DiagramProps {
  darkMode: boolean;
}

type Message = {
  from: string;
  to: string;
  label: string;
  returnLabel?: string;
  dashed?: boolean;
  color?: string;
};

type Scenario = {
  title: string;
  sub: string;
  color: string;
  actors: { id: string; label: string; sub: string }[];
  messages: Message[];
};

export default function SequenceDiagram({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";
  const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
  const borderColor = darkMode ? "#374151" : "#e2e8f0";
  const lifeBg = darkMode ? "#1f2937" : "#f8fafc";

  const svgW = 1200;

  const scenarios: Scenario[] = [
    {
      title: "1. Authentication Flow",
      sub: "User login / registration via Better-auth",
      color: "#6366f1",
      actors: [
        { id: "browser", label: "Browser", sub: "React App" },
        { id: "nextjs", label: "Next.js", sub: "API Route" },
        { id: "better", label: "Better-auth", sub: "Auth Service" },
        { id: "firebase", label: "Firebase", sub: "Auth Store" },
        { id: "db", label: "PostgreSQL", sub: "User Table" },
      ],
      messages: [
        { from: "browser", to: "nextjs", label: "POST /api/auth/login", color: "#6366f1" },
        { from: "nextjs", to: "better", label: "validateCredentials()", color: "#6366f1" },
        { from: "better", to: "firebase", label: "signInWithEmailAndPassword()", color: "#f59e0b" },
        { from: "firebase", to: "better", label: "← Firebase token", dashed: true, color: "#f59e0b" },
        { from: "better", to: "db", label: "upsertUser()", color: "#7c3aed" },
        { from: "db", to: "better", label: "← user record", dashed: true, color: "#7c3aed" },
        { from: "better", to: "nextjs", label: "← JWT session token", dashed: true, color: "#6366f1" },
        { from: "nextjs", to: "browser", label: "← Set-Cookie: session", dashed: true, returnLabel: "200 OK", color: "#16a34a" },
      ],
    },
    {
      title: "2. Interview Execution Flow",
      sub: "AI-powered mock interview via Vapi.ai + Gemini",
      color: "#dc2626",
      actors: [
        { id: "student", label: "Student", sub: "Browser" },
        { id: "api", label: "tRPC API", sub: "Next.js" },
        { id: "gemini", label: "Gemini AI", sub: "Question Gen" },
        { id: "vapi", label: "Vapi.ai", sub: "Voice Agent" },
        { id: "db2", label: "PostgreSQL", sub: "Interview DB" },
      ],
      messages: [
        { from: "student", to: "api", label: "createInterview(role, type)", color: "#dc2626" },
        { from: "api", to: "gemini", label: "generateQuestions(role)", color: "#d97706" },
        { from: "gemini", to: "api", label: "← questions[]", dashed: true, color: "#d97706" },
        { from: "api", to: "vapi", label: "startVoiceSession(questions)", color: "#7c3aed" },
        { from: "vapi", to: "student", label: "🎤 Ask question 1", color: "#dc2626" },
        { from: "student", to: "vapi", label: "🗣️ Student answers", color: "#dc2626" },
        { from: "vapi", to: "gemini", label: "evaluateAnswer(q, answer)", color: "#d97706" },
        { from: "gemini", to: "vapi", label: "← score + feedback", dashed: true, color: "#d97706" },
        { from: "vapi", to: "api", label: "sessionComplete(transcript)", color: "#7c3aed" },
        { from: "api", to: "gemini", label: "generateReport(transcript)", color: "#d97706" },
        { from: "gemini", to: "api", label: "← full feedback report", dashed: true, color: "#d97706" },
        { from: "api", to: "db2", label: "saveInterview(data)", color: "#7c3aed" },
        { from: "api", to: "student", label: "← Feedback report", dashed: true, returnLabel: "200 OK", color: "#16a34a" },
      ],
    },
    {
      title: "3. Job Notification Flow",
      sub: "Real-time job matching and user notification",
      color: "#059669",
      actors: [
        { id: "jobapi", label: "Job API", sub: "External" },
        { id: "ngrok", label: "ngrok", sub: "Tunnel" },
        { id: "inngest", label: "Inngest", sub: "Event Queue" },
        { id: "matcher", label: "AI Matcher", sub: "Gemini" },
        { id: "user", label: "User", sub: "Browser" },
      ],
      messages: [
        { from: "jobapi", to: "ngrok", label: "POST webhook (new job)", color: "#dc2626" },
        { from: "ngrok", to: "inngest", label: "forward event", color: "#0891b2" },
        { from: "inngest", to: "matcher", label: "matchJobToUsers(job)", color: "#d97706" },
        { from: "matcher", to: "matcher", label: "📊 compute skill scores", color: "#d97706" },
        { from: "matcher", to: "inngest", label: "← matched_users[]", dashed: true, color: "#d97706" },
        { from: "inngest", to: "inngest", label: "💾 store job + matches", color: "#0891b2" },
        { from: "inngest", to: "user", label: "📨 push notification", color: "#059669" },
        { from: "user", to: "inngest", label: "view job listing", color: "#059669" },
        { from: "inngest", to: "user", label: "← job + match score", dashed: true, returnLabel: "200 OK", color: "#16a34a" },
      ],
    },
  ];

  // Layout calculation
  const scenarioPadX = 20;
  const scenarioGap = 30;
  const actorW = 100;
  const actorH = 56;
  const actorGap = 20;
  const msgH = 40;
  const scenarioHeaderH = 60;
  const lifelineY = 80 + actorH;
  const msgStartY = lifelineY + 20;

  // Calculate per-scenario widths
  const getScenarioWidth = (s: Scenario) =>
    scenarioPadX * 2 + s.actors.length * actorW + (s.actors.length - 1) * actorGap;

  const totalWidth = scenarios.reduce((a, s) => a + getScenarioWidth(s) + scenarioGap, 0) - scenarioGap;
  const scale = Math.min(1, (svgW - 40) / totalWidth);

  const maxMessages = Math.max(...scenarios.map((s) => s.messages.length));
  const svgH = 80 + scenarioHeaderH + actorH + 20 + maxMessages * msgH + 80 + 120;

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      width={svgW}
      height={svgH}
      style={{ background: bg, borderRadius: 12, display: "block" }}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      <defs>
        <marker id="seq-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
        <marker id="seq-arrow-self" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
        {scenarios.map((s) => (
          <marker key={s.color} id={`seq-${s.color.replace("#", "")}`} markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill={s.color} />
          </marker>
        ))}
      </defs>

      {/* Title */}
      <text x={svgW / 2} y="30" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>
        SkillGPS — Sequence Diagrams
      </text>
      <text x={svgW / 2} y="50" textAnchor="middle" fontSize="12" fill={labelColor}>
        Critical workflows: Authentication · Interview Execution · Job Notification
      </text>

      {/* Render each scenario */}
      {(() => {
        let offsetX = 20;
        return scenarios.map((scenario) => {
          const scW = getScenarioWidth(scenario);
          const numActors = scenario.actors.length;
          const actorStep = (scW - scenarioPadX * 2) / (numActors - 1);

          const getActorX = (idx: number) => offsetX + scenarioPadX + idx * actorStep;
          const getActorIdX = (id: string) => {
            const idx = scenario.actors.findIndex((a) => a.id === id);
            return getActorX(idx);
          };

          const scenarioTopY = 65;

          const rendered = (
            <g key={scenario.title}>
              {/* Scenario frame */}
              <rect x={offsetX} y={scenarioTopY} width={scW}
                height={scenarioHeaderH + actorH + 20 + scenario.messages.length * msgH + 30}
                rx="10" fill={darkMode ? "#111827" : "#fafafa"} stroke={scenario.color} strokeWidth="2" />

              {/* Scenario header */}
              <rect x={offsetX} y={scenarioTopY} width={scW} height={scenarioHeaderH} rx="10"
                fill={darkMode ? "#1f2937" : "white"} />
              <rect x={offsetX} y={scenarioTopY + scenarioHeaderH - 10} width={scW} height={10}
                fill={darkMode ? "#1f2937" : "white"} />
              <text x={offsetX + scW / 2} y={scenarioTopY + 22} textAnchor="middle" fontSize="13" fontWeight="700" fill={scenario.color}>
                {scenario.title}
              </text>
              <text x={offsetX + scW / 2} y={scenarioTopY + 42} textAnchor="middle" fontSize="10" fill={labelColor}>
                {scenario.sub}
              </text>

              {/* Actors */}
              {scenario.actors.map((actor, ai) => {
                const ax = getActorX(ai);
                return (
                  <g key={actor.id}>
                    {/* Actor box */}
                    <rect x={ax - actorW / 2} y={scenarioTopY + scenarioHeaderH} width={actorW} height={actorH} rx="6"
                      fill={lifeBg} stroke={scenario.color} strokeWidth="1.5" />
                    <text x={ax} y={scenarioTopY + scenarioHeaderH + 22} textAnchor="middle" fontSize="11" fontWeight="700" fill={scenario.color}>
                      {actor.label}
                    </text>
                    <text x={ax} y={scenarioTopY + scenarioHeaderH + 38} textAnchor="middle" fontSize="9" fill={labelColor}>
                      {actor.sub}
                    </text>

                    {/* Lifeline */}
                    <line
                      x1={ax} y1={scenarioTopY + scenarioHeaderH + actorH}
                      x2={ax} y2={scenarioTopY + scenarioHeaderH + actorH + 20 + scenario.messages.length * msgH + 10}
                      stroke={darkMode ? "#374151" : "#e2e8f0"} strokeWidth="1.5" strokeDasharray="4,3" />
                  </g>
                );
              })}

              {/* Messages */}
              {scenario.messages.map((msg, mi) => {
                const y = scenarioTopY + scenarioHeaderH + actorH + 20 + mi * msgH;
                const x1 = getActorIdX(msg.from);
                const x2 = getActorIdX(msg.to);
                const isSelf = msg.from === msg.to;
                const msgColor = msg.color || arrowColor;
                const markerColor = msgColor.replace("#", "");

                if (isSelf) {
                  return (
                    <g key={`${msg.from}-${mi}`}>
                      <path d={`M ${x1} ${y} L ${x1 + 30} ${y} L ${x1 + 30} ${y + 20} L ${x1} ${y + 20}`}
                        fill="none" stroke={msgColor} strokeWidth="1.5"
                        strokeDasharray={msg.dashed ? "4,3" : undefined}
                        markerEnd="url(#seq-arrow)" />
                      <text x={x1 + 34} y={y + 14} fontSize="9" fill={msgColor}>{msg.label}</text>
                    </g>
                  );
                }

                const goLeft = x2 < x1;
                return (
                  <g key={`${msg.from}-${msg.to}-${mi}`}>
                    <line x1={x1} y1={y + 14} x2={x2} y2={y + 14}
                      stroke={msgColor} strokeWidth="1.5"
                      strokeDasharray={msg.dashed ? "4,3" : undefined}
                      markerEnd="url(#seq-arrow)" />
                    <text
                      x={(x1 + x2) / 2}
                      y={y + 8}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="600"
                      fill={msgColor}
                    >
                      {msg.label}
                    </text>
                    {msg.returnLabel && (
                      <text x={(x1 + x2) / 2} y={y + 28} textAnchor="middle" fontSize="8" fill={labelColor}>
                        {msg.returnLabel}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Step numbers on left */}
              {scenario.messages.map((_, mi) => {
                const y = scenarioTopY + scenarioHeaderH + actorH + 20 + mi * msgH;
                return (
                  <text key={mi} x={offsetX + 8} y={y + 18} fontSize="9" fill={labelColor} opacity="0.7">
                    {mi + 1}.
                  </text>
                );
              })}
            </g>
          );

          offsetX += scW + scenarioGap;
          return rendered;
        });
      })()}

      {/* Legend */}
      <rect x="40" y={svgH - 100} width={svgW - 80} height="85" rx="8"
        fill={darkMode ? "#111827" : "#f8fafc"} stroke={borderColor} strokeWidth="1" />
      <text x="60" y={svgH - 80} fontSize="12" fontWeight="700" fill={titleColor}>Sequence Diagram Legend</text>
      <line x1="60" y1={svgH - 62} x2="100" y2={svgH - 62} stroke={arrowColor} strokeWidth="2" markerEnd="url(#seq-arrow)" />
      <text x="110" y={svgH - 58} fontSize="11" fill={labelColor}>Solid arrow = synchronous call (request)</text>
      <line x1="380" y1={svgH - 62} x2="420" y2={svgH - 62} stroke={arrowColor} strokeWidth="2" strokeDasharray="4,3" markerEnd="url(#seq-arrow)" />
      <text x="430" y={svgH - 58} fontSize="11" fill={labelColor}>Dashed arrow = response / callback</text>
      <path d="M 700,1 L 730,1 L 730,21 L 700,21" transform={`translate(0,${svgH - 68})`} fill="none" stroke={arrowColor} strokeWidth="1.5" markerEnd="url(#seq-arrow)" />
      <text x="740" y={svgH - 58} fontSize="11" fill={labelColor}>Self-call = internal operation</text>
      <text x="60" y={svgH - 36} fontSize="11" fill={labelColor}>Vertical dashed lines = actor lifelines (time flows downward)</text>
      <text x="60" y={svgH - 20} fontSize="11" fill={labelColor}>Numbers on left = execution order of messages in the sequence</text>
    </svg>
  );
}
