"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { Header } from "@/components/header";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  Moon,
  Sun,
  Network,
  GitBranch,
  Layers,
  Database,
  Mic,
  Search,
  Radio,
  Box,
  Cloud,
  GitMerge,
} from "lucide-react";
import SystemArchitecture from "@/components/diagrams/SystemArchitecture";
import UserJourney from "@/components/diagrams/UserJourney";
import ComponentInteraction from "@/components/diagrams/ComponentInteraction";
import DatabaseSchema from "@/components/diagrams/DatabaseSchema";
import InterviewFlow from "@/components/diagrams/InterviewFlow";
import JobMatchingFlow from "@/components/diagrams/JobMatchingFlow";
import DataFlowDiagram from "@/components/diagrams/DataFlowDiagram";
import ModuleArchitecture from "@/components/diagrams/ModuleArchitecture";
import DeploymentArchitecture from "@/components/diagrams/DeploymentArchitecture";
import SequenceDiagram from "@/components/diagrams/SequenceDiagram";

interface DiagramProps {
  darkMode: boolean;
}

const TABS = [
  {
    id: "system-arch",
    label: "System Architecture",
    icon: Network,
    component: SystemArchitecture,
    description: "All microservices, databases, external APIs, and integration points",
  },
  {
    id: "user-journey",
    label: "User Journey",
    icon: GitBranch,
    component: UserJourney,
    description: "Student onboarding to job placement flowchart",
  },
  {
    id: "component-interaction",
    label: "Component Interaction",
    icon: Layers,
    component: ComponentInteraction,
    description: "How frontend, backend, and AI services communicate",
  },
  {
    id: "database-schema",
    label: "Database Schema",
    icon: Database,
    component: DatabaseSchema,
    description: "ER diagram with table relationships",
  },
  {
    id: "interview-flow",
    label: "Interview Process",
    icon: Mic,
    component: InterviewFlow,
    description: "Step-by-step mock interview preparation flow",
  },
  {
    id: "job-matching",
    label: "Job Matching",
    icon: Search,
    component: JobMatchingFlow,
    description: "Skill gap analysis and job matching algorithm",
  },
  {
    id: "data-flow",
    label: "Real-time Data Flow",
    icon: Radio,
    component: DataFlowDiagram,
    description: "WebSocket and event flow between components",
  },
  {
    id: "module-arch",
    label: "Module Architecture",
    icon: Box,
    component: ModuleArchitecture,
    description: "How Landing Page, AI Interview, and Prep Tool interact",
  },
  {
    id: "deployment-arch",
    label: "Deployment",
    icon: Cloud,
    component: DeploymentArchitecture,
    description: "Vercel, backend, and database deployment architecture",
  },
  {
    id: "sequence",
    label: "Sequence Diagrams",
    icon: GitMerge,
    component: SequenceDiagram,
    description: "Auth, interview execution, and job notification workflows",
  },
] as const;

