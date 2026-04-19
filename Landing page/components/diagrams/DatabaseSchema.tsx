"use client";

interface DiagramProps {
  darkMode: boolean;
}

type Table = {
  name: string;
  x: number;
  y: number;
  w: number;
  color: string;
  bg: string;
  darkBg: string;
  fields: { name: string; type: string; key?: "PK" | "FK" | "UK" }[];
};

export default function DatabaseSchema({ darkMode }: DiagramProps) {
  const bg = darkMode ? "#0d1f17" : "#ffffff";
  const titleColor = darkMode ? "#f9fafb" : "#0f172a";
  const labelColor = darkMode ? "#9ca3af" : "#64748b";
  const rowBg = darkMode ? "#1f2937" : "#f8fafc";
  const rowAlt = darkMode ? "#111827" : "#ffffff";
  const tableBorder = darkMode ? "#374151" : "#e2e8f0";
  const textColor = darkMode ? "#e5e7eb" : "#1e293b";
  const arrowColor = darkMode ? "#4b5563" : "#94a3b8";

  const fieldH = 28;
  const headerH = 40;

  const tables: Table[] = [
    {
      name: "users",
      x: 60,
      y: 80,
      w: 240,
      color: "#3b82f6",
      bg: "#dbeafe",
      darkBg: "#1e3a5f",
      fields: [
        { name: "id", type: "UUID", key: "PK" },
        { name: "email", type: "VARCHAR(255)", key: "UK" },
        { name: "name", type: "VARCHAR(255)" },
        { name: "career_goal", type: "TEXT" },
        { name: "current_skills", type: "JSONB" },
        { name: "readiness_score", type: "FLOAT" },
        { name: "created_at", type: "TIMESTAMP" },
        { name: "updated_at", type: "TIMESTAMP" },
      ],
    },
    {
      name: "learning_roadmaps",
      x: 380,
      y: 80,
      w: 240,
      color: "#16a34a",
      bg: "#dcfce7",
      darkBg: "#14532d",
      fields: [
        { name: "id", type: "UUID", key: "PK" },
        { name: "user_id", type: "UUID", key: "FK" },
        { name: "role", type: "VARCHAR(255)" },
        { name: "target_skills", type: "JSONB" },
        { name: "milestones", type: "JSONB" },
        { name: "duration_weeks", type: "INTEGER" },
        { name: "status", type: "VARCHAR(50)" },
        { name: "created_at", type: "TIMESTAMP" },
      ],
    },
    {
      name: "daily_tasks",
      x: 700,
      y: 80,
      w: 240,
      color: "#d97706",
      bg: "#fef3c7",
      darkBg: "#451a03",
      fields: [
        { name: "id", type: "UUID", key: "PK" },
        { name: "user_id", type: "UUID", key: "FK" },
        { name: "roadmap_id", type: "UUID", key: "FK" },
        { name: "title", type: "TEXT" },
        { name: "description", type: "TEXT" },
        { name: "type", type: "VARCHAR(50)" },
        { name: "status", type: "VARCHAR(50)" },
        { name: "due_date", type: "DATE" },
        { name: "completed_at", type: "TIMESTAMP" },
        { name: "score", type: "FLOAT" },
      ],
    },
    {
      name: "mock_interviews",
      x: 60,
      y: 450,
      w: 240,
      color: "#dc2626",
      bg: "#fee2e2",
      darkBg: "#450a0a",
      fields: [
        { name: "id", type: "UUID", key: "PK" },
        { name: "user_id", type: "UUID", key: "FK" },
        { name: "role", type: "VARCHAR(255)" },
        { name: "questions", type: "JSONB" },
        { name: "answers", type: "JSONB" },
        { name: "scores", type: "JSONB" },
        { name: "feedback", type: "TEXT" },
        { name: "overall_score", type: "FLOAT" },
        { name: "duration_mins", type: "INTEGER" },
        { name: "created_at", type: "TIMESTAMP" },
      ],
    },
    {
      name: "job_opportunities",
      x: 700,
      y: 450,
      w: 240,
      color: "#7c3aed",
      bg: "#ede9fe",
      darkBg: "#3b0764",
      fields: [
        { name: "id", type: "UUID", key: "PK" },
        { name: "title", type: "VARCHAR(255)" },
        { name: "company", type: "VARCHAR(255)" },
        { name: "description", type: "TEXT" },
        { name: "required_skills", type: "JSONB" },
        { name: "level", type: "VARCHAR(50)" },
        { name: "location", type: "VARCHAR(255)" },
        { name: "salary_range", type: "VARCHAR(100)" },
        { name: "source_url", type: "TEXT" },
        { name: "posted_at", type: "TIMESTAMP" },
      ],
    },
    {
      name: "user_job_matches",
      x: 380,
      y: 450,
      w: 240,
      color: "#059669",
      bg: "#d1fae5",
      darkBg: "#064e3b",
      fields: [
        { name: "id", type: "UUID", key: "PK" },
        { name: "user_id", type: "UUID", key: "FK" },
        { name: "job_id", type: "UUID", key: "FK" },
        { name: "match_score", type: "FLOAT" },
        { name: "skill_gaps", type: "JSONB" },
        { name: "status", type: "VARCHAR(50)" },
        { name: "notified_at", type: "TIMESTAMP" },
        { name: "applied_at", type: "TIMESTAMP" },
      ],
    },
  ];

  const getTableH = (t: Table) => headerH + t.fields.length * fieldH + 4;

  const renderTable = (t: Table) => {
    const h = getTableH(t);
    const fillBg = darkMode ? t.darkBg : t.bg;
    return (
      <g key={t.name}>
        {/* Table header */}
        <rect x={t.x} y={t.y} width={t.w} height={h} rx="8" fill={rowBg} stroke={t.color} strokeWidth="2" />
        <rect x={t.x} y={t.y} width={t.w} height={headerH} rx="8" fill={fillBg} />
        <rect x={t.x} y={t.y + headerH - 8} width={t.w} height={8} fill={fillBg} />
        <text x={t.x + t.w / 2} y={t.y + 22} textAnchor="middle" fontSize="14" fontWeight="800" fill={t.color}>
          {t.name}
        </text>
        <text x={t.x + t.w / 2} y={t.y + 36} textAnchor="middle" fontSize="10" fill={t.color} opacity="0.8">
          TABLE
        </text>

        {/* Divider */}
        <line x1={t.x} y1={t.y + headerH} x2={t.x + t.w} y2={t.y + headerH} stroke={t.color} strokeWidth="1" />

        {/* Fields */}
        {t.fields.map((f, fi) => {
          const fy = t.y + headerH + fi * fieldH;
          const alt = fi % 2 === 0;
          return (
            <g key={f.name}>
              <rect x={t.x + 1} y={fy} width={t.w - 2} height={fieldH}
                fill={alt ? (darkMode ? "#1a2535" : "#f9fafb") : rowAlt} />
              {f.key && (
                <rect x={t.x + 6} y={fy + 7} width={24} height={14} rx="3"
                  fill={f.key === "PK" ? t.color : "#6366f1"} />
              )}
              {f.key && (
                <text x={t.x + 18} y={fy + 18} textAnchor="middle" fontSize="8" fontWeight="800" fill="white">{f.key}</text>
              )}
              <text x={f.key ? t.x + 36 : t.x + 10} y={fy + 18} fontSize="11" fontWeight={f.key ? "700" : "400"} fill={textColor}>{f.name}</text>
              <text x={t.x + t.w - 6} y={fy + 18} textAnchor="end" fontSize="10" fill={labelColor}>{f.type}</text>
            </g>
          );
        })}
      </g>
    );
  };

  // Relationship lines
  const relationships = [
    // users → learning_roadmaps
    { x1: 300, y1: 160, x2: 380, y2: 120, label: "1 : N", color: "#16a34a" },
    // users → daily_tasks
    { x1: 300, y1: 180, x2: 700, y2: 140, label: "1 : N", color: "#d97706" },
    // users → mock_interviews
    { x1: 120, y1: 80 + getTableH(tables[0]), x2: 120, y2: 450, label: "1 : N", color: "#dc2626" },
    // users → user_job_matches
    { x1: 300, y1: 200, x2: 380, y2: 450, label: "1 : N", color: "#059669" },
    // job_opportunities → user_job_matches
    { x1: 700, y1: 530, x2: 620, y2: 530, label: "1 : N", color: "#059669" },
    // learning_roadmaps → daily_tasks
    { x1: 620, y1: 140, x2: 700, y2: 160, label: "1 : N", color: "#d97706" },
  ];

  const totalH = 800;

  return (
    <svg
      viewBox={`0 0 1080 ${totalH}`}
      width="1080"
      height={totalH}
      style={{ background: bg, borderRadius: 12, display: "block" }}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      <defs>
        <marker id="db-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill={arrowColor} />
        </marker>
        <marker id="db-arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#16a34a" />
        </marker>
      </defs>

      <text x="540" y="32" textAnchor="middle" fontSize="20" fontWeight="700" fill={titleColor}>
        SkillGPS — Database Schema (ER Diagram)
      </text>
      <text x="540" y="52" textAnchor="middle" fontSize="12" fill={labelColor}>
        PostgreSQL (Neon) with Drizzle ORM — 6 core tables
      </text>

      {/* Relationship lines */}
      <line x1="300" y1="150" x2="380" y2="120" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#db-arrow)" />
      <text x="330" y="125" fontSize="10" fill="#16a34a">1:N</text>

      <line x1="300" y1="170" x2="700" y2="130" stroke="#d97706" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#db-arrow)" />
      <text x="480" y="140" fontSize="10" fill="#d97706">1:N</text>

      <line x1="120" y1={80 + getTableH(tables[0])} x2="120" y2="450" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#db-arrow)" />
      <text x="128" y="420" fontSize="10" fill="#dc2626">1:N</text>

      <line x1="280" y1={80 + getTableH(tables[0]) - 30} x2="480" y2="450" stroke="#059669" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#db-arrow)" />
      <text x="365" y="425" fontSize="10" fill="#059669">1:N</text>

      <line x1="700" y1="510" x2="620" y2="510" stroke="#059669" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#db-arrow)" />
      <text x="645" y="505" fontSize="10" fill="#059669">1:N</text>

      <line x1="620" y1="130" x2="700" y2="150" stroke="#d97706" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#db-arrow)" />
      <text x="650" y="135" fontSize="10" fill="#d97706">1:N</text>

      {/* Tables */}
      {tables.map(renderTable)}

      {/* Legend */}
      <rect x="40" y={totalH - 100} width="1000" height="85" rx="8"
        fill={darkMode ? "#111827" : "#f8fafc"} stroke={tableBorder} strokeWidth="1" />
      <text x="60" y={totalH - 80} fontSize="12" fontWeight="700" fill={titleColor}>Legend</text>
      <rect x="60" y={totalH - 68} width="14" height="14" rx="3" fill="#3b82f6" />
      <text x="80" y={totalH - 57} fontSize="11" fill={labelColor}>PK = Primary Key (UUID)</text>
      <rect x="200" y={totalH - 68} width="14" height="14" rx="3" fill="#6366f1" />
      <text x="220" y={totalH - 57} fontSize="11" fill={labelColor}>FK = Foreign Key reference</text>
      <rect x="380" y={totalH - 68} width="14" height="14" rx="3" fill="#16a34a" />
      <text x="400" y={totalH - 57} fontSize="11" fill={labelColor}>UK = Unique Key</text>
      <text x="60" y={totalH - 35} fontSize="11" fill={labelColor}>╌╌╌ Relationship lines show foreign key references. All tables use UUID primary keys for distributed safety.</text>
      <text x="60" y={totalH - 20} fontSize="11" fill={labelColor}>JSONB columns store flexible structured data (skills arrays, scores objects, milestones). All timestamps in UTC.</text>
    </svg>
  );
}
