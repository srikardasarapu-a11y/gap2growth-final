import React, { useState } from "react";
import { Txt, Row, Grid, Card, Badge, Progress, Select } from "./ui/Primitives";
import { PDFUpload } from "./PDFUpload";
import { JOBS } from "../constants/data";
import { INR, analyzeResume } from "../utils";

export function UploadScreen({ onAnalyze, T }: any) {
    const [resumeText, setResumeText] = useState("");
    const [jobRole, setJobRole] = useState("ML Engineer");
    const [jobDesc, setJobDesc] = useState("");
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(0);
    const [fileName, setFileName] = useState("");
    const steps = ["Parsing PDF…", "Extracting skills with NLP…", "Running ML classifier…", "Predicting salary (₹ INR)…", "Forecasting demand trends…", "Generating roadmap…", "Done ✓"];
    const analyze = async () => {
        if (!resumeText.trim()) return; setLoading(true); setStep(0);
        for (let i = 0; i < steps.length - 1; i++) { await new Promise(r => setTimeout(r, 460)); setStep(i + 1); }
        onAnalyze(analyzeResume(resumeText + " " + jobDesc, jobRole), fileName); setLoading(false);
    };
    return (
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "40px 20px" }}>
            <div style={{ textAlign: "center", marginBottom: 36 }}>
                <Txt sz={30} w={800} c={T.text} mb={8}>⚡ Gap2Growth Analysis</Txt>
                <Txt sz={14} c={T.muted}>Upload your resume PDF and let AI map your career trajectory</Txt>
            </div>
            <Grid cols="1fr 1fr" gap={20} style={{ marginBottom: 16 }}>
                <Card T={T}>
                    <Row gap={8} style={{ marginBottom: 4 }}><Txt sz={15} w={700} c={T.text}>📄 Resume Upload</Txt><Badge color={T.accent}>PDF · Max 5 MB</Badge></Row>
                    <Txt sz={12} c={T.muted} mb={14}>Text extracted locally via NLP engine</Txt>
                    <PDFUpload T={T} onFileReady={(text: string, f: any) => { setResumeText(text); setFileName(f?.name || ""); }} />
                </Card>
                <Card T={T}>
                    <Txt sz={15} w={700} c={T.text} mb={4}>🎯 Target Role</Txt>
                    <Txt sz={12} c={T.muted} mb={14}>Select target role and paste JD for better matching</Txt>
                    <Txt sz={12} c={T.muted} mb={6}>Job Role</Txt>
                    <Select T={T} options={Object.keys(JOBS)} value={jobRole} onChange={setJobRole} />
                    <Txt sz={12} c={T.muted} mb={6} style={{ marginTop: 14 }}>Job Description (optional)</Txt>
                    <textarea value={jobDesc} onChange={e => setJobDesc(e.target.value)} rows={5} placeholder="Paste JD here…"
                        style={{ width: "100%", background: T.inputBg, border: `1px solid ${T.border}`, color: T.text, padding: 12, borderRadius: 8, fontSize: 13, resize: "vertical", boxSizing: "border-box", outline: "none" }} />
                    <div style={{ marginTop: 12, background: T.inputBg, borderRadius: 8, padding: 12 }}>
                        <Row justify="space-between"><Txt sz={12} c={T.muted}>Salary Range</Txt><Txt sz={12} c={T.accent3} w={600}>{INR(JOBS[jobRole].baseSalary)}–{INR(JOBS[jobRole].baseSalary * 1.2)}</Txt></Row>
                        <Row justify="space-between" style={{ marginTop: 6 }}><Txt sz={12} c={T.muted}>Market Growth</Txt><Badge color={T.accent3}>+{JOBS[jobRole].growth}% YoY</Badge></Row>
                    </div>
                </Card>
            </Grid>
            <Card T={T} style={{ marginBottom: 20, padding: "14px 20px" }}>
                <Txt sz={12} c={T.muted} mb={8}>Required skills for <span style={{ color: T.accent, fontWeight: 600 }}>{jobRole}</span></Txt>
                <Row gap={6} wrap>{JOBS[jobRole].required.map(s => <Badge key={s} color={T.accent2}>{s}</Badge>)}</Row>
            </Card>
            {loading ? (
                <Card T={T} style={{ textAlign: "center", padding: 44 }}>
                    <div style={{ fontSize: 36, marginBottom: 14, animation: "spin 1s linear infinite" }}>⚙️</div>
                    <Txt sz={18} w={700} c={T.text} mb={10}>{steps[step]}</Txt>
                    <Progress pct={(step / (steps.length - 1)) * 100} color={T.accent} h={7} style={{ maxWidth: 400, margin: "0 auto 12px" }} />
                    <Txt sz={12} c={T.muted}>{step} of {steps.length - 1} AI modules</Txt>
                </Card>
            ) : (
                <div style={{ textAlign: "center" }}>
                    <button onClick={analyze} disabled={!resumeText.trim()} style={{ padding: "13px 48px", background: `linear-gradient(135deg,${T.accent2},${T.accent})`, color: "#fff", border: "none", borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: resumeText ? "pointer" : "not-allowed", opacity: resumeText ? 1 : 0.5 }}>
                        🚀 Run Gap2Growth Analysis
                    </button>
                    <Txt sz={12} c={T.muted} style={{ marginTop: 10 }}>{resumeText ? `✅ Resume loaded (${(resumeText.length / 1000).toFixed(1)}K chars)` : "⬆ Upload a PDF resume to begin"}</Txt>
                </div>
            )}
        </div>
    );
}