export default function DiagramsPage() {
  const [activeTab, setActiveTab] = useState<string>("system-arch");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isDarkMode, setIsDarkMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentTab = TABS.find((t) => t.id === activeTab) ?? TABS[0];
  const DiagramComponent = currentTab.component as React.ComponentType<DiagramProps>;

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      setZoom((prev) => Math.min(Math.max(prev * delta, 0.2), 4));
    },
    [],
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    },
    [pan],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isDragging) {
        setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
      }
    },
    [isDragging, dragStart],
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
      return () => container.removeEventListener("wheel", handleWheel);
    }
  }, [handleWheel]);

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    resetView();
  };

  const exportAsSVG = () => {
    const svgElement = document.querySelector("#diagram-viewport svg") as SVGSVGElement | null;
    if (!svgElement) return;
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `skillgps-${activeTab}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportAsPNG = () => {
    const svgElement = document.querySelector("#diagram-viewport svg") as SVGSVGElement | null;
    if (!svgElement) return;
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const { width: svgW, height: svgH } = svgElement.getBoundingClientRect();
    const scale = 2; // 2x for retina
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(svgW * scale, 1200);
    canvas.height = Math.max(svgH * scale, 750);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = isDarkMode ? "#0d1f17" : "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `skillgps-${activeTab}.png`;
        a.click();
        URL.revokeObjectURL(url);
      }, "image/png");
    };
    img.src =
      "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgData);
  };

  const headerBg = isDarkMode ? "bg-gray-900" : "bg-white";
  const tabBarBg = isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200";
  const controlsBg = isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-100 border-gray-200";
  const viewerBg = isDarkMode ? "bg-gray-950" : "bg-gray-100";
  const btnBase = isDarkMode
    ? "bg-gray-700 text-white hover:bg-gray-600 border-gray-600"
    : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300";
  const textMuted = isDarkMode ? "text-gray-400" : "text-gray-500";
  const textTitle = isDarkMode ? "text-white" : "text-gray-900";

  return (
    <div className={`min-h-screen ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <Header />

      <div className="pt-16">
        {/* Page Header */}
        <div className={`px-6 py-4 border-b ${headerBg} ${isDarkMode ? "border-gray-700" : "border-gray-200"}`}>
          <div className="flex items-start justify-between">
            <div>
              <h1 className={`text-2xl font-bold ${textTitle}`}>
                SkillGPS Architecture & Design Diagrams
              </h1>
              <p className={`text-sm mt-1 ${textMuted}`}>
                {currentTab.description}
              </p>
            </div>
            <div className={`text-xs px-3 py-1.5 rounded-full border font-medium ${isDarkMode ? "border-emerald-700 text-emerald-400 bg-emerald-900/30" : "border-emerald-300 text-emerald-700 bg-emerald-50"}`}>
              {TABS.indexOf(currentTab) + 1} / {TABS.length}
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className={`border-b overflow-x-auto ${tabBarBg}`}>
          <div className="flex min-w-max px-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? "border-sky-400 text-sky-400"
                      : isDarkMode
                      ? "border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Controls Bar */}
        <div className={`flex items-center justify-between px-4 py-2 border-b ${controlsBg}`}>
          {/* Zoom controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoom((prev) => Math.min(prev * 1.25, 4))}
              className={`p-1.5 rounded border transition ${btnBase}`}
              title="Zoom In (or scroll up)"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom((prev) => Math.max(prev * 0.8, 0.2))}
              className={`p-1.5 rounded border transition ${btnBase}`}
              title="Zoom Out (or scroll down)"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={resetView}
              className={`p-1.5 rounded border transition ${btnBase}`}
              title="Reset zoom and pan"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <span className={`text-sm font-mono min-w-[3rem] ${textMuted}`}>
              {Math.round(zoom * 100)}%
            </span>
            {/* Quick zoom presets */}
            {[50, 100, 150].map((pct) => (
              <button
                key={pct}
                onClick={() => { setZoom(pct / 100); setPan({ x: 0, y: 0 }); }}
                className={`px-2 py-1 text-xs rounded border transition ${
                  Math.round(zoom * 100) === pct
                    ? "border-sky-400 text-sky-400 bg-sky-50"
                    : btnBase
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <span className={`text-xs ${textMuted} hidden sm:block`}>Export:</span>
            <button
              onClick={exportAsSVG}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded border transition ${btnBase}`}
              title="Download SVG"
            >
              <Download className="w-3.5 h-3.5" />
              SVG
            </button>
            <button
              onClick={exportAsPNG}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded border transition ${btnBase}`}
              title="Download PNG"
            >
              <Download className="w-3.5 h-3.5" />
              PNG
            </button>
            <div className={`w-px h-6 ${isDarkMode ? "bg-gray-600" : "bg-gray-300"}`} />
            <button
              onClick={() => setIsDarkMode((prev) => !prev)}
              className={`p-1.5 rounded border transition ${btnBase}`}
              title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-yellow-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Diagram Viewport */}
        <div
          ref={containerRef}
          id="diagram-container"
          className={`relative overflow-hidden ${viewerBg}`}
          style={{
            height: "calc(100vh - 230px)",
            cursor: isDragging ? "grabbing" : "grab",
            minHeight: 400,
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Grid background pattern */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: isDarkMode ? 0.08 : 0.15 }}
          >
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke={isDarkMode ? "#fff" : "#000"} strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Diagram content */}
          <div
            id="diagram-viewport"
            style={{
              transform: `translate(calc(-50% + ${pan.x}px), ${pan.y}px) scale(${zoom})`,
              transformOrigin: "top center",
              transition: isDragging ? "none" : "transform 0.05s ease-out",
              position: "absolute",
              left: "50%",
              top: "20px",
              willChange: "transform",
            }}
          >
            <DiagramComponent darkMode={isDarkMode} />
          </div>
        </div>

        {/* Help bar */}
        <div className={`flex items-center justify-center gap-6 py-2 text-xs ${textMuted} ${isDarkMode ? "bg-gray-800 border-t border-gray-700" : "bg-white border-t border-gray-200"}`}>
          <span>🖱️ Scroll to zoom</span>
          <span>✋ Drag to pan</span>
          <span>🔄 Double-click controls to reset</span>
          <span>💾 Use toolbar to export SVG/PNG</span>
        </div>
      </div>
    </div>
  );
}
