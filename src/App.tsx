import React, { useState } from "react";
import { THEMES } from "./constants/theme";
import { AuthScreen } from "./components/AuthScreen";
import { UploadScreen } from "./components/UploadScreen";
import { Dashboard } from "./components/Dashboard";
import { Badge } from "./components/ui/Primitives";

export default function App() {
    const [isDark, setIsDark] = useState(true);
    const [user, setUser] = useState<any>(null);
    const [result, setResult] = useState<any>(null);
    const [fileName, setFileName] = useState("");
    const T = isDark ? THEMES.dark : THEMES.light;

    const css = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    body{font-family:'Inter','SF Pro Display',-apple-system,sans-serif;}
    textarea:focus,input:focus,select:focus{border-color:${T.accent}!important;}
    ::-webkit-scrollbar{width:5px;height:5px;}
    ::-webkit-scrollbar-track{background:${T.bg};}
    ::-webkit-scrollbar-thumb{background:${T.border};border-radius:3px;}
    canvas{display:block;}
    @keyframes spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
    @keyframes fadeIn{from{opacity:0;transform:translateY(-8px);}to{opacity:1;transform:translateY(0);}}
    @keyframes slideIn{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}
    @keyframes pulse{0%,100%{opacity:1;}50%{opacity:.4;}}
  `;

    // Single return tree — avoids full unmount/remount flicker on login
    return (
        <>
            <style>{css}</style>
            <div style={{ background: T.bg, minHeight: "100vh", color: T.text, transition: "background .2s,color .2s" }}>

                {/* ── Auth Screen (no navbar) ── */}
                {!user && (
                    <div style={{ animation: "fadeIn .3s ease" }}>
                        <AuthScreen T={T} isDark={isDark} toggleTheme={() => setIsDark(d => !d)} onLogin={setUser} />
                    </div>
                )}

                {/* ── Authenticated App Shell ── */}
                {user && (
                    <div style={{ animation: "slideIn .25s ease" }}>
                        {/* Navbar */}
                        <div style={{ background: T.navBg, borderBottom: `1px solid ${T.border}`, padding: "0 24px", display: "flex", alignItems: "center", height: 60, gap: 12, position: "sticky", top: 0, zIndex: 100, boxShadow: `0 1px 0 ${T.border}` }}>
                            <span style={{ fontSize: 20 }}>⚡</span>
                            <span style={{ fontSize: 16, fontWeight: 800, color: T.text, letterSpacing: "-0.02em" }}>Gap2Growth</span>
                            <Badge color={T.accent} style={{ fontSize: 10 }}>AI Platform</Badge>
                            <div style={{ marginLeft: "auto", display: "flex", gap: 10, alignItems: "center" }}>
                                {result && <Badge color={T.accent3} style={{ fontSize: 10 }}>✓ {fileName || "Analyzed"}</Badge>}
                                {/* Theme Toggle */}
                                <button onClick={() => setIsDark(d => !d)} title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                                    style={{ background: T.tagBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "6px 10px", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s", color: T.text }}>
                                    {isDark ? "☀️" : "🌙"}
                                </button>
                                <span style={{ fontSize: 13, color: T.muted }}>👤 {user.name}</span>
                                <button onClick={() => { setUser(null); setResult(null); setFileName(""); }} style={{ background: "none", border: `1px solid ${T.border}`, color: T.muted, borderRadius: 7, padding: "5px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Logout</button>
                            </div>
                        </div>

                        {/* Page content */}
                        {!result
                            ? <UploadScreen T={T} onAnalyze={(r: any, fn: string) => { setResult(r); setFileName(fn); }} />
                            : <Dashboard T={T} result={result} user={user} fileName={fileName} onReset={() => { setResult(null); setFileName(""); }} />
                        }
                    </div>
                )}
            </div>
        </>
    );
}
