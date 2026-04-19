module.exports = [
"[project]/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/components/ui/button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, variant, size, asChild = false, ...props }, ref)=>{
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/button.tsx",
        lineNumber: 46,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
Button.displayName = "Button";
;
}),
"[project]/components/header.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/compass.js [app-ssr] (ecmascript) <export default as Compass>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layout-dashboard.js [app-ssr] (ecmascript) <export default as LayoutDashboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function Header() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "fixed top-0 left-0 right-0 z-50 bg-primary",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between h-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-center w-9 h-9 rounded-lg bg-accent",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__["Compass"], {
                                        className: "w-5 h-5 text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/components/header.tsx",
                                        lineNumber: 16,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/header.tsx",
                                    lineNumber: 15,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xl font-semibold text-primary-foreground",
                                    children: "SkillGPS"
                                }, void 0, false, {
                                    fileName: "[project]/components/header.tsx",
                                    lineNumber: 18,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/header.tsx",
                            lineNumber: 14,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/header.tsx",
                        lineNumber: 13,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/diagrams",
                                className: "flex items-center gap-1.5 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/header.tsx",
                                        lineNumber: 30,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden sm:inline",
                                        children: "Architecture Diagrams"
                                    }, void 0, false, {
                                        fileName: "[project]/components/header.tsx",
                                        lineNumber: 31,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/header.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                className: "bg-accent text-primary hover:bg-accent/90 font-medium",
                                onClick: ()=>alert("Get Started clicked!"),
                                children: "Get Started"
                            }, void 0, false, {
                                fileName: "[project]/components/header.tsx",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/header.tsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/header.tsx",
                lineNumber: 11,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/header.tsx",
            lineNumber: 10,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/header.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/SystemArchitecture.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SystemArchitecture
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function SystemArchitecture({ darkMode }) {
    const bg = darkMode ? "#0d1f17" : "#ffffff";
    const clusterStroke = darkMode ? "#374151" : "#e2e8f0";
    const titleColor = darkMode ? "#f9fafb" : "#0f172a";
    const labelColor = darkMode ? "#9ca3af" : "#64748b";
    const FE = {
        fill: darkMode ? "#1e3a5f" : "#dbeafe",
        stroke: "#3b82f6",
        text: darkMode ? "#93c5fd" : "#1e40af"
    };
    const BE = {
        fill: darkMode ? "#14532d" : "#dcfce7",
        stroke: "#16a34a",
        text: darkMode ? "#86efac" : "#15803d"
    };
    const DB = {
        fill: darkMode ? "#3b0764" : "#ede9fe",
        stroke: "#7c3aed",
        text: darkMode ? "#c4b5fd" : "#5b21b6"
    };
    const AI = {
        fill: darkMode ? "#451a03" : "#fef3c7",
        stroke: "#d97706",
        text: darkMode ? "#fcd34d" : "#92400e"
    };
    const RT = {
        fill: darkMode ? "#064e3b" : "#d1fae5",
        stroke: "#059669",
        text: darkMode ? "#6ee7b7" : "#065f46"
    };
    const EX = {
        fill: darkMode ? "#450a0a" : "#fee2e2",
        stroke: "#dc2626",
        text: darkMode ? "#fca5a5" : "#991b1b"
    };
    const arrowColor = darkMode ? "#6b7280" : "#94a3b8";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 1200 760",
        width: "1200",
        height: "760",
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "sa-arrow",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "sa-arrow-blue",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: FE.stroke
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                            lineNumber: 29,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "sa-arrow-green",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: BE.stroke
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "600",
                y: "32",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — System Architecture Diagram"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: "50",
                width: "1120",
                height: "110",
                rx: "10",
                fill: "none",
                stroke: FE.stroke,
                strokeWidth: "2",
                strokeDasharray: "8 4"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "48",
                y: "44",
                width: "155",
                height: "20",
                rx: "4",
                fill: FE.fill
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "56",
                y: "58",
                fontSize: "11",
                fontWeight: "600",
                fill: FE.text,
                children: "▸ FRONTEND LAYER (Vercel)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "70",
                y: "68",
                width: "200",
                height: "70",
                rx: "8",
                fill: FE.fill,
                stroke: FE.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "170",
                y: "97",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: FE.text,
                children: "Landing Page"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "170",
                y: "115",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Next.js 16 · TailwindCSS"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "500",
                y: "68",
                width: "200",
                height: "70",
                rx: "8",
                fill: FE.fill,
                stroke: FE.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "600",
                y: "97",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: FE.text,
                children: "AI Interview"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "600",
                y: "115",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Next.js · Vapi.ai · Stream.io"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "930",
                y: "68",
                width: "200",
                height: "70",
                rx: "8",
                fill: FE.fill,
                stroke: FE.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "1030",
                y: "97",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: FE.text,
                children: "Preparation Tool"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "1030",
                y: "115",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Next.js · tRPC · Drizzle"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "170",
                y1: "138",
                x2: "260",
                y2: "188",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "600",
                y1: "138",
                x2: "600",
                y2: "188",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "1030",
                y1: "138",
                x2: "940",
                y2: "188",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "355",
                y: "168",
                fontSize: "10",
                fill: labelColor,
                children: "HTTP/tRPC"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "610",
                y: "168",
                fontSize: "10",
                fill: labelColor,
                children: "tRPC"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "960",
                y: "168",
                fontSize: "10",
                fill: labelColor,
                children: "tRPC"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: "190",
                width: "1120",
                height: "110",
                rx: "10",
                fill: "none",
                stroke: BE.stroke,
                strokeWidth: "2",
                strokeDasharray: "8 4"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "48",
                y: "184",
                width: "150",
                height: "20",
                rx: "4",
                fill: BE.fill
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "56",
                y: "198",
                fontSize: "11",
                fontWeight: "600",
                fill: BE.text,
                children: "▸ BACKEND / API LAYER"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "70",
                y: "208",
                width: "160",
                height: "70",
                rx: "8",
                fill: BE.fill,
                stroke: BE.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "150",
                y: "237",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: BE.text,
                children: "tRPC Router"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "150",
                y: "255",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Type-safe API calls"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "260",
                y: "208",
                width: "160",
                height: "70",
                rx: "8",
                fill: BE.fill,
                stroke: BE.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "340",
                y: "237",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: BE.text,
                children: "Auth Service"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "340",
                y: "255",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Better-auth · JWT"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "450",
                y: "208",
                width: "160",
                height: "70",
                rx: "8",
                fill: BE.fill,
                stroke: BE.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "530",
                y: "237",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: BE.text,
                children: "Drizzle ORM"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "530",
                y: "255",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Type-safe DB queries"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "640",
                y: "208",
                width: "175",
                height: "70",
                rx: "8",
                fill: BE.fill,
                stroke: BE.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "727",
                y: "237",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: BE.text,
                children: "AI Orchestration"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "727",
                y: "255",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Gemini · Vapi · OpenAI"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "845",
                y: "208",
                width: "150",
                height: "70",
                rx: "8",
                fill: BE.fill,
                stroke: BE.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "920",
                y: "237",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: BE.text,
                children: "Inngest"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "920",
                y: "255",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Job processing · Events"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "1025",
                y: "208",
                width: "120",
                height: "70",
                rx: "8",
                fill: BE.fill,
                stroke: BE.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "1085",
                y: "237",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: BE.text,
                children: "ngrok"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "1085",
                y: "255",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Webhook tunnel"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "150",
                y1: "278",
                x2: "150",
                y2: "338",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "340",
                y1: "278",
                x2: "340",
                y2: "338",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "530",
                y1: "278",
                x2: "530",
                y2: "338",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "727",
                y1: "278",
                x2: "727",
                y2: "338",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "920",
                y1: "278",
                x2: "920",
                y2: "338",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "1085",
                y1: "278",
                x2: "1085",
                y2: "338",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: "340",
                width: "350",
                height: "120",
                rx: "10",
                fill: "none",
                stroke: DB.stroke,
                strokeWidth: "2",
                strokeDasharray: "8 4"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "48",
                y: "334",
                width: "130",
                height: "20",
                rx: "4",
                fill: DB.fill
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "56",
                y: "348",
                fontSize: "11",
                fontWeight: "600",
                fill: DB.text,
                children: "▸ DATA LAYER"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "60",
                y: "358",
                width: "155",
                height: "82",
                rx: "8",
                fill: DB.fill,
                stroke: DB.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "137",
                y: "393",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: DB.text,
                children: "PostgreSQL"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "137",
                y: "411",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Neon · Drizzle ORM"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "137",
                y: "428",
                textAnchor: "middle",
                fontSize: "10",
                fill: DB.text,
                children: "Users · Tasks · Roadmaps"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "230",
                y: "358",
                width: "145",
                height: "82",
                rx: "8",
                fill: DB.fill,
                stroke: DB.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "302",
                y: "393",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: DB.text,
                children: "Firebase"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "302",
                y: "411",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Firestore · Auth"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "302",
                y: "428",
                textAnchor: "middle",
                fontSize: "10",
                fill: DB.text,
                children: "Sessions · User state"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "410",
                y: "340",
                width: "170",
                height: "120",
                rx: "10",
                fill: "none",
                stroke: "#6366f1",
                strokeWidth: "2",
                strokeDasharray: "8 4"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "418",
                y: "334",
                width: "130",
                height: "20",
                rx: "4",
                fill: darkMode ? "#1e1b4b" : "#e0e7ff"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "426",
                y: "348",
                fontSize: "11",
                fontWeight: "600",
                fill: darkMode ? "#818cf8" : "#3730a3",
                children: "▸ AUTH SERVICE"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "425",
                y: "358",
                width: "145",
                height: "82",
                rx: "8",
                fill: darkMode ? "#1e1b4b" : "#e0e7ff",
                stroke: "#6366f1",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "497",
                y: "387",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: darkMode ? "#818cf8" : "#3730a3",
                children: "Better-auth"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "497",
                y: "405",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "OAuth · JWT"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "497",
                y: "423",
                textAnchor: "middle",
                fontSize: "10",
                fill: darkMode ? "#818cf8" : "#3730a3",
                children: "Sessions · Tokens"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "600",
                y: "340",
                width: "400",
                height: "120",
                rx: "10",
                fill: "none",
                stroke: AI.stroke,
                strokeWidth: "2",
                strokeDasharray: "8 4"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "608",
                y: "334",
                width: "130",
                height: "20",
                rx: "4",
                fill: AI.fill
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 137,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "616",
                y: "348",
                fontSize: "11",
                fontWeight: "600",
                fill: AI.text,
                children: "▸ AI SERVICES"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "615",
                y: "358",
                width: "115",
                height: "82",
                rx: "8",
                fill: AI.fill,
                stroke: AI.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "672",
                y: "387",
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "700",
                fill: AI.text,
                children: "Google Gemini"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "672",
                y: "405",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Questions"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "672",
                y: "422",
                textAnchor: "middle",
                fontSize: "10",
                fill: AI.text,
                children: "Roadmaps · Feedback"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "745",
                y: "358",
                width: "115",
                height: "82",
                rx: "8",
                fill: AI.fill,
                stroke: AI.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "802",
                y: "387",
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "700",
                fill: AI.text,
                children: "Vapi.ai"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "802",
                y: "405",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Voice/Text"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "802",
                y: "422",
                textAnchor: "middle",
                fontSize: "10",
                fill: AI.text,
                children: "Interview agent"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 148,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "875",
                y: "358",
                width: "115",
                height: "82",
                rx: "8",
                fill: AI.fill,
                stroke: AI.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "932",
                y: "387",
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "700",
                fill: AI.text,
                children: "OpenAI"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "932",
                y: "405",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "GPT"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 152,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "932",
                y: "422",
                textAnchor: "middle",
                fontSize: "10",
                fill: AI.text,
                children: "Eval · Analysis"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "1020",
                y: "340",
                width: "140",
                height: "120",
                rx: "10",
                fill: "none",
                stroke: RT.stroke,
                strokeWidth: "2",
                strokeDasharray: "8 4"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 156,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "1028",
                y: "334",
                width: "120",
                height: "20",
                rx: "4",
                fill: RT.fill
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 157,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "1036",
                y: "348",
                fontSize: "11",
                fontWeight: "600",
                fill: RT.text,
                children: "▸ REAL-TIME"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 158,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "1035",
                y: "358",
                width: "115",
                height: "82",
                rx: "8",
                fill: RT.fill,
                stroke: RT.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "1092",
                y: "387",
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "700",
                fill: RT.text,
                children: "Stream.io"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 161,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "1092",
                y: "405",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "WebRTC"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 162,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "1092",
                y: "422",
                textAnchor: "middle",
                fontSize: "10",
                fill: RT.text,
                children: "Video · Chat · Calls"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 163,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: "490",
                width: "560",
                height: "80",
                rx: "10",
                fill: "none",
                stroke: EX.stroke,
                strokeWidth: "2",
                strokeDasharray: "8 4"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 166,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "48",
                y: "484",
                width: "160",
                height: "20",
                rx: "4",
                fill: EX.fill
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "56",
                y: "498",
                fontSize: "11",
                fontWeight: "600",
                fill: EX.text,
                children: "▸ EXTERNAL JOB DATA SOURCES"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "60",
                y: "508",
                width: "140",
                height: "52",
                rx: "8",
                fill: EX.fill,
                stroke: EX.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 170,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "130",
                y: "530",
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "700",
                fill: EX.text,
                children: "Job APIs"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 171,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "130",
                y: "548",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "LinkedIn, Indeed"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 172,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "218",
                y: "508",
                width: "140",
                height: "52",
                rx: "8",
                fill: EX.fill,
                stroke: EX.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 174,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "288",
                y: "530",
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "700",
                fill: EX.text,
                children: "Webhooks"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 175,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "288",
                y: "548",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Real-time alerts"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "376",
                y: "508",
                width: "210",
                height: "52",
                rx: "8",
                fill: EX.fill,
                stroke: EX.stroke,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 178,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "481",
                y: "530",
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "700",
                fill: EX.text,
                children: "Market Data APIs"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 179,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "481",
                y: "548",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Salary, trends, skills"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "130",
                y1: "490",
                x2: "920",
                y2: "278",
                stroke: arrowColor,
                strokeWidth: "1",
                strokeDasharray: "5,4",
                markerEnd: "url(#sa-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 183,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "620",
                y: "490",
                width: "540",
                height: "80",
                rx: "10",
                fill: darkMode ? "#1c1917" : "#fafaf9",
                stroke: darkMode ? "#57534e" : "#d6d3d1",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "890",
                y: "520",
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: darkMode ? "#e7e5e4" : "#292524",
                children: "📨 Notification Service"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "890",
                y: "540",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Job alerts · Interview feedback · Daily reminders · Progress reports"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "890",
                y: "558",
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Push · Email · In-app (Inngest workflows)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: "595",
                width: "1120",
                height: "145",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: clusterStroke,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 192,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "618",
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "Legend"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 193,
                columnNumber: 7
            }, this),
            [
                {
                    x: 60,
                    color: FE,
                    label: "Frontend (Next.js on Vercel)"
                },
                {
                    x: 310,
                    color: BE,
                    label: "Backend / API Layer"
                },
                {
                    x: 560,
                    color: DB,
                    label: "Databases (Neon, Firebase)"
                },
                {
                    x: 810,
                    color: AI,
                    label: "AI Services (Gemini, Vapi, OpenAI)"
                }
            ].map(({ x, color, label })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: x,
                            y: "628",
                            width: "14",
                            height: "14",
                            rx: "3",
                            fill: color.fill,
                            stroke: color.stroke,
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                            lineNumber: 202,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: x + 20,
                            y: "640",
                            fontSize: "11",
                            fill: labelColor,
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                            lineNumber: 203,
                            columnNumber: 11
                        }, this)
                    ]
                }, label, true, {
                    fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                    lineNumber: 201,
                    columnNumber: 9
                }, this)),
            [
                {
                    x: 60,
                    color: RT,
                    label: "Real-time (Stream.io)"
                },
                {
                    x: 310,
                    color: EX,
                    label: "External APIs & Data Sources"
                },
                {
                    x: 560,
                    fill: darkMode ? "#1e1b4b" : "#e0e7ff",
                    stroke: "#6366f1",
                    text: darkMode ? "#818cf8" : "#3730a3",
                    label: "Auth (Better-auth)"
                }
            ].map(({ x, color, fill, stroke, text: t, label })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: x,
                            y: "656",
                            width: "14",
                            height: "14",
                            rx: "3",
                            fill: color ? color.fill : fill,
                            stroke: color ? color.stroke : stroke,
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                            lineNumber: 213,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: x + 20,
                            y: "668",
                            fontSize: "11",
                            fill: labelColor,
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                            lineNumber: 217,
                            columnNumber: 11
                        }, this)
                    ]
                }, label, true, {
                    fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                    lineNumber: 212,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "700",
                fontSize: "11",
                fill: labelColor,
                children: "━━━━"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 221,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "84",
                y: "700",
                fontSize: "11",
                fill: labelColor,
                children: "HTTP / tRPC API calls (synchronous)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 222,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "718",
                fontSize: "11",
                fill: labelColor,
                children: "╌╌╌╌"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 223,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "84",
                y: "718",
                fontSize: "11",
                fill: labelColor,
                children: "Event-driven / async flow (Inngest, webhooks)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 224,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "550",
                y: "700",
                fontSize: "11",
                fill: labelColor,
                children: "Arrows show data flow direction →"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 225,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "550",
                y: "718",
                fontSize: "11",
                fill: labelColor,
                children: "Dashed clusters group related services"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/SystemArchitecture.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/UserJourney.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UserJourney
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
const STEPS = [
    {
        id: 1,
        label: "Discovery",
        sub: "Landing Page · Marketing",
        color: "#3b82f6",
        bg: "#dbeafe",
        darkBg: "#1e3a5f"
    },
    {
        id: 2,
        label: "Sign Up / Login",
        sub: "Better-auth · OAuth 2.0",
        color: "#6366f1",
        bg: "#e0e7ff",
        darkBg: "#1e1b4b"
    },
    {
        id: 3,
        label: "Profile Setup",
        sub: "Career goal · Skills · Experience",
        color: "#0891b2",
        bg: "#cffafe",
        darkBg: "#164e63"
    },
    {
        id: 4,
        label: "Skill Assessment",
        sub: "AI evaluates baseline · Readiness score",
        color: "#d97706",
        bg: "#fef3c7",
        darkBg: "#451a03"
    },
    {
        id: 5,
        label: "AI Roadmap Generation",
        sub: "Gemini creates personalized learning plan",
        color: "#9333ea",
        bg: "#f3e8ff",
        darkBg: "#3b0764"
    },
    {
        id: 6,
        label: "Main Dashboard",
        sub: "Progress · Tasks · Opportunities · Analytics",
        color: "#0E3B2F",
        bg: "#dcfce7",
        darkBg: "#14532d"
    }
];
const BRANCHES = [
    {
        id: "A",
        label: "Daily Learning",
        color: "#059669",
        bg: "#d1fae5",
        darkBg: "#064e3b",
        steps: [
            "Browse Learning Modules",
            "Complete AI-guided Tasks",
            "Take Quizzes & Assessments",
            "Get Instant AI Feedback",
            "Track Topic Mastery"
        ]
    },
    {
        id: "B",
        label: "Mock Interview Prep",
        color: "#dc2626",
        bg: "#fee2e2",
        darkBg: "#450a0a",
        steps: [
            "Select Role / Domain",
            "AI Generates Questions",
            "Voice/Text via Vapi.ai",
            "Real-time Evaluation",
            "Detailed Report Generated"
        ]
    },
    {
        id: "C",
        label: "Job Opportunity",
        color: "#d97706",
        bg: "#fef3c7",
        darkBg: "#451a03",
        steps: [
            "View Live Job Feed",
            "Filter by Skills Match",
            "Check Readiness Score",
            "Save / Apply to Jobs",
            "Get Interview Tips"
        ]
    }
];
function UserJourney({ darkMode }) {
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
    const branchXs = [
        100,
        450,
        800
    ];
    const endY = branchY + BRANCHES[0].steps.length * branchGap + 80;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 1200 ${endY + 120}`,
        width: "1200",
        height: endY + 120,
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "uj-arrow",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/UserJourney.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "uj-arrow-blue",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#059669"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/UserJourney.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "uj-arrow-red",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#dc2626"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/UserJourney.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "uj-arrow-amber",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#d97706"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/UserJourney.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/UserJourney.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "600",
                y: "30",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — User Journey Flowchart"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/UserJourney.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                cx: mainX,
                cy: topY - 5,
                rx: "60",
                ry: "22",
                fill: "#0E3B2F"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/UserJourney.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: mainX,
                y: topY - 1,
                textAnchor: "middle",
                dominantBaseline: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: "white",
                children: "START"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/UserJourney.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            STEPS.map((step, i)=>{
                const y = topY + 30 + i * gap;
                const fillColor = darkMode ? step.darkBg : step.bg;
                const prevCy = i === 0 ? topY + 17 : topY + 30 + (i - 1) * gap + stepH / 2;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        i === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: mainX,
                            y1: topY + 17,
                            x2: mainX,
                            y2: y,
                            stroke: arrowColor,
                            strokeWidth: "2",
                            markerEnd: "url(#uj-arrow)"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 104,
                            columnNumber: 15
                        }, this),
                        i > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: mainX,
                            y1: topY + 30 + (i - 1) * gap + stepH,
                            x2: mainX,
                            y2: y,
                            stroke: arrowColor,
                            strokeWidth: "2",
                            markerEnd: "url(#uj-arrow)"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 107,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: mainX - stepW / 2,
                            y: y,
                            width: stepW,
                            height: stepH,
                            rx: "10",
                            fill: fillColor,
                            stroke: step.color,
                            strokeWidth: "2"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 109,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX,
                            y: y + 24,
                            textAnchor: "middle",
                            fontSize: "14",
                            fontWeight: "700",
                            fill: step.color,
                            children: [
                                step.id,
                                ". ",
                                step.label
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 110,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX,
                            y: y + 44,
                            textAnchor: "middle",
                            fontSize: "11",
                            fill: labelColor,
                            children: step.sub
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 113,
                            columnNumber: 13
                        }, this)
                    ]
                }, step.id, true, {
                    fileName: "[project]/components/diagrams/UserJourney.tsx",
                    lineNumber: 102,
                    columnNumber: 11
                }, this);
            }),
            (()=>{
                const lastStepY = topY + 30 + (STEPS.length - 1) * gap + stepH;
                const dY = lastStepY + 25;
                const dX = mainX;
                const dW = 160;
                const dH = 48;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: mainX,
                            y1: lastStepY,
                            x2: mainX,
                            y2: dY,
                            stroke: arrowColor,
                            strokeWidth: "2",
                            markerEnd: "url(#uj-arrow)"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 127,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: `${dX},${dY} ${dX + dW / 2},${dY + dH / 2} ${dX},${dY + dH} ${dX - dW / 2},${dY + dH / 2}`,
                            fill: darkMode ? "#1c2a3a" : "#f0f9ff",
                            stroke: "#38bdf8",
                            strokeWidth: "2"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 128,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: dX,
                            y: dY + dH / 2 + 1,
                            textAnchor: "middle",
                            dominantBaseline: "middle",
                            fontSize: "12",
                            fontWeight: "600",
                            fill: darkMode ? "#38bdf8" : "#0284c7",
                            children: "User chooses..."
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 134,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/diagrams/UserJourney.tsx",
                    lineNumber: 126,
                    columnNumber: 11
                }, this);
            })(),
            BRANCHES.map((branch, bi)=>{
                const decisionBaseY = topY + 30 + (STEPS.length - 1) * gap + stepH + 25 + 24;
                const bx = branchXs[bi] + branchW / 2;
                const headerY = decisionBaseY + 40;
                const arrowMarker = bi === 0 ? "url(#uj-arrow-blue)" : bi === 1 ? "url(#uj-arrow-red)" : "url(#uj-arrow-amber)";
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: mainX,
                            y1: decisionBaseY + 16,
                            x2: bx,
                            y2: decisionBaseY + 16,
                            stroke: branch.color,
                            strokeWidth: "1.5",
                            strokeDasharray: "5,3"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 151,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: bx,
                            y1: decisionBaseY + 16,
                            x2: bx,
                            y2: headerY,
                            stroke: branch.color,
                            strokeWidth: "1.5",
                            markerEnd: arrowMarker
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 160,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: branchXs[bi],
                            y: headerY,
                            width: branchW,
                            height: 50,
                            rx: "8",
                            fill: darkMode ? branch.darkBg : branch.bg,
                            stroke: branch.color,
                            strokeWidth: "2"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 171,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: bx,
                            y: headerY + 20,
                            textAnchor: "middle",
                            fontSize: "13",
                            fontWeight: "700",
                            fill: branch.color,
                            children: [
                                "Path ",
                                branch.id,
                                ": ",
                                branch.label
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 172,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: bx,
                            y: headerY + 38,
                            textAnchor: "middle",
                            fontSize: "10",
                            fill: labelColor,
                            children: "↓ Sequential steps"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 173,
                            columnNumber: 13
                        }, this),
                        branch.steps.map((s, si)=>{
                            const sy = headerY + 50 + si * branchGap + 8;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: bx,
                                        y1: sy - 8,
                                        x2: bx,
                                        y2: sy,
                                        stroke: branch.color,
                                        strokeWidth: "1.5",
                                        markerEnd: arrowMarker
                                    }, void 0, false, {
                                        fileName: "[project]/components/diagrams/UserJourney.tsx",
                                        lineNumber: 180,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: branchXs[bi] + 10,
                                        y: sy,
                                        width: branchW - 20,
                                        height: branchStepH,
                                        rx: "6",
                                        fill: darkMode ? "#1f2937" : "#f8fafc",
                                        stroke: branch.color,
                                        strokeWidth: "1"
                                    }, void 0, false, {
                                        fileName: "[project]/components/diagrams/UserJourney.tsx",
                                        lineNumber: 181,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                        x: bx,
                                        y: sy + branchStepH / 2 + 1,
                                        textAnchor: "middle",
                                        dominantBaseline: "middle",
                                        fontSize: "12",
                                        fill: darkMode ? "#e5e7eb" : "#1e293b",
                                        children: [
                                            si + 1,
                                            ". ",
                                            s
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/diagrams/UserJourney.tsx",
                                        lineNumber: 182,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, s, true, {
                                fileName: "[project]/components/diagrams/UserJourney.tsx",
                                lineNumber: 179,
                                columnNumber: 17
                            }, this);
                        })
                    ]
                }, branch.id, true, {
                    fileName: "[project]/components/diagrams/UserJourney.tsx",
                    lineNumber: 149,
                    columnNumber: 11
                }, this);
            }),
            (()=>{
                const lastBranchY = topY + 30 + (STEPS.length - 1) * gap + stepH + 25 + 24 + 40 + 50 + BRANCHES[0].steps.length * branchGap + 8 + branchStepH + 16;
                const analyticsY = lastBranchY + 20;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        branchXs.map((bx, bi)=>{
                            const endStepY = topY + 30 + (STEPS.length - 1) * gap + stepH + 25 + 24 + 40 + 50 + (BRANCHES[0].steps.length - 1) * branchGap + 8 + branchStepH;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: bx + branchW / 2,
                                        y1: endStepY,
                                        x2: bx + branchW / 2,
                                        y2: analyticsY + 15,
                                        stroke: BRANCHES[bi].color,
                                        strokeWidth: "1",
                                        strokeDasharray: "4,3"
                                    }, void 0, false, {
                                        fileName: "[project]/components/diagrams/UserJourney.tsx",
                                        lineNumber: 200,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: bx + branchW / 2,
                                        y1: analyticsY + 15,
                                        x2: mainX,
                                        y2: analyticsY + 15,
                                        stroke: arrowColor,
                                        strokeWidth: "1",
                                        strokeDasharray: "4,3"
                                    }, void 0, false, {
                                        fileName: "[project]/components/diagrams/UserJourney.tsx",
                                        lineNumber: 201,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, bi, true, {
                                fileName: "[project]/components/diagrams/UserJourney.tsx",
                                lineNumber: 199,
                                columnNumber: 17
                            }, this);
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: mainX,
                            y1: analyticsY + 15,
                            x2: mainX,
                            y2: analyticsY + 20,
                            stroke: arrowColor,
                            strokeWidth: "2",
                            markerEnd: "url(#uj-arrow)"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 205,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: mainX - 200,
                            y: analyticsY + 20,
                            width: "400",
                            height: "60",
                            rx: "10",
                            fill: darkMode ? "#14532d" : "#dcfce7",
                            stroke: "#16a34a",
                            strokeWidth: "2"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 206,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX,
                            y: analyticsY + 45,
                            textAnchor: "middle",
                            fontSize: "14",
                            fontWeight: "700",
                            fill: darkMode ? "#86efac" : "#15803d",
                            children: "📊 Progress Analytics & Feedback"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 207,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX,
                            y: analyticsY + 62,
                            textAnchor: "middle",
                            fontSize: "11",
                            fill: labelColor,
                            children: "Skill gaps · Recommendations · Readiness score"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 208,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: mainX,
                            y1: analyticsY + 80,
                            x2: mainX,
                            y2: analyticsY + 110,
                            stroke: arrowColor,
                            strokeWidth: "2",
                            markerEnd: "url(#uj-arrow)"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 210,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                            cx: mainX,
                            cy: analyticsY + 125,
                            rx: "80",
                            ry: "22",
                            fill: "#0E3B2F"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 211,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX,
                            y: analyticsY + 129,
                            textAnchor: "middle",
                            dominantBaseline: "middle",
                            fontSize: "13",
                            fontWeight: "700",
                            fill: "white",
                            children: "🎯 JOB PLACEMENT"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 212,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/diagrams/UserJourney.tsx",
                    lineNumber: 195,
                    columnNumber: 11
                }, this);
            })(),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "20",
                y: endY + 10,
                width: "1160",
                height: "90",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: borderColor,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/UserJourney.tsx",
                lineNumber: 218,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "40",
                y: endY + 30,
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "Legend"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/UserJourney.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, this),
            [
                {
                    x: 40,
                    fill: darkMode ? "#1e3a5f" : "#dbeafe",
                    stroke: "#3b82f6",
                    label: "User interaction / choice"
                },
                {
                    x: 320,
                    fill: darkMode ? "#1e1b4b" : "#e0e7ff",
                    stroke: "#6366f1",
                    label: "Authentication / Security"
                },
                {
                    x: 600,
                    fill: darkMode ? "#451a03" : "#fef3c7",
                    stroke: "#d97706",
                    label: "AI-powered steps"
                },
                {
                    x: 880,
                    fill: darkMode ? "#14532d" : "#dcfce7",
                    stroke: "#16a34a",
                    label: "Outcome / Analytics"
                }
            ].map(({ x, fill, stroke, label })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: x,
                            y: endY + 42,
                            width: "14",
                            height: "14",
                            rx: "3",
                            fill: fill,
                            stroke: stroke,
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 227,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: x + 20,
                            y: endY + 54,
                            fontSize: "11",
                            fill: labelColor,
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/UserJourney.tsx",
                            lineNumber: 228,
                            columnNumber: 11
                        }, this)
                    ]
                }, label, true, {
                    fileName: "[project]/components/diagrams/UserJourney.tsx",
                    lineNumber: 226,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "40",
                y: endY + 80,
                fontSize: "11",
                fill: labelColor,
                children: "↓ Vertical arrows = sequential flow   ╌╌╌ Dashed = optional / async   ◇ Diamond = decision point"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/UserJourney.tsx",
                lineNumber: 231,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/UserJourney.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/ComponentInteraction.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ComponentInteraction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function ComponentInteraction({ darkMode }) {
    const bg = darkMode ? "#0d1f17" : "#ffffff";
    const titleColor = darkMode ? "#f9fafb" : "#0f172a";
    const labelColor = darkMode ? "#9ca3af" : "#64748b";
    const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
    const FE = {
        fill: darkMode ? "#1e3a5f" : "#dbeafe",
        stroke: "#3b82f6",
        text: darkMode ? "#93c5fd" : "#1e40af"
    };
    const Hook = {
        fill: darkMode ? "#1e1b4b" : "#e0e7ff",
        stroke: "#6366f1",
        text: darkMode ? "#818cf8" : "#3730a3"
    };
    const API = {
        fill: darkMode ? "#14532d" : "#dcfce7",
        stroke: "#16a34a",
        text: darkMode ? "#86efac" : "#15803d"
    };
    const DB = {
        fill: darkMode ? "#3b0764" : "#ede9fe",
        stroke: "#7c3aed",
        text: darkMode ? "#c4b5fd" : "#5b21b6"
    };
    const AI = {
        fill: darkMode ? "#451a03" : "#fef3c7",
        stroke: "#d97706",
        text: darkMode ? "#fcd34d" : "#92400e"
    };
    const RT = {
        fill: darkMode ? "#064e3b" : "#d1fae5",
        stroke: "#059669",
        text: darkMode ? "#6ee7b7" : "#065f46"
    };
    const rows = [
        {
            title: "BROWSER / CLIENT",
            color: FE.stroke,
            bgColor: "#eff6ff",
            darkBgColor: "#0f172a",
            items: [
                {
                    label: "Landing Page",
                    sub: "Marketing · Jobs · Guide",
                    color: FE
                },
                {
                    label: "Dashboard UI",
                    sub: "Progress · Roadmap · Tasks",
                    color: FE
                },
                {
                    label: "Interview UI",
                    sub: "Voice · Chat · Stream.io",
                    color: FE
                },
                {
                    label: "Job Board",
                    sub: "Search · Filter · Apply",
                    color: FE
                }
            ]
        },
        {
            title: "REACT HOOKS / STATE",
            color: Hook.stroke,
            bgColor: "#eef2ff",
            darkBgColor: "#1e1b4b",
            items: [
                {
                    label: "useTRPC()",
                    sub: "Type-safe API calls",
                    color: Hook
                },
                {
                    label: "useAuth()",
                    sub: "Session management",
                    color: Hook
                },
                {
                    label: "useStream()",
                    sub: "Video / chat state",
                    color: Hook
                },
                {
                    label: "useProgress()",
                    sub: "Analytics & metrics",
                    color: Hook
                }
            ]
        },
        {
            title: "tRPC API ROUTES (Next.js API Layer)",
            color: API.stroke,
            bgColor: "#f0fdf4",
            darkBgColor: "#052e16",
            items: [
                {
                    label: "auth.router",
                    sub: "login · register · session",
                    color: API
                },
                {
                    label: "user.router",
                    sub: "profile · skills · goals",
                    color: API
                },
                {
                    label: "interview.router",
                    sub: "create · evaluate · report",
                    color: API
                },
                {
                    label: "jobs.router",
                    sub: "list · filter · match",
                    color: API
                },
                {
                    label: "tasks.router",
                    sub: "daily · progress · complete",
                    color: API
                }
            ]
        },
        {
            title: "AI ORCHESTRATION LAYER",
            color: AI.stroke,
            bgColor: "#fffbeb",
            darkBgColor: "#1c0a00",
            items: [
                {
                    label: "Gemini API",
                    sub: "Questions · Roadmaps · Eval",
                    color: AI
                },
                {
                    label: "Vapi.ai SDK",
                    sub: "Voice session management",
                    color: AI
                },
                {
                    label: "OpenAI GPT",
                    sub: "Analysis · Scoring",
                    color: AI
                },
                {
                    label: "Inngest Agent",
                    sub: "Job processing events",
                    color: AI
                }
            ]
        },
        {
            title: "DATA PERSISTENCE LAYER",
            color: DB.stroke,
            bgColor: "#faf5ff",
            darkBgColor: "#1a0533",
            items: [
                {
                    label: "Drizzle ORM",
                    sub: "Type-safe SQL queries",
                    color: DB
                },
                {
                    label: "Neon PostgreSQL",
                    sub: "Users · Tasks · Roadmaps",
                    color: DB
                },
                {
                    label: "Firebase Auth",
                    sub: "Sessions · Tokens · OAuth",
                    color: DB
                },
                {
                    label: "Firestore",
                    sub: "Real-time user state",
                    color: DB
                }
            ]
        },
        {
            title: "REAL-TIME / EXTERNAL",
            color: RT.stroke,
            bgColor: "#f0fdf4",
            darkBgColor: "#022c22",
            items: [
                {
                    label: "Stream.io SDK",
                    sub: "WebRTC video · Chat",
                    color: RT
                },
                {
                    label: "Job APIs",
                    sub: "LinkedIn · Indeed webhooks",
                    color: RT
                },
                {
                    label: "ngrok tunnel",
                    sub: "Local webhook dev",
                    color: RT
                }
            ]
        }
    ];
    const rowH = 100;
    const rowPadY = 14;
    const itemW = 190;
    const itemH = 64;
    const startX = 40;
    const svgW = 1200;
    let currentY = 55;
    const renderedRows = [];
    rows.forEach((row, ri)=>{
        const clusterBg = darkMode ? row.darkBgColor : row.bgColor;
        const totalW = svgW - startX * 2;
        const clusterH = rowH;
        const y = currentY;
        renderedRows.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: startX,
                    y: y,
                    width: totalW,
                    height: clusterH,
                    rx: "8",
                    fill: clusterBg,
                    stroke: row.color,
                    strokeWidth: "1.5"
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                    lineNumber: 115,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: startX + 12,
                    y: y + 18,
                    fontSize: "11",
                    fontWeight: "700",
                    fill: row.color,
                    children: row.title
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                    lineNumber: 117,
                    columnNumber: 9
                }, this),
                row.items.map((item, ii)=>{
                    const ix = startX + 16 + ii * (itemW + 12);
                    const iy = y + 26;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: ix,
                                y: iy,
                                width: itemW,
                                height: itemH,
                                rx: "6",
                                fill: item.color.fill,
                                stroke: item.color.stroke,
                                strokeWidth: "1.5"
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                                lineNumber: 124,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: ix + itemW / 2,
                                y: iy + 24,
                                textAnchor: "middle",
                                fontSize: "12",
                                fontWeight: "700",
                                fill: item.color.text,
                                children: item.label
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                                lineNumber: 126,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: ix + itemW / 2,
                                y: iy + 42,
                                textAnchor: "middle",
                                fontSize: "10",
                                fill: labelColor,
                                children: item.sub
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                                lineNumber: 127,
                                columnNumber: 15
                            }, this)
                        ]
                    }, item.label, true, {
                        fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                        lineNumber: 123,
                        columnNumber: 13
                    }, this);
                }),
                ri < rows.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: svgW / 2,
                        y1: y + clusterH,
                        x2: svgW / 2,
                        y2: y + clusterH + 16,
                        stroke: arrowColor,
                        strokeWidth: "2",
                        markerEnd: "url(#ci-arrow)"
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                        lineNumber: 135,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                    lineNumber: 134,
                    columnNumber: 11
                }, this)
            ]
        }, row.title, true, {
            fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
            lineNumber: 114,
            columnNumber: 7
        }, this));
        currentY += clusterH + 24;
    });
    // Add bidirectional labels on arrows
    const arrowLabels = [
        {
            y: 55 + rowH + 4,
            label: "React state updates → API mutations | ← Response data / errors"
        },
        {
            y: 55 + (rowH + 24) * 2 - 20,
            label: "Hook calls router procedures | ← Type-safe responses"
        },
        {
            y: 55 + (rowH + 24) * 3 - 20,
            label: "Router invokes AI SDK | ← Generated content"
        },
        {
            y: 55 + (rowH + 24) * 4 - 20,
            label: "ORM executes queries | ← Typed results"
        },
        {
            y: 55 + (rowH + 24) * 5 - 20,
            label: "Real-time events pushed back ↑ via WebSocket / SSE"
        }
    ];
    const svgH = currentY + 110;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 1200 ${svgH}`,
        width: "1200",
        height: svgH,
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                    id: "ci-arrow",
                    markerWidth: "10",
                    markerHeight: "7",
                    refX: "9",
                    refY: "3.5",
                    orient: "auto",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                        points: "0 0, 10 3.5, 0 7",
                        fill: arrowColor
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                        lineNumber: 166,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                    lineNumber: 165,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "600",
                y: "30",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — Component Interaction Diagram"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                lineNumber: 170,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "600",
                y: "50",
                textAnchor: "middle",
                fontSize: "12",
                fill: labelColor,
                children: "How frontend components, hooks, API routes, AI services, and databases communicate"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                lineNumber: 173,
                columnNumber: 7
            }, this),
            renderedRows,
            arrowLabels.map((a, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: "600",
                    y: a.y,
                    textAnchor: "middle",
                    fontSize: "9",
                    fill: labelColor,
                    children: a.label
                }, i, false, {
                    fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                    lineNumber: 180,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: svgH - 95,
                width: "1120",
                height: "80",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: darkMode ? "#374151" : "#e2e8f0",
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 75,
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "Communication Patterns"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 58,
                fontSize: "11",
                fill: labelColor,
                children: "→ Synchronous: tRPC (HTTP/WebSocket) — fully typed, end-to-end type safety from API to UI"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 42,
                fontSize: "11",
                fill: labelColor,
                children: "⇌ Real-time: Stream.io WebRTC + Firestore listeners — push updates to connected clients"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 26,
                fontSize: "11",
                fill: labelColor,
                children: "⟳ Async: Inngest event-driven workflows — background job processing, retry logic, webhooks"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/ComponentInteraction.tsx",
        lineNumber: 157,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/DatabaseSchema.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DatabaseSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function DatabaseSchema({ darkMode }) {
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
    const tables = [
        {
            name: "users",
            x: 60,
            y: 80,
            w: 240,
            color: "#3b82f6",
            bg: "#dbeafe",
            darkBg: "#1e3a5f",
            fields: [
                {
                    name: "id",
                    type: "UUID",
                    key: "PK"
                },
                {
                    name: "email",
                    type: "VARCHAR(255)",
                    key: "UK"
                },
                {
                    name: "name",
                    type: "VARCHAR(255)"
                },
                {
                    name: "career_goal",
                    type: "TEXT"
                },
                {
                    name: "current_skills",
                    type: "JSONB"
                },
                {
                    name: "readiness_score",
                    type: "FLOAT"
                },
                {
                    name: "created_at",
                    type: "TIMESTAMP"
                },
                {
                    name: "updated_at",
                    type: "TIMESTAMP"
                }
            ]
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
                {
                    name: "id",
                    type: "UUID",
                    key: "PK"
                },
                {
                    name: "user_id",
                    type: "UUID",
                    key: "FK"
                },
                {
                    name: "role",
                    type: "VARCHAR(255)"
                },
                {
                    name: "target_skills",
                    type: "JSONB"
                },
                {
                    name: "milestones",
                    type: "JSONB"
                },
                {
                    name: "duration_weeks",
                    type: "INTEGER"
                },
                {
                    name: "status",
                    type: "VARCHAR(50)"
                },
                {
                    name: "created_at",
                    type: "TIMESTAMP"
                }
            ]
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
                {
                    name: "id",
                    type: "UUID",
                    key: "PK"
                },
                {
                    name: "user_id",
                    type: "UUID",
                    key: "FK"
                },
                {
                    name: "roadmap_id",
                    type: "UUID",
                    key: "FK"
                },
                {
                    name: "title",
                    type: "TEXT"
                },
                {
                    name: "description",
                    type: "TEXT"
                },
                {
                    name: "type",
                    type: "VARCHAR(50)"
                },
                {
                    name: "status",
                    type: "VARCHAR(50)"
                },
                {
                    name: "due_date",
                    type: "DATE"
                },
                {
                    name: "completed_at",
                    type: "TIMESTAMP"
                },
                {
                    name: "score",
                    type: "FLOAT"
                }
            ]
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
                {
                    name: "id",
                    type: "UUID",
                    key: "PK"
                },
                {
                    name: "user_id",
                    type: "UUID",
                    key: "FK"
                },
                {
                    name: "role",
                    type: "VARCHAR(255)"
                },
                {
                    name: "questions",
                    type: "JSONB"
                },
                {
                    name: "answers",
                    type: "JSONB"
                },
                {
                    name: "scores",
                    type: "JSONB"
                },
                {
                    name: "feedback",
                    type: "TEXT"
                },
                {
                    name: "overall_score",
                    type: "FLOAT"
                },
                {
                    name: "duration_mins",
                    type: "INTEGER"
                },
                {
                    name: "created_at",
                    type: "TIMESTAMP"
                }
            ]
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
                {
                    name: "id",
                    type: "UUID",
                    key: "PK"
                },
                {
                    name: "title",
                    type: "VARCHAR(255)"
                },
                {
                    name: "company",
                    type: "VARCHAR(255)"
                },
                {
                    name: "description",
                    type: "TEXT"
                },
                {
                    name: "required_skills",
                    type: "JSONB"
                },
                {
                    name: "level",
                    type: "VARCHAR(50)"
                },
                {
                    name: "location",
                    type: "VARCHAR(255)"
                },
                {
                    name: "salary_range",
                    type: "VARCHAR(100)"
                },
                {
                    name: "source_url",
                    type: "TEXT"
                },
                {
                    name: "posted_at",
                    type: "TIMESTAMP"
                }
            ]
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
                {
                    name: "id",
                    type: "UUID",
                    key: "PK"
                },
                {
                    name: "user_id",
                    type: "UUID",
                    key: "FK"
                },
                {
                    name: "job_id",
                    type: "UUID",
                    key: "FK"
                },
                {
                    name: "match_score",
                    type: "FLOAT"
                },
                {
                    name: "skill_gaps",
                    type: "JSONB"
                },
                {
                    name: "status",
                    type: "VARCHAR(50)"
                },
                {
                    name: "notified_at",
                    type: "TIMESTAMP"
                },
                {
                    name: "applied_at",
                    type: "TIMESTAMP"
                }
            ]
        }
    ];
    const getTableH = (t)=>headerH + t.fields.length * fieldH + 4;
    const renderTable = (t)=>{
        const h = getTableH(t);
        const fillBg = darkMode ? t.darkBg : t.bg;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: t.x,
                    y: t.y,
                    width: t.w,
                    height: h,
                    rx: "8",
                    fill: rowBg,
                    stroke: t.color,
                    strokeWidth: "2"
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                    lineNumber: 162,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: t.x,
                    y: t.y,
                    width: t.w,
                    height: headerH,
                    rx: "8",
                    fill: fillBg
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                    lineNumber: 163,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: t.x,
                    y: t.y + headerH - 8,
                    width: t.w,
                    height: 8,
                    fill: fillBg
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                    lineNumber: 164,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: t.x + t.w / 2,
                    y: t.y + 22,
                    textAnchor: "middle",
                    fontSize: "14",
                    fontWeight: "800",
                    fill: t.color,
                    children: t.name
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                    lineNumber: 165,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: t.x + t.w / 2,
                    y: t.y + 36,
                    textAnchor: "middle",
                    fontSize: "10",
                    fill: t.color,
                    opacity: "0.8",
                    children: "TABLE"
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                    lineNumber: 168,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: t.x,
                    y1: t.y + headerH,
                    x2: t.x + t.w,
                    y2: t.y + headerH,
                    stroke: t.color,
                    strokeWidth: "1"
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                    lineNumber: 173,
                    columnNumber: 9
                }, this),
                t.fields.map((f, fi)=>{
                    const fy = t.y + headerH + fi * fieldH;
                    const alt = fi % 2 === 0;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: t.x + 1,
                                y: fy,
                                width: t.w - 2,
                                height: fieldH,
                                fill: alt ? darkMode ? "#1a2535" : "#f9fafb" : rowAlt
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                                lineNumber: 181,
                                columnNumber: 15
                            }, this),
                            f.key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: t.x + 6,
                                y: fy + 7,
                                width: 24,
                                height: 14,
                                rx: "3",
                                fill: f.key === "PK" ? t.color : "#6366f1"
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                                lineNumber: 184,
                                columnNumber: 17
                            }, this),
                            f.key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: t.x + 18,
                                y: fy + 18,
                                textAnchor: "middle",
                                fontSize: "8",
                                fontWeight: "800",
                                fill: "white",
                                children: f.key
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                                lineNumber: 188,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: f.key ? t.x + 36 : t.x + 10,
                                y: fy + 18,
                                fontSize: "11",
                                fontWeight: f.key ? "700" : "400",
                                fill: textColor,
                                children: f.name
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                                lineNumber: 190,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: t.x + t.w - 6,
                                y: fy + 18,
                                textAnchor: "end",
                                fontSize: "10",
                                fill: labelColor,
                                children: f.type
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                                lineNumber: 191,
                                columnNumber: 15
                            }, this)
                        ]
                    }, f.name, true, {
                        fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                        lineNumber: 180,
                        columnNumber: 13
                    }, this);
                })
            ]
        }, t.name, true, {
            fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
            lineNumber: 160,
            columnNumber: 7
        }, this);
    };
    // Relationship lines
    const relationships = [
        // users → learning_roadmaps
        {
            x1: 300,
            y1: 160,
            x2: 380,
            y2: 120,
            label: "1 : N",
            color: "#16a34a"
        },
        // users → daily_tasks
        {
            x1: 300,
            y1: 180,
            x2: 700,
            y2: 140,
            label: "1 : N",
            color: "#d97706"
        },
        // users → mock_interviews
        {
            x1: 120,
            y1: 80 + getTableH(tables[0]),
            x2: 120,
            y2: 450,
            label: "1 : N",
            color: "#dc2626"
        },
        // users → user_job_matches
        {
            x1: 300,
            y1: 200,
            x2: 380,
            y2: 450,
            label: "1 : N",
            color: "#059669"
        },
        // job_opportunities → user_job_matches
        {
            x1: 700,
            y1: 530,
            x2: 620,
            y2: 530,
            label: "1 : N",
            color: "#059669"
        },
        // learning_roadmaps → daily_tasks
        {
            x1: 620,
            y1: 140,
            x2: 700,
            y2: 160,
            label: "1 : N",
            color: "#d97706"
        }
    ];
    const totalH = 800;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 1080 ${totalH}`,
        width: "1080",
        height: totalH,
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "db-arrow",
                        markerWidth: "8",
                        markerHeight: "6",
                        refX: "7",
                        refY: "3",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 8 3, 0 6",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                            lineNumber: 227,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                        lineNumber: 226,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "db-arrow-green",
                        markerWidth: "8",
                        markerHeight: "6",
                        refX: "7",
                        refY: "3",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 8 3, 0 6",
                            fill: "#16a34a"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                            lineNumber: 230,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                        lineNumber: 229,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 225,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "540",
                y: "32",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — Database Schema (ER Diagram)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "540",
                y: "52",
                textAnchor: "middle",
                fontSize: "12",
                fill: labelColor,
                children: "PostgreSQL (Neon) with Drizzle ORM — 6 core tables"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 237,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "300",
                y1: "150",
                x2: "380",
                y2: "120",
                stroke: "#16a34a",
                strokeWidth: "1.5",
                strokeDasharray: "4,3",
                markerEnd: "url(#db-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 242,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "330",
                y: "125",
                fontSize: "10",
                fill: "#16a34a",
                children: "1:N"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 243,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "300",
                y1: "170",
                x2: "700",
                y2: "130",
                stroke: "#d97706",
                strokeWidth: "1.5",
                strokeDasharray: "4,3",
                markerEnd: "url(#db-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 245,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "480",
                y: "140",
                fontSize: "10",
                fill: "#d97706",
                children: "1:N"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 246,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "120",
                y1: 80 + getTableH(tables[0]),
                x2: "120",
                y2: "450",
                stroke: "#dc2626",
                strokeWidth: "1.5",
                strokeDasharray: "4,3",
                markerEnd: "url(#db-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "128",
                y: "420",
                fontSize: "10",
                fill: "#dc2626",
                children: "1:N"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 249,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "280",
                y1: 80 + getTableH(tables[0]) - 30,
                x2: "480",
                y2: "450",
                stroke: "#059669",
                strokeWidth: "1.5",
                strokeDasharray: "4,3",
                markerEnd: "url(#db-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 251,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "365",
                y: "425",
                fontSize: "10",
                fill: "#059669",
                children: "1:N"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 252,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "700",
                y1: "510",
                x2: "620",
                y2: "510",
                stroke: "#059669",
                strokeWidth: "1.5",
                strokeDasharray: "4,3",
                markerEnd: "url(#db-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 254,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "645",
                y: "505",
                fontSize: "10",
                fill: "#059669",
                children: "1:N"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 255,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "620",
                y1: "130",
                x2: "700",
                y2: "150",
                stroke: "#d97706",
                strokeWidth: "1.5",
                strokeDasharray: "4,3",
                markerEnd: "url(#db-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 257,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "650",
                y: "135",
                fontSize: "10",
                fill: "#d97706",
                children: "1:N"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 258,
                columnNumber: 7
            }, this),
            tables.map(renderTable),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: totalH - 100,
                width: "1000",
                height: "85",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: tableBorder,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 264,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: totalH - 80,
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "Legend"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "60",
                y: totalH - 68,
                width: "14",
                height: "14",
                rx: "3",
                fill: "#3b82f6"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 267,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "80",
                y: totalH - 57,
                fontSize: "11",
                fill: labelColor,
                children: "PK = Primary Key (UUID)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 268,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "200",
                y: totalH - 68,
                width: "14",
                height: "14",
                rx: "3",
                fill: "#6366f1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 269,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "220",
                y: totalH - 57,
                fontSize: "11",
                fill: labelColor,
                children: "FK = Foreign Key reference"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 270,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "380",
                y: totalH - 68,
                width: "14",
                height: "14",
                rx: "3",
                fill: "#16a34a"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 271,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "400",
                y: totalH - 57,
                fontSize: "11",
                fill: labelColor,
                children: "UK = Unique Key"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 272,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: totalH - 35,
                fontSize: "11",
                fill: labelColor,
                children: "╌╌╌ Relationship lines show foreign key references. All tables use UUID primary keys for distributed safety."
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 273,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: totalH - 20,
                fontSize: "11",
                fill: labelColor,
                children: "JSONB columns store flexible structured data (skills arrays, scores objects, milestones). All timestamps in UTC."
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
                lineNumber: 274,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/DatabaseSchema.tsx",
        lineNumber: 218,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/InterviewFlow.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>InterviewFlow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function InterviewFlow({ darkMode }) {
    const bg = darkMode ? "#0d1f17" : "#ffffff";
    const titleColor = darkMode ? "#f9fafb" : "#0f172a";
    const labelColor = darkMode ? "#9ca3af" : "#64748b";
    const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
    const borderColor = darkMode ? "#374151" : "#e2e8f0";
    const steps = [
        {
            label: "User Selects Interview",
            sub: "Choose role, difficulty, domain",
            color: "#3b82f6",
            fill: "#dbeafe",
            darkFill: "#1e3a5f",
            actor: "Student"
        },
        {
            label: "System Initializes Session",
            sub: "Create interview record in DB",
            color: "#16a34a",
            fill: "#dcfce7",
            darkFill: "#14532d",
            actor: "Backend"
        },
        {
            label: "Gemini AI Generates Questions",
            sub: "10-15 role-specific Q&As prepared",
            color: "#d97706",
            fill: "#fef3c7",
            darkFill: "#451a03",
            actor: "Gemini AI"
        },
        {
            label: "Vapi.ai Voice Session Starts",
            sub: "WebRTC connection established",
            color: "#7c3aed",
            fill: "#ede9fe",
            darkFill: "#3b0764",
            actor: "Vapi.ai"
        },
        {
            label: "Interview in Progress",
            sub: "AI asks questions, student responds",
            color: "#dc2626",
            fill: "#fee2e2",
            darkFill: "#450a0a",
            actor: "Student + AI"
        },
        {
            label: "Evaluate Response",
            sub: "Technical accuracy, clarity, confidence",
            color: "#d97706",
            fill: "#fef3c7",
            darkFill: "#451a03",
            actor: "Gemini AI",
            shape: "diamond"
        },
        {
            label: "Partial Score Computed",
            sub: "Per-question scoring with feedback",
            color: "#059669",
            fill: "#d1fae5",
            darkFill: "#064e3b",
            actor: "Backend"
        },
        {
            label: "More Questions?",
            sub: "Loop until all questions answered",
            color: "#6366f1",
            fill: "#e0e7ff",
            darkFill: "#1e1b4b",
            shape: "diamond",
            actor: "System"
        },
        {
            label: "Generate Full Report",
            sub: "Aggregate scores, write detailed feedback",
            color: "#d97706",
            fill: "#fef3c7",
            darkFill: "#451a03",
            actor: "Gemini AI"
        },
        {
            label: "Store Results in Database",
            sub: "Save interview, scores, transcript",
            color: "#16a34a",
            fill: "#dcfce7",
            darkFill: "#14532d",
            actor: "Backend"
        },
        {
            label: "Update User Dashboard",
            sub: "Analytics, progress, recommendations",
            color: "#3b82f6",
            fill: "#dbeafe",
            darkFill: "#1e3a5f",
            actor: "Frontend"
        },
        {
            label: "Send Feedback to Student",
            sub: "Strengths, improvements, next steps",
            color: "#059669",
            fill: "#d1fae5",
            darkFill: "#064e3b",
            actor: "Student"
        }
    ];
    const svgW = 1200;
    const stepW = 360;
    const stepH = 68;
    const diamondH = 55;
    const gap = 18;
    const leftX = 140; // actor column
    const mainX = 600;
    const topY = 70;
    const getStepH = (s)=>s.shape === "diamond" ? diamondH : stepH;
    const totalStepsH = steps.reduce((acc, s)=>acc + getStepH(s) + gap, 0);
    const svgH = topY + totalStepsH + 140;
    let currentY = topY;
    const positions = [];
    steps.forEach((s)=>{
        positions.push(currentY);
        currentY += getStepH(s) + gap;
    });
    // Unique actors for the actor column
    const actors = [
        "Student",
        "Backend",
        "Gemini AI",
        "Vapi.ai",
        "Frontend",
        "System",
        "Student + AI"
    ];
    const actorColors = {
        Student: "#3b82f6",
        Backend: "#16a34a",
        "Gemini AI": "#d97706",
        "Vapi.ai": "#7c3aed",
        Frontend: "#3b82f6",
        System: "#6366f1",
        "Student + AI": "#dc2626"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 ${svgW} ${svgH}`,
        width: svgW,
        height: svgH,
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "if-arrow",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "if-arrow-back",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#059669"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "32",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — Mock Interview Process Flow"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "52",
                textAnchor: "middle",
                fontSize: "12",
                fill: labelColor,
                children: "Step-by-step interview preparation and evaluation pipeline"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "20",
                y: "60",
                width: "115",
                height: svgH - 140,
                rx: "6",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: borderColor,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "77",
                y: "80",
                textAnchor: "middle",
                fontSize: "11",
                fontWeight: "700",
                fill: titleColor,
                children: "ACTOR"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            steps.map((step, i)=>{
                const y = positions[i];
                const fillColor = darkMode ? step.darkFill : step.fill;
                const prevY = i > 0 ? positions[i - 1] + getStepH(steps[i - 1]) : topY - 16;
                const isLoop = i === 7; // "More Questions?"
                const isLoopBack = i === 6;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        i > 0 && !isLoop && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: mainX,
                            y1: positions[i - 1] + getStepH(steps[i - 1]),
                            x2: mainX,
                            y2: y,
                            stroke: arrowColor,
                            strokeWidth: "2",
                            markerEnd: "url(#if-arrow)"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 114,
                            columnNumber: 15
                        }, this),
                        step.actor && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                    x: "26",
                                    y: y,
                                    width: "103",
                                    height: getStepH(step),
                                    rx: "5",
                                    fill: darkMode ? "#1f2937" : "#ffffff",
                                    stroke: actorColors[step.actor] || "#94a3b8",
                                    strokeWidth: "1.5"
                                }, void 0, false, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 128,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: "77",
                                    y: y + getStepH(step) / 2 - 5,
                                    textAnchor: "middle",
                                    fontSize: "10",
                                    fontWeight: "600",
                                    fill: actorColors[step.actor] || "#64748b",
                                    children: step.actor.split(" + ")[0]
                                }, void 0, false, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 130,
                                    columnNumber: 17
                                }, this),
                                step.actor.includes("+") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: "77",
                                    y: y + getStepH(step) / 2 + 10,
                                    textAnchor: "middle",
                                    fontSize: "10",
                                    fontWeight: "600",
                                    fill: actorColors[step.actor] || "#64748b",
                                    children: "+ AI"
                                }, void 0, false, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 135,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: "129",
                                    y1: y + getStepH(step) / 2,
                                    x2: mainX - stepW / 2,
                                    y2: y + getStepH(step) / 2,
                                    stroke: actorColors[step.actor] || "#94a3b8",
                                    strokeWidth: "1",
                                    strokeDasharray: "3,2"
                                }, void 0, false, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 141,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 127,
                            columnNumber: 15
                        }, this),
                        step.shape === "diamond" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                    points: `${mainX},${y} ${mainX + stepW / 2},${y + diamondH / 2} ${mainX},${y + diamondH} ${mainX - stepW / 2},${y + diamondH / 2}`,
                                    fill: fillColor,
                                    stroke: step.color,
                                    strokeWidth: "2"
                                }, void 0, false, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 149,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: mainX,
                                    y: y + diamondH / 2 - 5,
                                    textAnchor: "middle",
                                    fontSize: "12",
                                    fontWeight: "700",
                                    fill: step.color,
                                    children: step.label
                                }, void 0, false, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 153,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: mainX,
                                    y: y + diamondH / 2 + 10,
                                    textAnchor: "middle",
                                    fontSize: "10",
                                    fill: labelColor,
                                    children: step.sub
                                }, void 0, false, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 156,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 148,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                    x: mainX - stepW / 2,
                                    y: y,
                                    width: stepW,
                                    height: stepH,
                                    rx: "10",
                                    fill: fillColor,
                                    stroke: step.color,
                                    strokeWidth: "2"
                                }, void 0, false, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 162,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: mainX,
                                    y: y + 25,
                                    textAnchor: "middle",
                                    fontSize: "13",
                                    fontWeight: "700",
                                    fill: step.color,
                                    children: [
                                        i + 1,
                                        ". ",
                                        step.label
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 164,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: mainX,
                                    y: y + 45,
                                    textAnchor: "middle",
                                    fontSize: "11",
                                    fill: labelColor,
                                    children: step.sub
                                }, void 0, false, {
                                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                                    lineNumber: 167,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 161,
                            columnNumber: 15
                        }, this),
                        step.shape !== "diamond" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: mainX - stepW / 2 + 14,
                            cy: y + 14,
                            r: "12",
                            fill: step.color
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 175,
                            columnNumber: 15
                        }, this),
                        step.shape !== "diamond" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX - stepW / 2 + 14,
                            y: y + 18,
                            textAnchor: "middle",
                            fontSize: "10",
                            fontWeight: "800",
                            fill: "white",
                            children: i + 1
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 178,
                            columnNumber: 15
                        }, this)
                    ]
                }, step.label, true, {
                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                    lineNumber: 111,
                    columnNumber: 11
                }, this);
            }),
            (()=>{
                const loopStepI = 7;
                const loopY = positions[loopStepI];
                const loopH = getStepH(steps[loopStepI]);
                const goBackY = positions[4]; // go back to "Interview in Progress"
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX + stepW / 2 + 15,
                            y: loopY + loopH / 2 - 12,
                            fontSize: "11",
                            fontWeight: "600",
                            fill: "#16a34a",
                            children: "YES"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 192,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: `M ${mainX + stepW / 2} ${loopY + loopH / 2} L ${mainX + stepW / 2 + 65} ${loopY + loopH / 2} L ${mainX + stepW / 2 + 65} ${goBackY + stepH / 2} L ${mainX + stepW / 2} ${goBackY + stepH / 2}`,
                            fill: "none",
                            stroke: "#16a34a",
                            strokeWidth: "2",
                            strokeDasharray: "6,3",
                            markerEnd: "url(#if-arrow-back)"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 193,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX + stepW / 2 + 75,
                            y: (loopY + goBackY) / 2,
                            fontSize: "10",
                            fill: "#16a34a",
                            children: "Next question"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 197,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX - stepW / 2 - 40,
                            y: loopY + loopH / 2 + 4,
                            fontSize: "11",
                            fontWeight: "600",
                            fill: "#dc2626",
                            children: "NO"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 199,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: `M ${mainX - stepW / 2} ${loopY + loopH / 2} L ${mainX - stepW / 2 - 55} ${loopY + loopH / 2} L ${mainX - stepW / 2 - 55} ${positions[8] + stepH / 2} L ${mainX - stepW / 2} ${positions[8] + stepH / 2}`,
                            fill: "none",
                            stroke: "#dc2626",
                            strokeWidth: "2",
                            markerEnd: "url(#if-arrow)"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 200,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX - stepW / 2 - 100,
                            y: (loopY + positions[8]) / 2,
                            fontSize: "10",
                            fill: "#dc2626",
                            textAnchor: "middle",
                            children: "All done"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 204,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                    lineNumber: 191,
                    columnNumber: 11
                }, this);
            })(),
            (()=>{
                const evalI = 5;
                const evalY = positions[evalI];
                const evalH = getStepH(steps[evalI]);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX + stepW / 2 + 15,
                            y: evalY + evalH / 2 - 6,
                            fontSize: "11",
                            fontWeight: "600",
                            fill: "#dc2626",
                            children: "Poor"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 216,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mainX - stepW / 2 - 50,
                            y: evalY + evalH / 2 - 6,
                            fontSize: "11",
                            fontWeight: "600",
                            fill: "#16a34a",
                            children: "Good ✓"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                            lineNumber: 217,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                    lineNumber: 215,
                    columnNumber: 11
                }, this);
            })(),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                cx: mainX,
                cy: svgH - 60,
                rx: "80",
                ry: "22",
                fill: "#0E3B2F"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 223,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: mainX,
                y: svgH - 56,
                textAnchor: "middle",
                dominantBaseline: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: "white",
                children: "COMPLETE"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 224,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "860",
                y: "70",
                width: "310",
                height: "200",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: borderColor,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 227,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "875",
                y: "90",
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "Legend"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "875",
                y: "100",
                width: "30",
                height: "20",
                rx: "4",
                fill: darkMode ? "#dbeafe" : "#dbeafe",
                stroke: "#3b82f6",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "915",
                y: "114",
                fontSize: "11",
                fill: labelColor,
                children: "Rectangular box = Process step"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 231,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                points: "875,135 910,148 875,162 840,148",
                fill: darkMode ? "#fef3c7" : "#fef3c7",
                stroke: "#d97706",
                strokeWidth: "1.5",
                transform: "translate(30,0)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "915",
                y: "152",
                fontSize: "11",
                fill: labelColor,
                children: "Diamond = Decision point"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 233,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "875",
                y1: "176",
                x2: "905",
                y2: "176",
                stroke: "#16a34a",
                strokeWidth: "2",
                strokeDasharray: "4,2",
                markerEnd: "url(#if-arrow-back)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "915",
                y: "180",
                fontSize: "11",
                fill: labelColor,
                children: "Dashed = Loop/back-flow"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 235,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "875",
                y1: "196",
                x2: "905",
                y2: "196",
                stroke: arrowColor,
                strokeWidth: "2",
                markerEnd: "url(#if-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "915",
                y: "200",
                fontSize: "11",
                fill: labelColor,
                children: "Solid = Forward flow"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 237,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "875",
                y: "220",
                fontSize: "11",
                fill: labelColor,
                children: "Left column = Responsible"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "875",
                y: "236",
                fontSize: "11",
                fill: labelColor,
                children: "actor for each step"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "875",
                y: "260",
                fontSize: "10",
                fill: labelColor,
                children: "Average interview: 20-30 mins"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/InterviewFlow.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/InterviewFlow.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/JobMatchingFlow.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>JobMatchingFlow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function JobMatchingFlow({ darkMode }) {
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
    const jobBlocks = [
        {
            x: colL,
            y: 90,
            label: "Job Webhook Received",
            sub: "ngrok → Inngest event",
            color: "#dc2626",
            fill: "#fee2e2",
            darkFill: "#450a0a"
        },
        {
            x: colL,
            y: 200,
            label: "Parse Job Listing",
            sub: "Title, company, description",
            color: "#dc2626",
            fill: "#fee2e2",
            darkFill: "#450a0a"
        },
        {
            x: colL,
            y: 310,
            label: "Extract Required Skills",
            sub: "NLP via Gemini AI",
            color: "#d97706",
            fill: "#fef3c7",
            darkFill: "#451a03"
        },
        {
            x: colL,
            y: 420,
            label: "Normalize Skill Tags",
            sub: "Standardize skill names",
            color: "#d97706",
            fill: "#fef3c7",
            darkFill: "#451a03"
        }
    ];
    const userBlocks = [
        {
            x: colR,
            y: 90,
            label: "User Skill Profile",
            sub: "Completed assessments",
            color: "#3b82f6",
            fill: "#dbeafe",
            darkFill: "#1e3a5f"
        },
        {
            x: colR,
            y: 200,
            label: "Readiness Score",
            sub: "Overall skill level 0–100",
            color: "#3b82f6",
            fill: "#dbeafe",
            darkFill: "#1e3a5f"
        },
        {
            x: colR,
            y: 310,
            label: "Completed Roadmaps",
            sub: "Topics mastered",
            color: "#6366f1",
            fill: "#e0e7ff",
            darkFill: "#1e1b4b"
        },
        {
            x: colR,
            y: 420,
            label: "Interview Performance",
            sub: "Historical scores",
            color: "#6366f1",
            fill: "#e0e7ff",
            darkFill: "#1e1b4b"
        }
    ];
    const matchingSteps = [
        {
            x: colMid,
            y: 510,
            label: "🔀 SKILL MATCHING ENGINE",
            sub: "Inngest Agent — AI-powered",
            color: "#059669",
            fill: "#d1fae5",
            darkFill: "#064e3b"
        },
        {
            x: colMid,
            y: 610,
            label: "Calculate Match Score",
            sub: "Required skills ∩ User skills",
            color: "#059669",
            fill: "#d1fae5",
            darkFill: "#064e3b"
        },
        {
            x: colMid,
            y: 710,
            label: "Identify Skill Gaps",
            sub: "Missing skills → learning path",
            color: "#d97706",
            fill: "#fef3c7",
            darkFill: "#451a03"
        }
    ];
    const decisionY = 810;
    const thresholdY = 910;
    const outcomes = [
        {
            x: colL - 20,
            y: thresholdY + 80,
            label: "High Match (≥70%)",
            sub: "Job added to user's feed",
            color: "#059669",
            fill: "#d1fae5",
            darkFill: "#064e3b"
        },
        {
            x: colMid - 10,
            y: thresholdY + 80,
            label: "Partial Match (40–69%)",
            sub: "Suggested with gap training",
            color: "#d97706",
            fill: "#fef3c7",
            darkFill: "#451a03"
        },
        {
            x: colR - 20,
            y: thresholdY + 80,
            label: "Low Match (<40%)",
            sub: "Saved for future reference",
            color: "#dc2626",
            fill: "#fee2e2",
            darkFill: "#450a0a"
        }
    ];
    const svgH = thresholdY + 80 + boxH + 130;
    const renderBlock = (b, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: b.x,
                    y: b.y,
                    width: boxW,
                    height: boxH,
                    rx: "8",
                    fill: darkMode ? b.darkFill : b.fill,
                    stroke: b.color,
                    strokeWidth: "2"
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                    lineNumber: 58,
                    columnNumber: 7
                }, this),
                index !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: b.x + 18,
                    cy: b.y + 18,
                    r: "12",
                    fill: b.color
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this),
                index !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: b.x + 18,
                    y: b.y + 22,
                    textAnchor: "middle",
                    fontSize: "10",
                    fontWeight: "800",
                    fill: "white",
                    children: index
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: b.x + boxW / 2,
                    y: b.y + 22,
                    textAnchor: "middle",
                    fontSize: "12",
                    fontWeight: "700",
                    fill: b.color,
                    children: b.label
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                    lineNumber: 66,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: b.x + boxW / 2,
                    y: b.y + 42,
                    textAnchor: "middle",
                    fontSize: "10",
                    fill: labelColor,
                    children: b.sub
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                    lineNumber: 67,
                    columnNumber: 7
                }, this)
            ]
        }, b.label, true, {
            fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
            lineNumber: 57,
            columnNumber: 5
        }, this);
    const renderArrowV = (x, y1, y2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
            x1: x + boxW / 2,
            y1: y1,
            x2: x + boxW / 2,
            y2: y2,
            stroke: arrowColor,
            strokeWidth: "2",
            markerEnd: "url(#jm-arrow)"
        }, `${x}-${y1}-${y2}`, false, {
            fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
            lineNumber: 72,
            columnNumber: 5
        }, this);
    const notifyY = thresholdY + 80 + boxH + 30;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 ${svgW} ${svgH}`,
        width: svgW,
        height: svgH,
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "jm-arrow",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                            lineNumber: 88,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "jm-green",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#059669"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                            lineNumber: 91,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "32",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — Job Matching Algorithm Flow"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "52",
                textAnchor: "middle",
                fontSize: "12",
                fill: labelColor,
                children: "How job listings are processed and matched to users using AI-powered skill analysis"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: colL - 10,
                y: "68",
                width: boxW + 20,
                height: "18",
                rx: "4",
                fill: darkMode ? "#450a0a" : "#fee2e2"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: colL + boxW / 2,
                y: "80",
                textAnchor: "middle",
                fontSize: "11",
                fontWeight: "700",
                fill: "#dc2626",
                children: "JOB DATA PIPELINE"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: colR - 10,
                y: "68",
                width: boxW + 20,
                height: "18",
                rx: "4",
                fill: darkMode ? "#1e3a5f" : "#dbeafe"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: colR + boxW / 2,
                y: "80",
                textAnchor: "middle",
                fontSize: "11",
                fontWeight: "700",
                fill: "#3b82f6",
                children: "USER PROFILE DATA"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            jobBlocks.map((b, i)=>renderBlock(b, i + 1)),
            jobBlocks.slice(0, -1).map((b)=>renderArrowV(b.x, b.y + boxH, b.y + boxH + 30)),
            userBlocks.map((b, i)=>renderBlock(b, i + 1)),
            userBlocks.slice(0, -1).map((b)=>renderArrowV(b.x, b.y + boxH, b.y + boxH + 30)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: `M ${colL + boxW / 2} ${jobBlocks[jobBlocks.length - 1].y + boxH} L ${colL + boxW / 2} ${matchingSteps[0].y - 15} L ${colMid + boxW / 2} ${matchingSteps[0].y - 15} L ${colMid + boxW / 2} ${matchingSteps[0].y}`,
                fill: "none",
                stroke: "#059669",
                strokeWidth: "2",
                markerEnd: "url(#jm-green)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: `M ${colR + boxW / 2} ${userBlocks[userBlocks.length - 1].y + boxH} L ${colR + boxW / 2} ${matchingSteps[0].y - 15} L ${colMid + boxW / 2} ${matchingSteps[0].y - 15}`,
                fill: "none",
                stroke: "#059669",
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: colMid + boxW / 2,
                y: matchingSteps[0].y - 20,
                textAnchor: "middle",
                fontSize: "10",
                fill: "#059669",
                children: "Merge & Analyze"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: colMid - 30,
                y: matchingSteps[0].y,
                width: boxW + 60,
                height: 70,
                rx: "10",
                fill: darkMode ? "#064e3b" : "#d1fae5",
                stroke: "#059669",
                strokeWidth: "2.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: colMid + boxW / 2,
                y: matchingSteps[0].y + 26,
                textAnchor: "middle",
                fontSize: "14",
                fontWeight: "800",
                fill: "#059669",
                children: "🔀 SKILL MATCHING ENGINE"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: colMid + boxW / 2,
                y: matchingSteps[0].y + 46,
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Inngest Agent — AI-powered analysis"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: colMid + boxW / 2,
                y: matchingSteps[0].y + 62,
                textAnchor: "middle",
                fontSize: "10",
                fill: "#059669",
                children: "Cosine similarity on skill vectors"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this),
            renderArrowV(colMid, matchingSteps[0].y + 70, matchingSteps[1].y),
            renderBlock(matchingSteps[1]),
            renderArrowV(colMid, matchingSteps[1].y + boxH, matchingSteps[2].y),
            renderBlock(matchingSteps[2]),
            renderArrowV(colMid, matchingSteps[2].y + boxH, decisionY),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                points: `${colMid + boxW / 2},${decisionY} ${colMid + boxW},${decisionY + 40} ${colMid + boxW / 2},${decisionY + 80} ${colMid},${decisionY + 40}`,
                fill: darkMode ? "#1c2a3a" : "#f0f9ff",
                stroke: "#38bdf8",
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: colMid + boxW / 2,
                y: decisionY + 34,
                textAnchor: "middle",
                fontSize: "11",
                fontWeight: "700",
                fill: darkMode ? "#38bdf8" : "#0284c7",
                children: "Match"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: colMid + boxW / 2,
                y: decisionY + 52,
                textAnchor: "middle",
                fontSize: "11",
                fontWeight: "700",
                fill: darkMode ? "#38bdf8" : "#0284c7",
                children: "Score?"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: `M ${colMid} ${decisionY + 40} L ${outcomes[0].x + boxW / 2} ${decisionY + 40} L ${outcomes[0].x + boxW / 2} ${thresholdY + 80}`,
                fill: "none",
                stroke: "#059669",
                strokeWidth: "2",
                markerEnd: "url(#jm-green)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: (colMid + outcomes[0].x + boxW / 2) / 2,
                y: decisionY + 34,
                fontSize: "10",
                fill: "#059669",
                textAnchor: "middle",
                children: "≥ 70%"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: colMid + boxW / 2,
                y1: decisionY + 80,
                x2: colMid + boxW / 2,
                y2: thresholdY + 80,
                stroke: "#d97706",
                strokeWidth: "2",
                markerEnd: "url(#jm-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 152,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: colMid + boxW / 2 + 12,
                y: decisionY + 100,
                fontSize: "10",
                fill: "#d97706",
                children: "40-69%"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: `M ${colMid + boxW} ${decisionY + 40} L ${outcomes[2].x + boxW / 2} ${decisionY + 40} L ${outcomes[2].x + boxW / 2} ${thresholdY + 80}`,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: "2",
                markerEnd: "url(#jm-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 157,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: (colMid + boxW + outcomes[2].x + boxW / 2) / 2,
                y: decisionY + 34,
                fontSize: "10",
                fill: "#dc2626",
                textAnchor: "middle",
                children: "< 40%"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, this),
            outcomes.map((b)=>renderBlock(b)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: notifyY,
                width: svgW - 80,
                height: "60",
                rx: "8",
                fill: darkMode ? "#1f2937" : "#f8fafc",
                stroke: borderColor,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: notifyY + 22,
                textAnchor: "middle",
                fontSize: "13",
                fontWeight: "700",
                fill: titleColor,
                children: "📨 Notification & Personalization Layer"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: notifyY + 42,
                textAnchor: "middle",
                fontSize: "11",
                fill: labelColor,
                children: "Push job alerts · Suggest gap-filling courses · Update job board · Track application status"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 170,
                columnNumber: 7
            }, this),
            outcomes.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: b.x + boxW / 2,
                    y1: b.y + boxH,
                    x2: b.x + boxW / 2,
                    y2: notifyY,
                    stroke: arrowColor,
                    strokeWidth: "1.5",
                    strokeDasharray: "4,3",
                    markerEnd: "url(#jm-arrow)"
                }, b.label, false, {
                    fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                    lineNumber: 175,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: svgH - 80,
                width: "1120",
                height: "65",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: borderColor,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 182,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 60,
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "How matching works"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 43,
                fontSize: "11",
                fill: labelColor,
                children: "1. Job requirements extracted by Gemini AI  2. User skills loaded from PostgreSQL  3. Cosine similarity between skill vectors computed"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 185,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 27,
                fontSize: "11",
                fill: labelColor,
                children: "4. Score normalized 0–100%  5. Gaps identified → learning suggestions  6. Match above threshold → notification sent"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/JobMatchingFlow.tsx",
        lineNumber: 79,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/DataFlowDiagram.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DataFlowDiagram
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function DataFlowDiagram({ darkMode }) {
    const bg = darkMode ? "#0d1f17" : "#ffffff";
    const titleColor = darkMode ? "#f9fafb" : "#0f172a";
    const labelColor = darkMode ? "#9ca3af" : "#64748b";
    const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
    const borderColor = darkMode ? "#374151" : "#e2e8f0";
    const svgW = 1200;
    const svgH = 780;
    // Color scheme
    const FE = {
        fill: darkMode ? "#1e3a5f" : "#dbeafe",
        stroke: "#3b82f6",
        text: darkMode ? "#93c5fd" : "#1e40af"
    };
    const BE = {
        fill: darkMode ? "#14532d" : "#dcfce7",
        stroke: "#16a34a",
        text: darkMode ? "#86efac" : "#15803d"
    };
    const DB = {
        fill: darkMode ? "#3b0764" : "#ede9fe",
        stroke: "#7c3aed",
        text: darkMode ? "#c4b5fd" : "#5b21b6"
    };
    const RT = {
        fill: darkMode ? "#064e3b" : "#d1fae5",
        stroke: "#059669",
        text: darkMode ? "#6ee7b7" : "#065f46"
    };
    const EV = {
        fill: darkMode ? "#451a03" : "#fef3c7",
        stroke: "#d97706",
        text: darkMode ? "#fcd34d" : "#92400e"
    };
    const WS = {
        fill: darkMode ? "#1c1917" : "#f5f5f4",
        stroke: "#78716c",
        text: darkMode ? "#d6d3d1" : "#44403c"
    };
    const nodes = [
        // Browser
        {
            id: "browser",
            x: 40,
            y: 60,
            w: 160,
            h: 60,
            label: "Browser / Client",
            sub: "React 19 + Hooks",
            color: FE
        },
        // tRPC
        {
            id: "trpc",
            x: 280,
            y: 60,
            w: 160,
            h: 60,
            label: "tRPC Router",
            sub: "HTTP / WS transport",
            color: BE
        },
        // Auth
        {
            id: "auth",
            x: 520,
            y: 60,
            w: 160,
            h: 60,
            label: "Auth Service",
            sub: "Better-auth + JWT",
            color: {
                fill: darkMode ? "#1e1b4b" : "#e0e7ff",
                stroke: "#6366f1",
                text: darkMode ? "#818cf8" : "#3730a3"
            }
        },
        // DB
        {
            id: "db",
            x: 760,
            y: 60,
            w: 180,
            h: 60,
            label: "PostgreSQL (Neon)",
            sub: "Drizzle ORM",
            color: DB
        },
        // Firebase
        {
            id: "firebase",
            x: 1000,
            y: 60,
            w: 160,
            h: 60,
            label: "Firebase",
            sub: "Auth + Firestore",
            color: {
                fill: darkMode ? "#1c1917" : "#fef3c7",
                stroke: "#f59e0b",
                text: darkMode ? "#fcd34d" : "#92400e"
            }
        },
        // AI
        {
            id: "ai",
            x: 280,
            y: 220,
            w: 160,
            h: 60,
            label: "AI Orchestration",
            sub: "Gemini + Vapi + OpenAI",
            color: EV
        },
        // Stream.io
        {
            id: "stream",
            x: 520,
            y: 220,
            w: 160,
            h: 60,
            label: "Stream.io",
            sub: "WebRTC + Chat",
            color: RT
        },
        // Inngest
        {
            id: "inngest",
            x: 760,
            y: 220,
            w: 160,
            h: 60,
            label: "Inngest",
            sub: "Event queue",
            color: EV
        },
        // ngrok/webhook
        {
            id: "webhook",
            x: 1000,
            y: 220,
            w: 160,
            h: 60,
            label: "Webhook Source",
            sub: "ngrok + Job APIs",
            color: WS
        },
        // Notification
        {
            id: "notify",
            x: 40,
            y: 380,
            w: 200,
            h: 60,
            label: "Notification Layer",
            sub: "Push + Email + In-app",
            color: BE
        },
        // State store
        {
            id: "state",
            x: 310,
            y: 380,
            w: 200,
            h: 60,
            label: "Client State",
            sub: "React Query + tRPC cache",
            color: FE
        },
        // Dashboard
        {
            id: "dashboard",
            x: 580,
            y: 380,
            w: 200,
            h: 60,
            label: "Dashboard UI",
            sub: "Real-time updates",
            color: FE
        },
        // Analytics
        {
            id: "analytics",
            x: 850,
            y: 380,
            w: 200,
            h: 60,
            label: "Analytics Engine",
            sub: "Progress + Insights",
            color: EV
        }
    ];
    const flows = [
        {
            from: "browser",
            to: "trpc",
            label: "API request",
            color: "#3b82f6"
        },
        {
            from: "trpc",
            to: "browser",
            label: "typed response",
            color: "#3b82f6",
            dashed: true
        },
        {
            from: "trpc",
            to: "auth",
            label: "verify token",
            color: "#6366f1"
        },
        {
            from: "trpc",
            to: "db",
            label: "DB query",
            color: "#7c3aed"
        },
        {
            from: "db",
            to: "trpc",
            label: "result set",
            color: "#7c3aed",
            dashed: true
        },
        {
            from: "trpc",
            to: "ai",
            label: "AI request",
            color: "#d97706"
        },
        {
            from: "ai",
            to: "trpc",
            label: "AI response",
            color: "#d97706",
            dashed: true
        },
        {
            from: "trpc",
            to: "stream",
            label: "init session",
            color: "#059669"
        },
        {
            from: "webhook",
            to: "inngest",
            label: "job event",
            color: "#d97706"
        },
        {
            from: "inngest",
            to: "db",
            label: "write job",
            color: "#7c3aed"
        },
        {
            from: "inngest",
            to: "notify",
            label: "send alert",
            color: "#16a34a"
        },
        {
            from: "stream",
            to: "dashboard",
            label: "WS push",
            color: "#059669"
        },
        {
            from: "db",
            to: "analytics",
            label: "metrics query",
            color: "#d97706"
        },
        {
            from: "analytics",
            to: "dashboard",
            label: "analytics data",
            color: "#d97706",
            dashed: true
        },
        {
            from: "notify",
            to: "browser",
            label: "notification",
            color: "#16a34a"
        },
        {
            from: "state",
            to: "dashboard",
            label: "sync state",
            color: "#3b82f6"
        },
        {
            from: "auth",
            to: "firebase",
            label: "session sync",
            color: "#f59e0b"
        }
    ];
    const getNodeCenter = (nodeId)=>{
        const n = nodes.find((nd)=>nd.id === nodeId);
        if (!n) return {
            x: 0,
            y: 0
        };
        return {
            x: n.x + n.w / 2,
            y: n.y + n.h / 2
        };
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 ${svgW} ${svgH}`,
        width: svgW,
        height: svgH,
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "df-arrow",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "df-blue",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#3b82f6"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 111,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "df-green",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#059669"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 114,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "df-amber",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#d97706"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "df-purple",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#7c3aed"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 120,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "30",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — Real-time Data Flow Diagram"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "50",
                textAnchor: "middle",
                fontSize: "12",
                fill: labelColor,
                children: "WebSocket events, API calls, and data propagation across the SkillGPS platform"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "20",
                y: "80",
                fontSize: "11",
                fontWeight: "600",
                fill: labelColor,
                children: "LAYER 1: CORE SERVICES"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "20",
                y: "240",
                fontSize: "11",
                fontWeight: "600",
                fill: labelColor,
                children: "LAYER 2: INTEGRATION"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "20",
                y: "400",
                fontSize: "11",
                fontWeight: "600",
                fill: labelColor,
                children: "LAYER 3: PRESENTATION"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this),
            [
                {
                    from: "browser",
                    to: "trpc",
                    offset: -8,
                    color: "#3b82f6",
                    label: "1. API Request (HTTP/WS)",
                    dashed: false
                },
                {
                    from: "trpc",
                    to: "browser",
                    offset: 8,
                    color: "#3b82f6",
                    label: "← response",
                    dashed: true
                }
            ].map(({ from, to, offset, color, label, dashed })=>{
                const a = getNodeCenter(from);
                const b = getNodeCenter(to);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: a.x,
                            y1: a.y + offset,
                            x2: b.x,
                            y2: b.y + offset,
                            stroke: color,
                            strokeWidth: "2",
                            strokeDasharray: dashed ? "5,3" : undefined,
                            markerEnd: "url(#df-blue)"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 146,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: (a.x + b.x) / 2,
                            y: a.y + offset - 5,
                            textAnchor: "middle",
                            fontSize: "9",
                            fill: color,
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 152,
                            columnNumber: 13
                        }, this)
                    ]
                }, `${from}-${to}-${label}`, true, {
                    fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                    lineNumber: 145,
                    columnNumber: 11
                }, this);
            }),
            nodes.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: n.x,
                            y: n.y,
                            width: n.w,
                            height: n.h,
                            rx: "8",
                            fill: n.color.fill,
                            stroke: n.color.stroke,
                            strokeWidth: "2"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 160,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: n.x + n.w / 2,
                            y: n.y + 24,
                            textAnchor: "middle",
                            fontSize: "12",
                            fontWeight: "700",
                            fill: n.color.text,
                            children: n.label
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 162,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: n.x + n.w / 2,
                            y: n.y + 42,
                            textAnchor: "middle",
                            fontSize: "10",
                            fill: labelColor,
                            children: n.sub
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 165,
                            columnNumber: 11
                        }, this)
                    ]
                }, n.id, true, {
                    fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                    lineNumber: 159,
                    columnNumber: 9
                }, this)),
            [
                {
                    x: 160,
                    y: 100,
                    text: "① REST/WS calls",
                    color: "#3b82f6"
                },
                {
                    x: 360,
                    y: 100,
                    text: "② Auth check",
                    color: "#6366f1"
                },
                {
                    x: 600,
                    y: 100,
                    text: "③ DB read/write",
                    color: "#7c3aed"
                },
                {
                    x: 840,
                    y: 100,
                    text: "④ Firebase sync",
                    color: "#f59e0b"
                },
                {
                    x: 210,
                    y: 260,
                    text: "⑤ AI queries",
                    color: "#d97706"
                },
                {
                    x: 450,
                    y: 260,
                    text: "⑥ Video/chat WS",
                    color: "#059669"
                },
                {
                    x: 700,
                    y: 260,
                    text: "⑦ Job events",
                    color: "#d97706"
                },
                {
                    x: 940,
                    y: 260,
                    text: "⑧ Webhook in",
                    color: "#78716c"
                }
            ].map(({ x, y, text, color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: x,
                    y: y,
                    textAnchor: "middle",
                    fontSize: "10",
                    fill: color,
                    opacity: "0.9",
                    children: text
                }, text, false, {
                    fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                    lineNumber: 182,
                    columnNumber: 9
                }, this)),
            [
                {
                    x: 120,
                    y1: 120,
                    y2: 220,
                    color: "#3b82f6"
                },
                {
                    x: 360,
                    y1: 120,
                    y2: 220,
                    color: "#d97706"
                },
                {
                    x: 600,
                    y1: 120,
                    y2: 220,
                    color: "#059669"
                },
                {
                    x: 840,
                    y1: 120,
                    y2: 220,
                    color: "#d97706"
                },
                {
                    x: 1080,
                    y1: 120,
                    y2: 220,
                    color: "#f59e0b"
                }
            ].map(({ x, y1, y2, color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: x,
                    y1: y1,
                    x2: x,
                    y2: y2,
                    stroke: color,
                    strokeWidth: "1.5",
                    strokeDasharray: "4,3",
                    markerEnd: "url(#df-arrow)"
                }, `${x}-${y1}`, false, {
                    fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                    lineNumber: 193,
                    columnNumber: 9
                }, this)),
            [
                {
                    x: 140,
                    y1: 280,
                    y2: 380,
                    color: "#16a34a"
                },
                {
                    x: 410,
                    y1: 280,
                    y2: 380,
                    color: "#3b82f6"
                },
                {
                    x: 600,
                    y1: 280,
                    y2: 380,
                    color: "#059669"
                },
                {
                    x: 950,
                    y1: 280,
                    y2: 380,
                    color: "#d97706"
                }
            ].map(({ x, y1, y2, color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: x,
                    y1: y1,
                    x2: x,
                    y2: y2,
                    stroke: color,
                    strokeWidth: "1.5",
                    strokeDasharray: "4,3",
                    markerEnd: "url(#df-arrow)"
                }, `${x}-${y1}`, false, {
                    fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                    lineNumber: 204,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: "480",
                width: "1120",
                height: "120",
                rx: "10",
                fill: darkMode ? "#0a1628" : "#eff6ff",
                stroke: "#3b82f6",
                strokeWidth: "1.5",
                strokeDasharray: "6,3"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 209,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "502",
                fontSize: "12",
                fontWeight: "700",
                fill: "#3b82f6",
                children: "⚡ Real-time WebSocket Event Flow"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 211,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "522",
                fontSize: "11",
                fill: labelColor,
                children: "1. Student submits interview answer → tRPC mutation fired"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 212,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "540",
                fontSize: "11",
                fill: labelColor,
                children: "2. AI evaluates response → score computed → DB updated (PostgreSQL)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "558",
                fontSize: "11",
                fill: labelColor,
                children: "3. Inngest event triggered → notification sent → dashboard refreshed via React Query invalidation"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 218,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "576",
                fontSize: "11",
                fill: labelColor,
                children: [
                    "4. Stream.io WebSocket pushes UI update to all connected sessions in real-time (",
                    "<",
                    " 100ms latency)"
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 221,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "594",
                fontSize: "11",
                fill: labelColor,
                children: "5. Firestore listener on client → instant job-match notification displayed without page reload"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 224,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: "620",
                width: "1120",
                height: "130",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: borderColor,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "640",
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "Data Flow Legend"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 231,
                columnNumber: 7
            }, this),
            [
                {
                    x: 60,
                    color: "#3b82f6",
                    label: "Frontend ↔ tRPC (synchronous HTTP/WS)"
                },
                {
                    x: 380,
                    color: "#7c3aed",
                    label: "Database read/write (Drizzle ORM)"
                },
                {
                    x: 700,
                    color: "#059669",
                    label: "Real-time WebRTC (Stream.io)"
                },
                {
                    x: 60,
                    color: "#d97706",
                    label: "AI service calls (Gemini, Vapi, OpenAI)"
                },
                {
                    x: 380,
                    color: "#6366f1",
                    label: "Authentication (Better-auth + Firebase)"
                },
                {
                    x: 700,
                    color: "#16a34a",
                    label: "Event-driven (Inngest job processing)"
                }
            ].map(({ x, color, label }, i)=>{
                const rowY = 652 + Math.floor(i / 3) * 26;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: x,
                            y: rowY + 4,
                            width: "14",
                            height: "14",
                            rx: "3",
                            fill: color
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 244,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: x + 20,
                            y: rowY + 15,
                            fontSize: "11",
                            fill: labelColor,
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                            lineNumber: 245,
                            columnNumber: 13
                        }, this)
                    ]
                }, label, true, {
                    fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                    lineNumber: 243,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "720",
                fontSize: "11",
                fill: labelColor,
                children: "━━━ Solid arrows = synchronous request/response"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 250,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: "735",
                fontSize: "11",
                fill: labelColor,
                children: "╌╌╌ Dashed arrows = async events / push updates"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 251,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "500",
                y: "720",
                fontSize: "11",
                fill: labelColor,
                children: "Numbered circles ① ② ③ = event sequence order"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 252,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "500",
                y: "735",
                fontSize: "11",
                fill: labelColor,
                children: "All data flows secured via JWT auth middleware"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
                lineNumber: 253,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/DataFlowDiagram.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/ModuleArchitecture.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ModuleArchitecture
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function ModuleArchitecture({ darkMode }) {
    const bg = darkMode ? "#0d1f17" : "#ffffff";
    const titleColor = darkMode ? "#f9fafb" : "#0f172a";
    const labelColor = darkMode ? "#9ca3af" : "#64748b";
    const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
    const borderColor = darkMode ? "#374151" : "#e2e8f0";
    const svgW = 1200;
    const svgH = 760;
    // Three modules
    const modules = [
        {
            id: "landing",
            title: "Landing Page",
            sub: "Marketing & Discovery",
            x: 60,
            y: 100,
            w: 320,
            h: 440,
            color: "#3b82f6",
            fill: darkMode ? "#1e3a5f" : "#dbeafe",
            darkHeaderBg: "#1d3461",
            components: [
                {
                    label: "Home Page",
                    sub: "Hero · Features · CTA"
                },
                {
                    label: "Jobs Page",
                    sub: "Live job listings"
                },
                {
                    label: "Prep Guide Page",
                    sub: "Learning resources"
                },
                {
                    label: "API Route /api/jobs",
                    sub: "Job data endpoint"
                },
                {
                    label: "Header Component",
                    sub: "Navigation · Logo"
                },
                {
                    label: "Job Card Component",
                    sub: "Job listing display"
                }
            ],
            tech: [
                "Next.js 16",
                "TailwindCSS",
                "Lucide React",
                "SWR",
                "Vercel Analytics"
            ]
        },
        {
            id: "interview",
            title: "AI Interview",
            sub: "Mock Interview System",
            x: 440,
            y: 100,
            w: 320,
            h: 440,
            color: "#dc2626",
            fill: darkMode ? "#450a0a" : "#fee2e2",
            darkHeaderBg: "#450a0a",
            components: [
                {
                    label: "Interview Setup",
                    sub: "Role · Difficulty · Type"
                },
                {
                    label: "Voice Session UI",
                    sub: "Vapi.ai WebRTC client"
                },
                {
                    label: "Video Call UI",
                    sub: "Stream.io integration"
                },
                {
                    label: "Feedback View",
                    sub: "Scores · Insights"
                },
                {
                    label: "Question Bank",
                    sub: "AI-generated Q&As"
                },
                {
                    label: "Progress Tracker",
                    sub: "Interview history"
                }
            ],
            tech: [
                "Next.js",
                "Vapi.ai SDK",
                "Stream.io",
                "Gemini AI",
                "Firebase"
            ]
        },
        {
            id: "prep",
            title: "Preparation Tool",
            sub: "Main Learning Platform",
            x: 820,
            y: 100,
            w: 320,
            h: 440,
            color: "#16a34a",
            fill: darkMode ? "#14532d" : "#dcfce7",
            darkHeaderBg: "#14532d",
            components: [
                {
                    label: "Dashboard",
                    sub: "Progress · Tasks · Stats"
                },
                {
                    label: "Roadmap Builder",
                    sub: "AI-generated paths"
                },
                {
                    label: "Daily Tasks",
                    sub: "AI-curated learning"
                },
                {
                    label: "Job Opportunities",
                    sub: "Matched job board"
                },
                {
                    label: "tRPC API Layer",
                    sub: "Type-safe endpoints"
                },
                {
                    label: "Drizzle + Neon DB",
                    sub: "PostgreSQL ORM"
                }
            ],
            tech: [
                "Next.js",
                "tRPC",
                "Drizzle ORM",
                "Neon",
                "Inngest",
                "Better-auth"
            ]
        }
    ];
    // Shared services / cross-cutting
    const sharedY = 575;
    const shared = [
        {
            label: "Google Gemini AI",
            sub: "Question gen · Roadmaps · Eval",
            color: "#d97706",
            fill: darkMode ? "#451a03" : "#fef3c7",
            x: 80,
            w: 210
        },
        {
            label: "Better-auth",
            sub: "Authentication · Sessions",
            color: "#6366f1",
            fill: darkMode ? "#1e1b4b" : "#e0e7ff",
            x: 310,
            w: 180
        },
        {
            label: "PostgreSQL (Neon)",
            sub: "Primary database",
            color: "#7c3aed",
            fill: darkMode ? "#3b0764" : "#ede9fe",
            x: 510,
            w: 190
        },
        {
            label: "Firebase",
            sub: "Auth + Firestore",
            color: "#f59e0b",
            fill: darkMode ? "#1c0a00" : "#fef3c7",
            x: 720,
            w: 155
        },
        {
            label: "Stream.io",
            sub: "Video · Chat · WebRTC",
            color: "#059669",
            fill: darkMode ? "#064e3b" : "#d1fae5",
            x: 895,
            w: 155
        },
        {
            label: "Inngest + ngrok",
            sub: "Events · Webhooks",
            color: "#0891b2",
            fill: darkMode ? "#164e63" : "#cffafe",
            x: 1070,
            w: 90
        }
    ];
    const compH = 44;
    const compGap = 8;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 ${svgW} ${svgH}`,
        width: svgW,
        height: svgH,
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "ma-arrow",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "ma-bidirectional",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto-start-reverse",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 111,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "30",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — Module Architecture"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "50",
                textAnchor: "middle",
                fontSize: "12",
                fill: labelColor,
                children: "Three Next.js projects (monorepo) and how they share services and data"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: svgW / 2 - 100,
                y: "60",
                width: "200",
                height: "28",
                rx: "14",
                fill: darkMode ? "#111827" : "#f0fdf4",
                stroke: "#16a34a",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "78",
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "600",
                fill: "#16a34a",
                children: "▲ Deployed on Vercel"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            modules.map((mod)=>{
                const headerH = 72;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: mod.x,
                            y: mod.y,
                            width: mod.w,
                            height: mod.h,
                            rx: "12",
                            fill: mod.fill,
                            stroke: mod.color,
                            strokeWidth: "2.5"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 136,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: mod.x,
                            y: mod.y,
                            width: mod.w,
                            height: headerH,
                            rx: "12",
                            fill: darkMode ? mod.darkHeaderBg : mod.color
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 140,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: mod.x,
                            y: mod.y + headerH - 12,
                            width: mod.w,
                            height: 12,
                            fill: darkMode ? mod.darkHeaderBg : mod.color
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 142,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mod.x + mod.w / 2,
                            y: mod.y + 28,
                            textAnchor: "middle",
                            fontSize: "16",
                            fontWeight: "800",
                            fill: "white",
                            children: mod.title
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 144,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mod.x + mod.w / 2,
                            y: mod.y + 50,
                            textAnchor: "middle",
                            fontSize: "11",
                            fill: "rgba(255,255,255,0.85)",
                            children: mod.sub
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 147,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: mod.x + mod.w / 2,
                            y: mod.y + 66,
                            textAnchor: "middle",
                            fontSize: "10",
                            fill: "rgba(255,255,255,0.7)",
                            children: "Next.js App Router"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 150,
                            columnNumber: 13
                        }, this),
                        mod.components.map((comp, ci)=>{
                            const cy = mod.y + headerH + 10 + ci * (compH + compGap);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: mod.x + 12,
                                        y: cy,
                                        width: mod.w - 24,
                                        height: compH,
                                        rx: "6",
                                        fill: darkMode ? "#1f2937" : "white",
                                        stroke: mod.color,
                                        strokeWidth: "1",
                                        strokeOpacity: "0.4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                                        lineNumber: 159,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                        x: mod.x + 26,
                                        y: cy + 17,
                                        fontSize: "12",
                                        fontWeight: "600",
                                        fill: darkMode ? "#e5e7eb" : "#1e293b",
                                        children: comp.label
                                    }, void 0, false, {
                                        fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                                        lineNumber: 161,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                        x: mod.x + 26,
                                        y: cy + 33,
                                        fontSize: "10",
                                        fill: labelColor,
                                        children: comp.sub
                                    }, void 0, false, {
                                        fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                                        lineNumber: 163,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, comp.label, true, {
                                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                                lineNumber: 158,
                                columnNumber: 17
                            }, this);
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            children: mod.tech.map((t, ti)=>{
                                const tagX = mod.x + 12 + ti * 58;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            x: tagX,
                                            y: mod.y + mod.h - 26,
                                            width: 52,
                                            height: 18,
                                            rx: "9",
                                            fill: darkMode ? "#374151" : "white",
                                            stroke: mod.color,
                                            strokeWidth: "1"
                                        }, void 0, false, {
                                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                                            lineNumber: 175,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: tagX + 26,
                                            y: mod.y + mod.h - 13,
                                            textAnchor: "middle",
                                            fontSize: "8",
                                            fontWeight: "600",
                                            fill: mod.color,
                                            children: t.split(" ")[0]
                                        }, void 0, false, {
                                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                                            lineNumber: 177,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, t, true, {
                                    fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                                    lineNumber: 174,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 170,
                            columnNumber: 13
                        }, this)
                    ]
                }, mod.id, true, {
                    fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                    lineNumber: 134,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: `M ${modules[0].x + modules[0].w} ${modules[0].y + 200} C ${modules[1].x - 20} ${modules[0].y + 200}, ${modules[1].x - 20} ${modules[1].y + 200}, ${modules[1].x} ${modules[1].y + 200}`,
                fill: "none",
                stroke: arrowColor,
                strokeWidth: "2",
                strokeDasharray: "6,3",
                markerEnd: "url(#ma-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: (modules[0].x + modules[0].w + modules[1].x) / 2,
                y: modules[0].y + 190,
                textAnchor: "middle",
                fontSize: "10",
                fill: labelColor,
                children: "Links to Interview"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 191,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: `M ${modules[1].x + modules[1].w} ${modules[1].y + 200} C ${modules[2].x - 20} ${modules[1].y + 200}, ${modules[2].x - 20} ${modules[2].y + 200}, ${modules[2].x} ${modules[2].y + 200}`,
                fill: "none",
                stroke: arrowColor,
                strokeWidth: "2",
                strokeDasharray: "6,3",
                markerEnd: "url(#ma-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: (modules[1].x + modules[1].w + modules[2].x) / 2,
                y: modules[1].y + 190,
                textAnchor: "middle",
                fontSize: "10",
                fill: labelColor,
                children: "Shared auth"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: sharedY - 22,
                width: svgW - 80,
                height: "26",
                rx: "6",
                fill: darkMode ? "#1f2937" : "#f0fdf4",
                stroke: borderColor
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 203,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: sharedY - 5,
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "↓ SHARED PLATFORM SERVICES (used by all three modules)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 205,
                columnNumber: 7
            }, this),
            shared.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: s.x,
                            y: sharedY + 10,
                            width: s.w,
                            height: 60,
                            rx: "8",
                            fill: s.fill,
                            stroke: s.color,
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 212,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: s.x + s.w / 2,
                            y: sharedY + 32,
                            textAnchor: "middle",
                            fontSize: "11",
                            fontWeight: "700",
                            fill: s.color,
                            children: s.label
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 214,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: s.x + s.w / 2,
                            y: sharedY + 50,
                            textAnchor: "middle",
                            fontSize: "9",
                            fill: labelColor,
                            children: s.sub
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                            lineNumber: 217,
                            columnNumber: 11
                        }, this)
                    ]
                }, s.label, true, {
                    fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                    lineNumber: 211,
                    columnNumber: 9
                }, this)),
            modules.map((mod)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: mod.x + mod.w / 2,
                    y1: mod.y + mod.h,
                    x2: mod.x + mod.w / 2,
                    y2: sharedY + 10,
                    stroke: mod.color,
                    strokeWidth: "2",
                    strokeDasharray: "5,3",
                    markerEnd: "url(#ma-arrow)"
                }, mod.id, false, {
                    fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                    lineNumber: 225,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: svgH - 90,
                width: svgW - 80,
                height: "80",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: borderColor,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 70,
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "Deployment & Sharing"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 52,
                fontSize: "11",
                fill: labelColor,
                children: "All three modules are separate Next.js apps deployed independently on Vercel with shared environment variables."
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 235,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 36,
                fontSize: "11",
                fill: labelColor,
                children: "They share the same PostgreSQL database (Neon), Firebase project, and API keys but have isolated codebases for independent deployment."
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 20,
                fontSize: "11",
                fill: labelColor,
                children: "Cross-module navigation uses standard Next.js Link with full page loads (no shared React state between apps)."
            }, void 0, false, {
                fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
                lineNumber: 241,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/ModuleArchitecture.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/DeploymentArchitecture.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DeploymentArchitecture
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function DeploymentArchitecture({ darkMode }) {
    const bg = darkMode ? "#0d1f17" : "#ffffff";
    const titleColor = darkMode ? "#f9fafb" : "#0f172a";
    const labelColor = darkMode ? "#9ca3af" : "#64748b";
    const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
    const borderColor = darkMode ? "#374151" : "#e2e8f0";
    const svgW = 1200;
    const svgH = 760;
    // Internet / User zone
    const userZ = {
        x: 40,
        y: 60,
        w: 220,
        h: 120,
        color: "#3b82f6",
        fill: darkMode ? "#1e3a5f" : "#dbeafe"
    };
    // CDN layer
    const cdnZ = {
        x: 320,
        y: 60,
        w: 200,
        h: 120,
        color: "#6366f1",
        fill: darkMode ? "#1e1b4b" : "#e0e7ff"
    };
    // Vercel zone
    const vercelZ = {
        x: 580,
        y: 40,
        w: 580,
        h: 160,
        color: "#16a34a",
        fill: darkMode ? "#052e16" : "#f0fdf4"
    };
    const vercelApps = [
        {
            label: "Landing Page",
            sub: "skillgps.com",
            x: 600,
            y: 90,
            w: 150,
            h: 85
        },
        {
            label: "AI Interview",
            sub: "interview.skillgps.com",
            x: 770,
            y: 90,
            w: 160,
            h: 85
        },
        {
            label: "Prep Tool",
            sub: "app.skillgps.com",
            x: 945,
            y: 90,
            w: 150,
            h: 85
        }
    ];
    // Database zone
    const dbZ = {
        x: 40,
        y: 240,
        w: 460,
        h: 180,
        color: "#7c3aed",
        fill: darkMode ? "#1a0533" : "#faf5ff"
    };
    const dbItems = [
        {
            label: "Neon PostgreSQL",
            sub: "Primary DB · Serverless",
            x: 60,
            y: 285,
            w: 190,
            h: 115,
            color: "#7c3aed"
        },
        {
            label: "Firebase",
            sub: "Auth + Firestore",
            x: 270,
            y: 285,
            w: 200,
            h: 115,
            color: "#f59e0b"
        }
    ];
    // AI Services zone
    const aiZ = {
        x: 560,
        y: 240,
        w: 600,
        h: 180,
        color: "#d97706",
        fill: darkMode ? "#1c0a00" : "#fffbeb"
    };
    const aiItems = [
        {
            label: "Google Gemini",
            sub: "Questions · Roadmaps · Eval",
            x: 580,
            y: 285,
            w: 165,
            h: 115,
            color: "#d97706"
        },
        {
            label: "Vapi.ai",
            sub: "Voice sessions",
            x: 765,
            y: 285,
            w: 145,
            h: 115,
            color: "#7c3aed"
        },
        {
            label: "OpenAI",
            sub: "GPT models",
            x: 920,
            y: 285,
            w: 140,
            h: 115,
            color: "#16a34a"
        },
        {
            label: "Stream.io",
            sub: "WebRTC · Video",
            x: 1070,
            y: 285,
            w: 70,
            h: 115,
            color: "#059669"
        }
    ];
    // Event / Async zone
    const asyncZ = {
        x: 40,
        y: 470,
        w: 460,
        h: 150,
        color: "#0891b2",
        fill: darkMode ? "#0c1a2e" : "#ecfeff"
    };
    const asyncItems = [
        {
            label: "Inngest Cloud",
            sub: "Background jobs · Retry logic",
            x: 60,
            y: 510,
            w: 190,
            h: 90,
            color: "#0891b2"
        },
        {
            label: "ngrok",
            sub: "Webhook tunneling (dev)",
            x: 270,
            y: 510,
            w: 200,
            h: 90,
            color: "#6366f1"
        }
    ];
    // Monitoring zone
    const monZ = {
        x: 560,
        y: 470,
        w: 600,
        h: 150,
        color: "#78716c",
        fill: darkMode ? "#1c1917" : "#fafaf9"
    };
    const monItems = [
        {
            label: "Vercel Analytics",
            sub: "Page views · Web vitals",
            x: 580,
            y: 510,
            w: 170,
            h: 90,
            color: "#16a34a"
        },
        {
            label: "Error Monitoring",
            sub: "Runtime errors · Logs",
            x: 768,
            y: 510,
            w: 170,
            h: 90,
            color: "#dc2626"
        },
        {
            label: "Uptime Monitor",
            sub: "Health checks · Alerts",
            x: 956,
            y: 510,
            w: 180,
            h: 90,
            color: "#0891b2"
        }
    ];
    const renderZone = (z, title, badge)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: z.x,
                    y: z.y,
                    width: z.w,
                    height: z.h,
                    rx: "12",
                    fill: z.fill,
                    stroke: z.color,
                    strokeWidth: "2",
                    strokeDasharray: "8 4"
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                    lineNumber: 64,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: z.x + 14,
                    y: z.y + 20,
                    fontSize: "12",
                    fontWeight: "700",
                    fill: z.color,
                    children: title
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                    lineNumber: 66,
                    columnNumber: 7
                }, this),
                badge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: z.x + z.w - 90,
                            y: z.y + 8,
                            width: "82",
                            height: "20",
                            rx: "10",
                            fill: darkMode ? "#374151" : "white",
                            stroke: z.color,
                            strokeWidth: "1"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: z.x + z.w - 49,
                            y: z.y + 21,
                            textAnchor: "middle",
                            fontSize: "9",
                            fontWeight: "600",
                            fill: z.color,
                            children: badge
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
            lineNumber: 63,
            columnNumber: 5
        }, this);
    const renderItem = (item, extraLines)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: item.x,
                    y: item.y,
                    width: item.w,
                    height: item.h,
                    rx: "8",
                    fill: darkMode ? "#1f2937" : "white",
                    stroke: item.color,
                    strokeWidth: "1.5"
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                    lineNumber: 79,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: item.x + item.w / 2,
                    y: item.y + 25,
                    textAnchor: "middle",
                    fontSize: "12",
                    fontWeight: "700",
                    fill: item.color,
                    children: item.label
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                    lineNumber: 81,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: item.x + item.w / 2,
                    y: item.y + 43,
                    textAnchor: "middle",
                    fontSize: "10",
                    fill: labelColor,
                    children: item.sub
                }, void 0, false, {
                    fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                    lineNumber: 84,
                    columnNumber: 7
                }, this),
                extraLines?.map((line, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: item.x + item.w / 2,
                        y: item.y + 60 + i * 16,
                        textAnchor: "middle",
                        fontSize: "9",
                        fill: labelColor,
                        children: line
                    }, i, false, {
                        fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this))
            ]
        }, item.label, true, {
            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
            lineNumber: 78,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 ${svgW} ${svgH}`,
        width: svgW,
        height: svgH,
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "dep-arrow",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                        lineNumber: 104,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "dep-blue",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#3b82f6"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "dep-green",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: "#16a34a"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 111,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "28",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — Deployment Architecture"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this),
            renderZone(userZ, "👤 End Users", "Internet"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "60",
                y: "90",
                width: "85",
                height: "75",
                rx: "6",
                fill: darkMode ? "#1e3a5f" : "white",
                stroke: "#3b82f6",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "102",
                y: "115",
                textAnchor: "middle",
                fontSize: "11",
                fontWeight: "600",
                fill: "#3b82f6",
                children: "💻 Desktop"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "102",
                y: "133",
                textAnchor: "middle",
                fontSize: "9",
                fill: labelColor,
                children: "Browser"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "102",
                y: "148",
                textAnchor: "middle",
                fontSize: "9",
                fill: labelColor,
                children: "HTTPS"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "165",
                y: "90",
                width: "80",
                height: "75",
                rx: "6",
                fill: darkMode ? "#1e3a5f" : "white",
                stroke: "#3b82f6",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "205",
                y: "115",
                textAnchor: "middle",
                fontSize: "11",
                fontWeight: "600",
                fill: "#3b82f6",
                children: "📱 Mobile"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "205",
                y: "133",
                textAnchor: "middle",
                fontSize: "9",
                fill: labelColor,
                children: "Browser"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "205",
                y: "148",
                textAnchor: "middle",
                fontSize: "9",
                fill: labelColor,
                children: "PWA"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this),
            renderZone(cdnZ, "🌐 Edge / CDN", "Global"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "340",
                y: "90",
                width: "160",
                height: "75",
                rx: "6",
                fill: darkMode ? "#1e1b4b" : "white",
                stroke: "#6366f1",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 137,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "420",
                y: "115",
                textAnchor: "middle",
                fontSize: "12",
                fontWeight: "700",
                fill: "#6366f1",
                children: "Vercel Edge"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 139,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "420",
                y: "133",
                textAnchor: "middle",
                fontSize: "9",
                fill: labelColor,
                children: "100+ PoPs worldwide"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "420",
                y: "150",
                textAnchor: "middle",
                fontSize: "9",
                fill: labelColor,
                children: "Static + ISR caching"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            renderZone(vercelZ, "▲ Vercel Cloud — Serverless Next.js", "Auto-scaling"),
            vercelApps.map((app)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: app.x,
                            y: app.y,
                            width: app.w,
                            height: app.h,
                            rx: "8",
                            fill: darkMode ? "#14532d" : "white",
                            stroke: "#16a34a",
                            strokeWidth: "1.5"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 147,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: app.x + app.w / 2,
                            y: app.y + 22,
                            textAnchor: "middle",
                            fontSize: "11",
                            fontWeight: "700",
                            fill: "#16a34a",
                            children: app.label
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 149,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: app.x + app.w / 2,
                            y: app.y + 38,
                            textAnchor: "middle",
                            fontSize: "9",
                            fill: labelColor,
                            children: app.sub
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 152,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: app.x + app.w / 2,
                            y: app.y + 54,
                            textAnchor: "middle",
                            fontSize: "9",
                            fill: labelColor,
                            children: "Next.js 16"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 155,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: app.x + app.w / 2,
                            y: app.y + 70,
                            textAnchor: "middle",
                            fontSize: "9",
                            fill: "#16a34a",
                            children: "✓ Serverless Functions"
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                            lineNumber: 158,
                            columnNumber: 11
                        }, this)
                    ]
                }, app.label, true, {
                    fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                    lineNumber: 146,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "260",
                y1: "120",
                x2: "320",
                y2: "120",
                stroke: "#3b82f6",
                strokeWidth: "2",
                markerEnd: "url(#dep-blue)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "290",
                y: "112",
                textAnchor: "middle",
                fontSize: "9",
                fill: "#3b82f6",
                children: "HTTPS"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 166,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "520",
                y1: "120",
                x2: "580",
                y2: "120",
                stroke: "#6366f1",
                strokeWidth: "2",
                markerEnd: "url(#dep-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "550",
                y: "112",
                textAnchor: "middle",
                fontSize: "9",
                fill: "#6366f1",
                children: "Origin"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 169,
                columnNumber: 7
            }, this),
            renderZone(dbZ, "🗄️ Data Persistence Layer", "Managed Cloud"),
            dbItems.map((item)=>renderItem(item, [
                    "Serverless",
                    "Auto-scaling",
                    "Backups"
                ])),
            renderZone(aiZ, "🤖 AI Services (External APIs)", "3rd Party"),
            aiItems.map((item)=>renderItem(item, [
                    "REST API",
                    "Streaming"
                ])),
            renderZone(asyncZ, "⚡ Async / Event Processing", "Background"),
            asyncItems.map((item)=>renderItem(item, [
                    "Retry logic",
                    "Cron jobs"
                ])),
            renderZone(monZ, "📊 Observability & Monitoring", "Ops"),
            monItems.map((item)=>renderItem(item)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "750",
                y1: "200",
                x2: "350",
                y2: "265",
                stroke: "#7c3aed",
                strokeWidth: "2",
                strokeDasharray: "6,3",
                markerEnd: "url(#dep-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "560",
                y: "235",
                textAnchor: "middle",
                fontSize: "9",
                fill: "#7c3aed",
                children: "DB queries (SSL/TLS)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "870",
                y1: "200",
                x2: "870",
                y2: "240",
                stroke: "#d97706",
                strokeWidth: "2",
                strokeDasharray: "6,3",
                markerEnd: "url(#dep-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 192,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "910",
                y: "225",
                textAnchor: "middle",
                fontSize: "9",
                fill: "#d97706",
                children: "API calls"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 193,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "700",
                y1: "200",
                x2: "250",
                y2: "470",
                stroke: "#0891b2",
                strokeWidth: "2",
                strokeDasharray: "6,3",
                markerEnd: "url(#dep-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "1000",
                y1: "200",
                x2: "1000",
                y2: "470",
                stroke: "#78716c",
                strokeWidth: "1.5",
                strokeDasharray: "4,3",
                markerEnd: "url(#dep-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 199,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: svgH - 90,
                width: svgW - 80,
                height: "80",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: borderColor,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 70,
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "Deployment Details"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 204,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 52,
                fontSize: "11",
                fill: labelColor,
                children: "▲ Vercel: Automatic deployments from GitHub. Zero-downtime. Edge functions. Preview deployments per PR."
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 205,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 36,
                fontSize: "11",
                fill: labelColor,
                children: "🔒 Security: HTTPS everywhere · JWT tokens · Row-level security in PostgreSQL · Environment variables in Vercel vault"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 206,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 20,
                fontSize: "11",
                fill: labelColor,
                children: "⚡ Performance: ISR (Incremental Static Regeneration) · CDN caching · Serverless function auto-scaling · Connection pooling (Neon)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
                lineNumber: 207,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/DeploymentArchitecture.tsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/diagrams/SequenceDiagram.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SequenceDiagram
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function SequenceDiagram({ darkMode }) {
    const bg = darkMode ? "#0d1f17" : "#ffffff";
    const titleColor = darkMode ? "#f9fafb" : "#0f172a";
    const labelColor = darkMode ? "#9ca3af" : "#64748b";
    const arrowColor = darkMode ? "#4b5563" : "#94a3b8";
    const borderColor = darkMode ? "#374151" : "#e2e8f0";
    const lifeBg = darkMode ? "#1f2937" : "#f8fafc";
    const svgW = 1200;
    const scenarios = [
        {
            title: "1. Authentication Flow",
            sub: "User login / registration via Better-auth",
            color: "#6366f1",
            actors: [
                {
                    id: "browser",
                    label: "Browser",
                    sub: "React App"
                },
                {
                    id: "nextjs",
                    label: "Next.js",
                    sub: "API Route"
                },
                {
                    id: "better",
                    label: "Better-auth",
                    sub: "Auth Service"
                },
                {
                    id: "firebase",
                    label: "Firebase",
                    sub: "Auth Store"
                },
                {
                    id: "db",
                    label: "PostgreSQL",
                    sub: "User Table"
                }
            ],
            messages: [
                {
                    from: "browser",
                    to: "nextjs",
                    label: "POST /api/auth/login",
                    color: "#6366f1"
                },
                {
                    from: "nextjs",
                    to: "better",
                    label: "validateCredentials()",
                    color: "#6366f1"
                },
                {
                    from: "better",
                    to: "firebase",
                    label: "signInWithEmailAndPassword()",
                    color: "#f59e0b"
                },
                {
                    from: "firebase",
                    to: "better",
                    label: "← Firebase token",
                    dashed: true,
                    color: "#f59e0b"
                },
                {
                    from: "better",
                    to: "db",
                    label: "upsertUser()",
                    color: "#7c3aed"
                },
                {
                    from: "db",
                    to: "better",
                    label: "← user record",
                    dashed: true,
                    color: "#7c3aed"
                },
                {
                    from: "better",
                    to: "nextjs",
                    label: "← JWT session token",
                    dashed: true,
                    color: "#6366f1"
                },
                {
                    from: "nextjs",
                    to: "browser",
                    label: "← Set-Cookie: session",
                    dashed: true,
                    returnLabel: "200 OK",
                    color: "#16a34a"
                }
            ]
        },
        {
            title: "2. Interview Execution Flow",
            sub: "AI-powered mock interview via Vapi.ai + Gemini",
            color: "#dc2626",
            actors: [
                {
                    id: "student",
                    label: "Student",
                    sub: "Browser"
                },
                {
                    id: "api",
                    label: "tRPC API",
                    sub: "Next.js"
                },
                {
                    id: "gemini",
                    label: "Gemini AI",
                    sub: "Question Gen"
                },
                {
                    id: "vapi",
                    label: "Vapi.ai",
                    sub: "Voice Agent"
                },
                {
                    id: "db2",
                    label: "PostgreSQL",
                    sub: "Interview DB"
                }
            ],
            messages: [
                {
                    from: "student",
                    to: "api",
                    label: "createInterview(role, type)",
                    color: "#dc2626"
                },
                {
                    from: "api",
                    to: "gemini",
                    label: "generateQuestions(role)",
                    color: "#d97706"
                },
                {
                    from: "gemini",
                    to: "api",
                    label: "← questions[]",
                    dashed: true,
                    color: "#d97706"
                },
                {
                    from: "api",
                    to: "vapi",
                    label: "startVoiceSession(questions)",
                    color: "#7c3aed"
                },
                {
                    from: "vapi",
                    to: "student",
                    label: "🎤 Ask question 1",
                    color: "#dc2626"
                },
                {
                    from: "student",
                    to: "vapi",
                    label: "🗣️ Student answers",
                    color: "#dc2626"
                },
                {
                    from: "vapi",
                    to: "gemini",
                    label: "evaluateAnswer(q, answer)",
                    color: "#d97706"
                },
                {
                    from: "gemini",
                    to: "vapi",
                    label: "← score + feedback",
                    dashed: true,
                    color: "#d97706"
                },
                {
                    from: "vapi",
                    to: "api",
                    label: "sessionComplete(transcript)",
                    color: "#7c3aed"
                },
                {
                    from: "api",
                    to: "gemini",
                    label: "generateReport(transcript)",
                    color: "#d97706"
                },
                {
                    from: "gemini",
                    to: "api",
                    label: "← full feedback report",
                    dashed: true,
                    color: "#d97706"
                },
                {
                    from: "api",
                    to: "db2",
                    label: "saveInterview(data)",
                    color: "#7c3aed"
                },
                {
                    from: "api",
                    to: "student",
                    label: "← Feedback report",
                    dashed: true,
                    returnLabel: "200 OK",
                    color: "#16a34a"
                }
            ]
        },
        {
            title: "3. Job Notification Flow",
            sub: "Real-time job matching and user notification",
            color: "#059669",
            actors: [
                {
                    id: "jobapi",
                    label: "Job API",
                    sub: "External"
                },
                {
                    id: "ngrok",
                    label: "ngrok",
                    sub: "Tunnel"
                },
                {
                    id: "inngest",
                    label: "Inngest",
                    sub: "Event Queue"
                },
                {
                    id: "matcher",
                    label: "AI Matcher",
                    sub: "Gemini"
                },
                {
                    id: "user",
                    label: "User",
                    sub: "Browser"
                }
            ],
            messages: [
                {
                    from: "jobapi",
                    to: "ngrok",
                    label: "POST webhook (new job)",
                    color: "#dc2626"
                },
                {
                    from: "ngrok",
                    to: "inngest",
                    label: "forward event",
                    color: "#0891b2"
                },
                {
                    from: "inngest",
                    to: "matcher",
                    label: "matchJobToUsers(job)",
                    color: "#d97706"
                },
                {
                    from: "matcher",
                    to: "matcher",
                    label: "📊 compute skill scores",
                    color: "#d97706"
                },
                {
                    from: "matcher",
                    to: "inngest",
                    label: "← matched_users[]",
                    dashed: true,
                    color: "#d97706"
                },
                {
                    from: "inngest",
                    to: "inngest",
                    label: "💾 store job + matches",
                    color: "#0891b2"
                },
                {
                    from: "inngest",
                    to: "user",
                    label: "📨 push notification",
                    color: "#059669"
                },
                {
                    from: "user",
                    to: "inngest",
                    label: "view job listing",
                    color: "#059669"
                },
                {
                    from: "inngest",
                    to: "user",
                    label: "← job + match score",
                    dashed: true,
                    returnLabel: "200 OK",
                    color: "#16a34a"
                }
            ]
        }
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
    const getScenarioWidth = (s)=>scenarioPadX * 2 + s.actors.length * actorW + (s.actors.length - 1) * actorGap;
    const totalWidth = scenarios.reduce((a, s)=>a + getScenarioWidth(s) + scenarioGap, 0) - scenarioGap;
    const scale = Math.min(1, (svgW - 40) / totalWidth);
    const maxMessages = Math.max(...scenarios.map((s)=>s.messages.length));
    const svgH = 80 + scenarioHeaderH + actorH + 20 + maxMessages * msgH + 80 + 120;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 ${svgW} ${svgH}`,
        width: svgW,
        height: svgH,
        style: {
            background: bg,
            borderRadius: 12,
            display: "block"
        },
        fontFamily: "system-ui, -apple-system, sans-serif",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "seq-arrow",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                        id: "seq-arrow-self",
                        markerWidth: "10",
                        markerHeight: "7",
                        refX: "9",
                        refY: "3.5",
                        orient: "auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "0 0, 10 3.5, 0 7",
                            fill: arrowColor
                        }, void 0, false, {
                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                            lineNumber: 143,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this),
                    scenarios.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("marker", {
                            id: `seq-${s.color.replace("#", "")}`,
                            markerWidth: "10",
                            markerHeight: "7",
                            refX: "9",
                            refY: "3.5",
                            orient: "auto",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                points: "0 0, 10 3.5, 0 7",
                                fill: s.color
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                lineNumber: 147,
                                columnNumber: 13
                            }, this)
                        }, s.color, false, {
                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                            lineNumber: 146,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "30",
                textAnchor: "middle",
                fontSize: "20",
                fontWeight: "700",
                fill: titleColor,
                children: "SkillGPS — Sequence Diagrams"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: svgW / 2,
                y: "50",
                textAnchor: "middle",
                fontSize: "12",
                fill: labelColor,
                children: "Critical workflows: Authentication · Interview Execution · Job Notification"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 156,
                columnNumber: 7
            }, this),
            (()=>{
                let offsetX = 20;
                return scenarios.map((scenario)=>{
                    const scW = getScenarioWidth(scenario);
                    const numActors = scenario.actors.length;
                    const actorStep = (scW - scenarioPadX * 2) / (numActors - 1);
                    const getActorX = (idx)=>offsetX + scenarioPadX + idx * actorStep;
                    const getActorIdX = (id)=>{
                        const idx = scenario.actors.findIndex((a)=>a.id === id);
                        return getActorX(idx);
                    };
                    const scenarioTopY = 65;
                    const rendered = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: offsetX,
                                y: scenarioTopY,
                                width: scW,
                                height: scenarioHeaderH + actorH + 20 + scenario.messages.length * msgH + 30,
                                rx: "10",
                                fill: darkMode ? "#111827" : "#fafafa",
                                stroke: scenario.color,
                                strokeWidth: "2"
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                lineNumber: 179,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: offsetX,
                                y: scenarioTopY,
                                width: scW,
                                height: scenarioHeaderH,
                                rx: "10",
                                fill: darkMode ? "#1f2937" : "white"
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                lineNumber: 184,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: offsetX,
                                y: scenarioTopY + scenarioHeaderH - 10,
                                width: scW,
                                height: 10,
                                fill: darkMode ? "#1f2937" : "white"
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                lineNumber: 186,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: offsetX + scW / 2,
                                y: scenarioTopY + 22,
                                textAnchor: "middle",
                                fontSize: "13",
                                fontWeight: "700",
                                fill: scenario.color,
                                children: scenario.title
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                lineNumber: 188,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: offsetX + scW / 2,
                                y: scenarioTopY + 42,
                                textAnchor: "middle",
                                fontSize: "10",
                                fill: labelColor,
                                children: scenario.sub
                            }, void 0, false, {
                                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                lineNumber: 191,
                                columnNumber: 15
                            }, this),
                            scenario.actors.map((actor, ai)=>{
                                const ax = getActorX(ai);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            x: ax - actorW / 2,
                                            y: scenarioTopY + scenarioHeaderH,
                                            width: actorW,
                                            height: actorH,
                                            rx: "6",
                                            fill: lifeBg,
                                            stroke: scenario.color,
                                            strokeWidth: "1.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                            lineNumber: 201,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: ax,
                                            y: scenarioTopY + scenarioHeaderH + 22,
                                            textAnchor: "middle",
                                            fontSize: "11",
                                            fontWeight: "700",
                                            fill: scenario.color,
                                            children: actor.label
                                        }, void 0, false, {
                                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                            lineNumber: 203,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: ax,
                                            y: scenarioTopY + scenarioHeaderH + 38,
                                            textAnchor: "middle",
                                            fontSize: "9",
                                            fill: labelColor,
                                            children: actor.sub
                                        }, void 0, false, {
                                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                            lineNumber: 206,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: ax,
                                            y1: scenarioTopY + scenarioHeaderH + actorH,
                                            x2: ax,
                                            y2: scenarioTopY + scenarioHeaderH + actorH + 20 + scenario.messages.length * msgH + 10,
                                            stroke: darkMode ? "#374151" : "#e2e8f0",
                                            strokeWidth: "1.5",
                                            strokeDasharray: "4,3"
                                        }, void 0, false, {
                                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                            lineNumber: 211,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, actor.id, true, {
                                    fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                    lineNumber: 199,
                                    columnNumber: 19
                                }, this);
                            }),
                            scenario.messages.map((msg, mi)=>{
                                const y = scenarioTopY + scenarioHeaderH + actorH + 20 + mi * msgH;
                                const x1 = getActorIdX(msg.from);
                                const x2 = getActorIdX(msg.to);
                                const isSelf = msg.from === msg.to;
                                const msgColor = msg.color || arrowColor;
                                const markerColor = msgColor.replace("#", "");
                                if (isSelf) {
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: `M ${x1} ${y} L ${x1 + 30} ${y} L ${x1 + 30} ${y + 20} L ${x1} ${y + 20}`,
                                                fill: "none",
                                                stroke: msgColor,
                                                strokeWidth: "1.5",
                                                strokeDasharray: msg.dashed ? "4,3" : undefined,
                                                markerEnd: "url(#seq-arrow)"
                                            }, void 0, false, {
                                                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                                lineNumber: 231,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                x: x1 + 34,
                                                y: y + 14,
                                                fontSize: "9",
                                                fill: msgColor,
                                                children: msg.label
                                            }, void 0, false, {
                                                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                                lineNumber: 235,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, `${msg.from}-${mi}`, true, {
                                        fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                        lineNumber: 230,
                                        columnNumber: 21
                                    }, this);
                                }
                                const goLeft = x2 < x1;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: x1,
                                            y1: y + 14,
                                            x2: x2,
                                            y2: y + 14,
                                            stroke: msgColor,
                                            strokeWidth: "1.5",
                                            strokeDasharray: msg.dashed ? "4,3" : undefined,
                                            markerEnd: "url(#seq-arrow)"
                                        }, void 0, false, {
                                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                            lineNumber: 243,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: (x1 + x2) / 2,
                                            y: y + 8,
                                            textAnchor: "middle",
                                            fontSize: "9",
                                            fontWeight: "600",
                                            fill: msgColor,
                                            children: msg.label
                                        }, void 0, false, {
                                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                            lineNumber: 247,
                                            columnNumber: 21
                                        }, this),
                                        msg.returnLabel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: (x1 + x2) / 2,
                                            y: y + 28,
                                            textAnchor: "middle",
                                            fontSize: "8",
                                            fill: labelColor,
                                            children: msg.returnLabel
                                        }, void 0, false, {
                                            fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                            lineNumber: 258,
                                            columnNumber: 23
                                        }, this)
                                    ]
                                }, `${msg.from}-${msg.to}-${mi}`, true, {
                                    fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                    lineNumber: 242,
                                    columnNumber: 19
                                }, this);
                            }),
                            scenario.messages.map((_, mi)=>{
                                const y = scenarioTopY + scenarioHeaderH + actorH + 20 + mi * msgH;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: offsetX + 8,
                                    y: y + 18,
                                    fontSize: "9",
                                    fill: labelColor,
                                    opacity: "0.7",
                                    children: [
                                        mi + 1,
                                        "."
                                    ]
                                }, mi, true, {
                                    fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                                    lineNumber: 270,
                                    columnNumber: 19
                                }, this);
                            })
                        ]
                    }, scenario.title, true, {
                        fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                        lineNumber: 177,
                        columnNumber: 13
                    }, this);
                    offsetX += scW + scenarioGap;
                    return rendered;
                });
            })(),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: svgH - 100,
                width: svgW - 80,
                height: "85",
                rx: "8",
                fill: darkMode ? "#111827" : "#f8fafc",
                stroke: borderColor,
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 284,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 80,
                fontSize: "12",
                fontWeight: "700",
                fill: titleColor,
                children: "Sequence Diagram Legend"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 286,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "60",
                y1: svgH - 62,
                x2: "100",
                y2: svgH - 62,
                stroke: arrowColor,
                strokeWidth: "2",
                markerEnd: "url(#seq-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 287,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "110",
                y: svgH - 58,
                fontSize: "11",
                fill: labelColor,
                children: "Solid arrow = synchronous call (request)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 288,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "380",
                y1: svgH - 62,
                x2: "420",
                y2: svgH - 62,
                stroke: arrowColor,
                strokeWidth: "2",
                strokeDasharray: "4,3",
                markerEnd: "url(#seq-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 289,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "430",
                y: svgH - 58,
                fontSize: "11",
                fill: labelColor,
                children: "Dashed arrow = response / callback"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 290,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M 700,1 L 730,1 L 730,21 L 700,21",
                transform: `translate(0,${svgH - 68})`,
                fill: "none",
                stroke: arrowColor,
                strokeWidth: "1.5",
                markerEnd: "url(#seq-arrow)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 291,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "740",
                y: svgH - 58,
                fontSize: "11",
                fill: labelColor,
                children: "Self-call = internal operation"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 292,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 36,
                fontSize: "11",
                fill: labelColor,
                children: "Vertical dashed lines = actor lifelines (time flows downward)"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "60",
                y: svgH - 20,
                fontSize: "11",
                fill: labelColor,
                children: "Numbers on left = execution order of messages in the sequence"
            }, void 0, false, {
                fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
                lineNumber: 294,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/diagrams/SequenceDiagram.tsx",
        lineNumber: 131,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/diagrams/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DiagramsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/header.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$in$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomIn$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zoom-in.js [app-ssr] (ecmascript) <export default as ZoomIn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zoom-out.js [app-ssr] (ecmascript) <export default as ZoomOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.js [app-ssr] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.js [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.js [app-ssr] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/network.js [app-ssr] (ecmascript) <export default as Network>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$branch$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GitBranch$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/git-branch.js [app-ssr] (ecmascript) <export default as GitBranch>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/database.js [app-ssr] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic.js [app-ssr] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Radio$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/radio.js [app-ssr] (ecmascript) <export default as Radio>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$box$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/box.js [app-ssr] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cloud$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cloud$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/cloud.js [app-ssr] (ecmascript) <export default as Cloud>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$merge$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GitMerge$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/git-merge.js [app-ssr] (ecmascript) <export default as GitMerge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$SystemArchitecture$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/SystemArchitecture.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$UserJourney$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/UserJourney.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$ComponentInteraction$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/ComponentInteraction.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$DatabaseSchema$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/DatabaseSchema.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$InterviewFlow$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/InterviewFlow.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$JobMatchingFlow$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/JobMatchingFlow.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$DataFlowDiagram$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/DataFlowDiagram.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$ModuleArchitecture$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/ModuleArchitecture.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$DeploymentArchitecture$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/DeploymentArchitecture.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$SequenceDiagram$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/diagrams/SequenceDiagram.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const TABS = [
    {
        id: "system-arch",
        label: "System Architecture",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__["Network"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$SystemArchitecture$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "All microservices, databases, external APIs, and integration points"
    },
    {
        id: "user-journey",
        label: "User Journey",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$branch$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GitBranch$3e$__["GitBranch"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$UserJourney$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "Student onboarding to job placement flowchart"
    },
    {
        id: "component-interaction",
        label: "Component Interaction",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$ComponentInteraction$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "How frontend, backend, and AI services communicate"
    },
    {
        id: "database-schema",
        label: "Database Schema",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$DatabaseSchema$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "ER diagram with table relationships"
    },
    {
        id: "interview-flow",
        label: "Interview Process",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$InterviewFlow$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "Step-by-step mock interview preparation flow"
    },
    {
        id: "job-matching",
        label: "Job Matching",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$JobMatchingFlow$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "Skill gap analysis and job matching algorithm"
    },
    {
        id: "data-flow",
        label: "Real-time Data Flow",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Radio$3e$__["Radio"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$DataFlowDiagram$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "WebSocket and event flow between components"
    },
    {
        id: "module-arch",
        label: "Module Architecture",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$box$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$ModuleArchitecture$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "How Landing Page, AI Interview, and Prep Tool interact"
    },
    {
        id: "deployment-arch",
        label: "Deployment",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cloud$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cloud$3e$__["Cloud"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$DeploymentArchitecture$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "Vercel, backend, and database deployment architecture"
    },
    {
        id: "sequence",
        label: "Sequence Diagrams",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$merge$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GitMerge$3e$__["GitMerge"],
        component: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$diagrams$2f$SequenceDiagram$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        description: "Auth, interview execution, and job notification workflows"
    }
];
function DiagramsPage() {
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("system-arch");
    const [zoom, setZoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [pan, setPan] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dragStart, setDragStart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [isDarkMode, setIsDarkMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const currentTab = TABS.find((t)=>t.id === activeTab) ?? TABS[0];
    const DiagramComponent = currentTab.component;
    const handleWheel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        e.preventDefault();
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        setZoom((prev)=>Math.min(Math.max(prev * delta, 0.2), 4));
    }, []);
    const handleMouseDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        setIsDragging(true);
        setDragStart({
            x: e.clientX - pan.x,
            y: e.clientY - pan.y
        });
    }, [
        pan
    ]);
    const handleMouseMove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        if (isDragging) {
            setPan({
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y
            });
        }
    }, [
        isDragging,
        dragStart
    ]);
    const handleMouseUp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setIsDragging(false);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const container = containerRef.current;
        if (container) {
            container.addEventListener("wheel", handleWheel, {
                passive: false
            });
            return ()=>container.removeEventListener("wheel", handleWheel);
        }
    }, [
        handleWheel
    ]);
    const resetView = ()=>{
        setZoom(1);
        setPan({
            x: 0,
            y: 0
        });
    };
    const handleTabChange = (tabId)=>{
        setActiveTab(tabId);
        resetView();
    };
    const exportAsSVG = ()=>{
        const svgElement = document.querySelector("#diagram-viewport svg");
        if (!svgElement) return;
        const svgData = new XMLSerializer().serializeToString(svgElement);
        const blob = new Blob([
            svgData
        ], {
            type: "image/svg+xml"
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `skillgps-${activeTab}.svg`;
        a.click();
        URL.revokeObjectURL(url);
    };
    const exportAsPNG = ()=>{
        const svgElement = document.querySelector("#diagram-viewport svg");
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
        img.onload = ()=>{
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            canvas.toBlob((blob)=>{
                if (!blob) return;
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `skillgps-${activeTab}.png`;
                a.click();
                URL.revokeObjectURL(url);
            }, "image/png");
        };
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgData);
    };
    const headerBg = isDarkMode ? "bg-gray-900" : "bg-white";
    const tabBarBg = isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200";
    const controlsBg = isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-100 border-gray-200";
    const viewerBg = isDarkMode ? "bg-gray-950" : "bg-gray-100";
    const btnBase = isDarkMode ? "bg-gray-700 text-white hover:bg-gray-600 border-gray-600" : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300";
    const textMuted = isDarkMode ? "text-gray-400" : "text-gray-500";
    const textTitle = isDarkMode ? "text-white" : "text-gray-900";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `min-h-screen ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Header"], {}, void 0, false, {
                fileName: "[project]/app/diagrams/page.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `px-6 py-4 border-b ${headerBg} ${isDarkMode ? "border-gray-700" : "border-gray-200"}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: `text-2xl font-bold ${textTitle}`,
                                            children: "SkillGPS Architecture & Design Diagrams"
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 233,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: `text-sm mt-1 ${textMuted}`,
                                            children: currentTab.description
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 236,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/diagrams/page.tsx",
                                    lineNumber: 232,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `text-xs px-3 py-1.5 rounded-full border font-medium ${isDarkMode ? "border-emerald-700 text-emerald-400 bg-emerald-900/30" : "border-emerald-300 text-emerald-700 bg-emerald-50"}`,
                                    children: [
                                        TABS.indexOf(currentTab) + 1,
                                        " / ",
                                        TABS.length
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/diagrams/page.tsx",
                                    lineNumber: 240,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/diagrams/page.tsx",
                            lineNumber: 231,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/diagrams/page.tsx",
                        lineNumber: 230,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `border-b overflow-x-auto ${tabBarBg}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex min-w-max px-2",
                            children: TABS.map((tab)=>{
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>handleTabChange(tab.id),
                                    className: `flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${isActive ? "border-sky-400 text-sky-400" : isDarkMode ? "border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                            className: "w-4 h-4 flex-shrink-0"
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 264,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: tab.label
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 265,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, tab.id, true, {
                                    fileName: "[project]/app/diagrams/page.tsx",
                                    lineNumber: 253,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/diagrams/page.tsx",
                            lineNumber: 248,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/diagrams/page.tsx",
                        lineNumber: 247,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `flex items-center justify-between px-4 py-2 border-b ${controlsBg}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setZoom((prev)=>Math.min(prev * 1.25, 4)),
                                        className: `p-1.5 rounded border transition ${btnBase}`,
                                        title: "Zoom In (or scroll up)",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$in$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomIn$3e$__["ZoomIn"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 281,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 276,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setZoom((prev)=>Math.max(prev * 0.8, 0.2)),
                                        className: `p-1.5 rounded border transition ${btnBase}`,
                                        title: "Zoom Out (or scroll down)",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomOut$3e$__["ZoomOut"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 288,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 283,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: resetView,
                                        className: `p-1.5 rounded border transition ${btnBase}`,
                                        title: "Reset zoom and pan",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 295,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 290,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `text-sm font-mono min-w-[3rem] ${textMuted}`,
                                        children: [
                                            Math.round(zoom * 100),
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 297,
                                        columnNumber: 13
                                    }, this),
                                    [
                                        50,
                                        100,
                                        150
                                    ].map((pct)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>{
                                                setZoom(pct / 100);
                                                setPan({
                                                    x: 0,
                                                    y: 0
                                                });
                                            },
                                            className: `px-2 py-1 text-xs rounded border transition ${Math.round(zoom * 100) === pct ? "border-sky-400 text-sky-400 bg-sky-50" : btnBase}`,
                                            children: [
                                                pct,
                                                "%"
                                            ]
                                        }, pct, true, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 302,
                                            columnNumber: 15
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/diagrams/page.tsx",
                                lineNumber: 275,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `text-xs ${textMuted} hidden sm:block`,
                                        children: "Export:"
                                    }, void 0, false, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 318,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: exportAsSVG,
                                        className: `flex items-center gap-1.5 px-3 py-1.5 text-sm rounded border transition ${btnBase}`,
                                        title: "Download SVG",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/app/diagrams/page.tsx",
                                                lineNumber: 324,
                                                columnNumber: 15
                                            }, this),
                                            "SVG"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 319,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: exportAsPNG,
                                        className: `flex items-center gap-1.5 px-3 py-1.5 text-sm rounded border transition ${btnBase}`,
                                        title: "Download PNG",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/app/diagrams/page.tsx",
                                                lineNumber: 332,
                                                columnNumber: 15
                                            }, this),
                                            "PNG"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 327,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `w-px h-6 ${isDarkMode ? "bg-gray-600" : "bg-gray-300"}`
                                    }, void 0, false, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 335,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setIsDarkMode((prev)=>!prev),
                                        className: `p-1.5 rounded border transition ${btnBase}`,
                                        title: isDarkMode ? "Switch to light mode" : "Switch to dark mode",
                                        children: isDarkMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                            className: "w-4 h-4 text-yellow-400"
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 342,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 344,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 336,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/diagrams/page.tsx",
                                lineNumber: 317,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/diagrams/page.tsx",
                        lineNumber: 273,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: containerRef,
                        id: "diagram-container",
                        className: `relative overflow-hidden ${viewerBg}`,
                        style: {
                            height: "calc(100vh - 230px)",
                            cursor: isDragging ? "grabbing" : "grab",
                            minHeight: 400
                        },
                        onMouseDown: handleMouseDown,
                        onMouseMove: handleMouseMove,
                        onMouseUp: handleMouseUp,
                        onMouseLeave: handleMouseUp,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "absolute inset-0 w-full h-full pointer-events-none",
                                style: {
                                    opacity: isDarkMode ? 0.08 : 0.15
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
                                            id: "grid",
                                            width: "20",
                                            height: "20",
                                            patternUnits: "userSpaceOnUse",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M 20 0 L 0 0 0 20",
                                                fill: "none",
                                                stroke: isDarkMode ? "#fff" : "#000",
                                                strokeWidth: "0.5"
                                            }, void 0, false, {
                                                fileName: "[project]/app/diagrams/page.tsx",
                                                lineNumber: 372,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/diagrams/page.tsx",
                                            lineNumber: 371,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 370,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        width: "100%",
                                        height: "100%",
                                        fill: "url(#grid)"
                                    }, void 0, false, {
                                        fileName: "[project]/app/diagrams/page.tsx",
                                        lineNumber: 375,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/diagrams/page.tsx",
                                lineNumber: 366,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                id: "diagram-viewport",
                                style: {
                                    transform: `translate(calc(-50% + ${pan.x}px), ${pan.y}px) scale(${zoom})`,
                                    transformOrigin: "top center",
                                    transition: isDragging ? "none" : "transform 0.05s ease-out",
                                    position: "absolute",
                                    left: "50%",
                                    top: "20px",
                                    willChange: "transform"
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DiagramComponent, {
                                    darkMode: isDarkMode
                                }, void 0, false, {
                                    fileName: "[project]/app/diagrams/page.tsx",
                                    lineNumber: 391,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/diagrams/page.tsx",
                                lineNumber: 379,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/diagrams/page.tsx",
                        lineNumber: 351,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `flex items-center justify-center gap-6 py-2 text-xs ${textMuted} ${isDarkMode ? "bg-gray-800 border-t border-gray-700" : "bg-white border-t border-gray-200"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "🖱️ Scroll to zoom"
                            }, void 0, false, {
                                fileName: "[project]/app/diagrams/page.tsx",
                                lineNumber: 397,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "✋ Drag to pan"
                            }, void 0, false, {
                                fileName: "[project]/app/diagrams/page.tsx",
                                lineNumber: 398,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "🔄 Double-click controls to reset"
                            }, void 0, false, {
                                fileName: "[project]/app/diagrams/page.tsx",
                                lineNumber: 399,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "💾 Use toolbar to export SVG/PNG"
                            }, void 0, false, {
                                fileName: "[project]/app/diagrams/page.tsx",
                                lineNumber: 400,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/diagrams/page.tsx",
                        lineNumber: 396,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/diagrams/page.tsx",
                lineNumber: 228,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/diagrams/page.tsx",
        lineNumber: 225,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_467eecbd._.js.map