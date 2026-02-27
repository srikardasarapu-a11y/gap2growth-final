import React, { useState } from "react";
import { Txt, Row, Card } from "./ui/Primitives";

export function AuthScreen({ onLogin, T, isDark, toggleTheme }: any) {
    const [mode, setMode] = useState("login");
    const [form, setForm] = useState({ name: "", email: "demo@gap2growth.ai", password: "demo123" });
    const [err, setErr] = useState("");
    const inp = { background: T.inputBg, border: `1px solid ${T.border}`, color: T.text, padding: "10px 14px", borderRadius: 8, width: "100%", marginBottom: 10, fontSize: 14, boxSizing: "border-box" as const, outline: "none" };
    return (
        <div style={{ minHeight: "100vh", background: T.bg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <button onClick={toggleTheme} style={{ position: "absolute", top: 20, right: 20, background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", cursor: "pointer", fontSize: 16 }}>{isDark ? "☀️" : "🌙"}</button>
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 20% 50%,${T.accent2}18,transparent 60%),radial-gradient(ellipse at 80% 20%,${T.accent}18,transparent 60%)` }} />
            <Card T={T} style={{ width: 400, position: "relative", zIndex: 1, padding: 40 }}>
                <div style={{ textAlign: "center", marginBottom: 28 }}>
                    <div style={{ fontSize: 40, marginBottom: 8 }}>⚡</div>
                    <Txt sz={26} w={800} c={T.text} mb={4}>Gap2Growth</Txt>
                    <Txt sz={13} c={T.muted}>AI Career Intelligence Platform</Txt>
                </div>
                <Row gap={0} style={{ background: T.inputBg, borderRadius: 8, overflow: "hidden", marginBottom: 20 }}>
                    {["login", "register"].map(m => (
                        <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: 10, background: mode === m ? `linear-gradient(135deg,${T.accent2},${T.accent})` : "transparent", color: mode === m ? "#fff" : T.muted, border: "none", cursor: "pointer", fontWeight: mode === m ? 700 : 400, textTransform: "capitalize", fontSize: 14 }}>{m}</button>
                    ))}
                </Row>
                {mode === "register" && <input style={inp} placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />}
                <input style={inp} placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                <input type="password" style={{ ...inp, marginBottom: 16 }} placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                {err && <Txt c={T.danger} sz={13} mb={10}>⚠ {err}</Txt>}
                <button onClick={() => { if (!form.email || !form.password) return setErr("All fields required"); onLogin({ name: form.name || "Alex", email: form.email }); }} style={{ width: "100%", padding: 12, background: `linear-gradient(135deg,${T.accent2},${T.accent})`, color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
                    {mode === "login" ? "Sign In →" : "Create Account"}
                </button>
                <Txt c={T.muted} sz={11} style={{ textAlign: "center", marginTop: 14 }}>demo@gap2growth.ai / demo123</Txt>
            </Card>
        </div>
    );
}
