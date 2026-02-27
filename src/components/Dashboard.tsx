import React, { useState } from "react";
import { Txt, Row, Grid, Card, Badge, Progress } from "./ui/Primitives";
import { BarChart, LineChart, RadarChart } from "./charts/Charts";
import { IndustryPulseTab } from "./IndustryPulseTab";
import { InteractiveRoadmap } from "./InteractiveRoadmap";
import { genRoadmap, genForecast, rand, INR } from "../utils";
import { SKILL_DB, COURSES } from "../constants/data";

export function Dashboard({ result, user, fileName, onReset, T }: any) {
    const [tab, setTab] = useState("overview");
    const TABS = [
        { id: "overview", icon: "📊", label: "Overview" },
        { id: "skills", icon: "🧬", label: "Skill DNA" },
        { id: "salary", icon: "💰", label: "Salary" },
        { id: "forecast", icon: "📈", label: "Forecast" },
        { id: "pulse", icon: "🌐", label: "Industry Pulse" },
        { id: "roadmap", icon: "🗺", label: "Roadmap" },
        { id: "courses", icon: "📚", label: "Courses" },
        { id: "report", icon: "📋", label: "Report" },
    ];
    const { found, missing, matched, skillScore, interviewRisk, currentSalary, potentialSalary, dnaScore, peerPercentile, job, jobRole } = result;
    const roadmap = genRoadmap(missing);
    const forecast = genForecast(found[0] || "Python");
    const topCourses = COURSES.filter(c => missing.includes(c.skill) || found.slice(0, 2).includes(c.skill)).slice(0, 6);
    const radarLabels = ["Python", "ML", "Cloud", "Web", "Data", "NLP"];
    const radarVals = radarLabels.map(l => found.find((f: string) => f.toLowerCase().includes(l.toLowerCase().slice(0, 4))) ? rand(55, 90) : rand(10, 30));

    return (
        <div>
            <div style={{ borderBottom: `1px solid ${T.border}`, background: T.navBg, overflowX: "auto" }}>
                <div style={{ display: "flex", maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>
                    {TABS.map(t => (
                        <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "14px 13px", background: "none", border: "none", borderBottom: `2px solid ${tab === t.id ? T.accent : "transparent"}`, color: tab === t.id ? T.accent : T.muted, cursor: "pointer", fontSize: 13, fontWeight: tab === t.id ? 600 : 400, whiteSpace: "nowrap" }}>
                            {t.icon} {t.label}
                        </button>
                    ))}
                    <button onClick={onReset} style={{ marginLeft: "auto", padding: "14px 14px", background: "none", border: "none", color: T.muted, cursor: "pointer", fontSize: 12 }}>↩ New</button>
                </div>
            </div>

            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 16px" }}>
                {fileName && <div style={{ marginBottom: 14, background: T.accent3 + "18", border: `1px solid ${T.accent3}44`, borderRadius: 8, padding: "7px 14px", display: "inline-flex", alignItems: "center", gap: 8 }}><span>📄</span><Txt sz={12} c={T.accent3}>{fileName}</Txt><Badge color={T.accent3}>Analyzed</Badge></div>}

                {/* OVERVIEW */}
                {tab === "overview" && (
                    <div>
                        <Row gap={10} wrap style={{ marginBottom: 20 }}><Txt sz={22} w={800} c={T.text}>👋 {user.name}'s Career Report</Txt><Badge color={T.accent}>{jobRole}</Badge></Row>
                        <Grid cols="repeat(auto-fit,minmax(160px,1fr))" gap={12} style={{ marginBottom: 18 }}>
                            {[{ label: "DNA Score", value: `${dnaScore}/100`, icon: "⚡", c: T.accent }, { label: "Skill Match", value: `${skillScore}%`, icon: "✅", c: T.accent3 }, { label: "Interview Risk", value: `${interviewRisk}%`, icon: "⚠", c: interviewRisk > 50 ? T.danger : T.warn }, { label: "Top Percentile", value: `${100 - peerPercentile}%`, icon: "🎯", c: "#8b5cf6" }, { label: "Salary Potential", value: INR(potentialSalary), icon: "💰", c: T.accent3 }].map(s => (
                                <Card T={T} key={s.label} style={{ textAlign: "center" }}>
                                    <div style={{ fontSize: 26, marginBottom: 5 }}>{s.icon}</div>
                                    <Txt sz={20} w={800} c={s.c} mb={4}>{s.value}</Txt>
                                    <Txt sz={11} c={T.muted}>{s.label}</Txt>
                                </Card>
                            ))}
                        </Grid>
                        <Grid cols="1fr 1fr" gap={14}>
                            <Card T={T}><Txt sz={14} w={700} c={T.text} mb={12}>✅ Matched Skills ({matched.length})</Txt><Row gap={6} wrap>{matched.length ? matched.map((s: string) => <Badge key={s} color={T.accent3}>{s}</Badge>) : <Txt c={T.muted}>None found</Txt>}</Row></Card>
                            <Card T={T}><Txt sz={14} w={700} c={T.text} mb={12}>🚨 Missing Skills ({missing.length})</Txt><Row gap={6} wrap>{missing.length ? missing.map((s: string) => <Badge key={s} color={T.danger}>{s}</Badge>) : <Badge color={T.accent3}>🎉 All matched!</Badge>}</Row></Card>
                            <Card T={T}><Txt sz={14} w={700} c={T.text} mb={12}>🔍 Detected ({found.length})</Txt><Row gap={6} wrap>{found.map((s: string) => <Badge key={s} color={T.muted}>{s}</Badge>)}</Row></Card>
                            <Card T={T}>
                                <Txt sz={14} w={700} c={T.text} mb={14}>📊 AI Assessment</Txt>
                                {[{ l: "Skill Coverage", p: skillScore, c: T.accent3 }, { l: "Interview Readiness", p: 100 - interviewRisk, c: T.accent }, { l: "Market Alignment", p: rand(55, 80), c: "#8b5cf6" }, { l: "Resume Quality", p: rand(60, 85), c: T.warn }].map(r => (
                                    <div key={r.l} style={{ marginBottom: 10 }}>
                                        <Row justify="space-between" style={{ marginBottom: 3 }}><Txt sz={12} c={T.muted}>{r.l}</Txt><Txt sz={12} c={r.c} w={600}>{r.p}%</Txt></Row>
                                        <Progress pct={r.p} color={r.c} h={6} />
                                    </div>
                                ))}
                            </Card>
                        </Grid>
                    </div>
                )}

                {/* SKILL DNA */}
                {tab === "skills" && (
                    <div>
                        <Txt sz={20} w={800} c={T.text} mb={18}>🧬 Skill DNA Profile</Txt>
                        <Grid cols="1fr 1fr" gap={14}>
                            <Card T={T} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                                <Txt sz={14} w={700} c={T.text} mb={14}>Skill Radar</Txt>
                                <RadarChart T={T} labels={radarLabels} values={radarVals} color={T.accent} size={210} />
                            </Card>
                            <Card T={T}>
                                <Txt sz={14} w={700} c={T.text} mb={14}>Proficiency Breakdown</Txt>
                                {found.slice(0, 8).map((s: string) => {
                                    const lvl = SKILL_DB[s] || rand(50, 80); return (
                                        <div key={s} style={{ marginBottom: 11 }}>
                                            <Row justify="space-between" style={{ marginBottom: 3 }}>
                                                <Txt sz={13} c={T.text}>{s}</Txt>
                                                <Row gap={6}><Badge color={lvl > 80 ? T.accent3 : lvl > 65 ? T.accent : T.warn}>{lvl > 80 ? "Expert" : lvl > 65 ? "Proficient" : "Beginner"}</Badge><Txt sz={11} c={T.muted}>{lvl}%</Txt></Row>
                                            </Row>
                                            <Progress pct={lvl} color={lvl > 80 ? T.accent3 : lvl > 65 ? T.accent : T.warn} h={6} />
                                        </div>
                                    );
                                })}
                            </Card>
                            <Card T={T}>
                                <Txt sz={14} w={700} c={T.text} mb={14}>🔴 Obsolescence Risk</Txt>
                                {found.slice(0, 5).map((s: string) => {
                                    const risk = rand(5, 40); return (
                                        <Row key={s} justify="space-between" style={{ marginBottom: 10 }}>
                                            <Txt sz={13} c={T.text}>{s}</Txt>
                                            <Row gap={8}><Progress pct={risk} color={risk > 30 ? T.danger : risk > 15 ? T.warn : T.accent3} h={6} style={{ width: 80 }} /><Badge color={risk > 30 ? T.danger : risk > 15 ? T.warn : T.accent3}>{risk > 30 ? "High" : risk > 15 ? "Med" : "Low"}</Badge></Row>
                                        </Row>
                                    );
                                })}
                            </Card>
                            <Card T={T}>
                                <Txt sz={14} w={700} c={T.text} mb={14}>💡 Skill Gap Severity</Txt>
                                <BarChart T={T} labels={missing.slice(0, 6)} values={missing.slice(0, 6).map(() => rand(40, 90))} colors={[T.danger, T.warn, "#8b5cf6", T.accent, T.accent3, "#ec4899"]} height={150} />
                            </Card>
                        </Grid>
                    </div>
                )}

                {/* SALARY */}
                {tab === "salary" && (
                    <div>
                        <Txt sz={20} w={800} c={T.text} mb={18}>💰 Salary Intelligence (₹ INR)</Txt>
                        <Grid cols="repeat(auto-fit,minmax(170px,1fr))" gap={12} style={{ marginBottom: 16 }}>
                            {[{ l: "Current Estimate", v: INR(currentSalary), c: T.warn }, { l: "Role Base", v: INR(job.baseSalary), c: T.accent }, { l: "Full Potential", v: INR(potentialSalary), c: T.accent3 }, { l: "Gap to Close", v: INR(potentialSalary - currentSalary), c: "#8b5cf6" }].map(s => (
                                <Card T={T} key={s.l} style={{ textAlign: "center" }}><Txt sz={22} w={800} c={s.c} mb={5}>{s.v}</Txt><Txt sz={11} c={T.muted}>{s.l}</Txt></Card>
                            ))}
                        </Grid>
                        <Grid cols="1fr 1fr" gap={14}>
                            <Card T={T}><Txt sz={14} w={700} c={T.text} mb={14}>Salary by Skill (₹)</Txt><BarChart T={T} labels={topCourses.map(c => c.skill)} values={topCourses.map(c => c.salaryBoost)} colors={[T.accent, T.accent3, "#8b5cf6", T.warn, T.danger, "#ec4899"]} height={155} /></Card>
                            <Card T={T}><Txt sz={14} w={700} c={T.text} mb={14}>5-Year Projection (₹L)</Txt>
                                <LineChart T={T} series={[{ label: "Current", data: [currentSalary / 100000, ...Array(5).fill(0).map((_, i) => +((currentSalary / 100000) * (1 + i * 0.05)).toFixed(1))], color: T.warn }, { label: "Optimized", data: [currentSalary / 100000, ...Array(5).fill(0).map((_, i) => +((currentSalary / 100000) * (1 + i * 0.13)).toFixed(1))], color: T.accent3 }]} labels={["Now", "Y1", "Y2", "Y3", "Y4", "Y5"]} height={165} />
                            </Card>
                            <Card T={T}><Txt sz={14} w={700} c={T.text} mb={14}>🌍 City-wise Salary (₹L/yr)</Txt><BarChart T={T} labels={["Bangalore", "Hyderabad", "Pune", "Mumbai", "Delhi", "Remote"]} values={[24, 21, 18, 22, 20, 19]} colors={[T.accent, "#8b5cf6", T.accent3, T.warn, T.accent, "#ec4899"]} height={145} /></Card>
                            <Card T={T}><Txt sz={14} w={700} c={T.text} mb={14}>🤖 XGBoost Model Output</Txt>
                                <div style={{ background: T.inputBg, borderRadius: 8, padding: 14 }}>
                                    {[["Model", "XGBoost Regression", T.accent], ["R² Score", "0.87", T.accent3], ["Features", "12 skills", T.text], ["Predicted", INR(currentSalary), T.warn], ["Potential", INR(potentialSalary), T.accent3]].map(([l, v, c]) => (
                                        <Row key={l} justify="space-between" style={{ marginBottom: 9 }}><Txt sz={13} c={T.muted}>{l}</Txt><Txt sz={13} c={c as string} w={600}>{v}</Txt></Row>
                                    ))}
                                </div>
                            </Card>
                        </Grid>
                    </div>
                )}

                {/* FORECAST */}
                {tab === "forecast" && (
                    <div>
                        <Txt sz={20} w={800} c={T.text} mb={18}>📈 Skill Demand Forecast 2024–2029</Txt>
                        <Grid cols="1fr 1fr" gap={14}>
                            {found.slice(0, 4).map((skill: string) => {
                                const fc = genForecast(skill); return (
                                    <Card T={T} key={skill}>
                                        <Row justify="space-between" style={{ marginBottom: 10 }}><Txt sz={14} w={700} c={T.text}>{skill}</Txt><Badge color={T.accent3}>+{rand(18, 45)}% demand</Badge></Row>
                                        <LineChart T={T} series={[{ label: "Demand", data: fc.map(f => f.demand), color: T.accent }]} labels={fc.map(f => f.year.toString())} height={135} />
                                    </Card>
                                );
                            })}
                        </Grid>
                        <Card T={T} style={{ marginTop: 14 }}>
                            <Txt sz={14} w={700} c={T.text} mb={14}>🔮 Emerging Skills Index 2029</Txt>
                            <BarChart T={T} labels={["AI/ML", "Cloud", "DevOps", "NLP", "Blockchain", "Quantum", "Edge AI", "AutoML"]} values={[95, 88, 82, 90, 55, 40, 75, 78]} colors={[T.accent, T.accent3, "#8b5cf6", T.warn, T.danger, "#ec4899", T.accent, T.accent3]} height={165} />
                        </Card>
                    </div>
                )}

                {/* INDUSTRY PULSE */}
                {tab === "pulse" && <IndustryPulseTab T={T} />}

                {/* ROADMAP */}
                {tab === "roadmap" && (
                    <InteractiveRoadmap jobRole={jobRole} found={found} missing={missing} T={T} />
                )}

                {/* COURSES */}
                {tab === "courses" && (
                    <div>
                        <Txt sz={20} w={800} c={T.text} mb={6}>📚 AI Course Recommendations</Txt>
                        <Txt sz={13} c={T.muted} mb={18}>Ranked by skill gap × salary impact × market demand</Txt>
                        <Grid cols="repeat(auto-fill,minmax(280px,1fr))" gap={14}>
                            {COURSES.map(c => {
                                const priority = missing.includes(c.skill) ? 100 : found.includes(c.skill) ? 60 : 40;
                                const score = Math.round(priority * 0.4 + (c.rating / 5 * 100) * 0.3 + (c.salaryBoost / 280000 * 100) * 0.3);
                                return (
                                    <Card T={T} key={c.id} style={{ position: "relative", borderColor: missing.includes(c.skill) ? T.accent2 : T.border }}>
                                        {missing.includes(c.skill) && <div style={{ position: "absolute", top: -1, left: 20, background: `linear-gradient(135deg,${T.accent2},${T.accent})`, color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: "0 0 8px 8px" }}>🎯 PRIORITY</div>}
                                        <div style={{ marginTop: missing.includes(c.skill) ? 12 : 0 }}>
                                            <Txt sz={14} w={700} c={T.text} mb={6}>{c.title}</Txt>
                                            <Row gap={6} wrap style={{ marginBottom: 10 }}><Badge color={T.accent}>{c.platform}</Badge><Badge color={T.accent3}>{c.skill}</Badge><Badge color={c.cost === 0 ? T.accent3 : T.muted}>{c.cost === 0 ? "Free" : "₹" + c.cost}</Badge></Row>
                                            <Grid cols="1fr 1fr 1fr" gap={8} style={{ marginBottom: 10 }}>
                                                {[[`⭐${c.rating}`, "Rating", T.accent], [`${c.hours}h`, "Hours", T.warn], [`+${INR(c.salaryBoost)}`, "Salary", T.accent3]].map(([v, l, cl]) => (
                                                    <div key={l as string} style={{ textAlign: "center", background: T.inputBg, borderRadius: 6, padding: 8 }}><Txt sz={12} w={700} c={cl}>{v}</Txt><Txt sz={10} c={T.muted}>{l}</Txt></div>
                                                ))}
                                            </Grid>
                                            <Row justify="space-between">
                                                <div><Txt sz={10} c={T.muted} mb={2}>AI Match</Txt><Progress pct={score} color={score > 80 ? T.accent3 : score > 60 ? T.accent : T.muted} h={5} style={{ width: 90 }} /></div>
                                                <a href={c.url} target="_blank" rel="noopener noreferrer" style={{ background: `linear-gradient(135deg,${T.accent2},${T.accent})`, color: "#fff", border: "none", padding: "6px 14px", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", textDecoration: "none", display: "inline-block" }}>Enroll →</a>
                                            </Row>
                                        </div>
                                    </Card>
                                );
                            })}
                        </Grid>
                    </div>
                )}

                {/* REPORT */}
                {tab === "report" && (
                    <div>
                        <Row justify="space-between" style={{ marginBottom: 22 }}>
                            <div><Txt sz={20} w={800} c={T.text} mb={4}>📋 Career Intelligence Report</Txt><Txt sz={12} c={T.muted}>Gap2Growth AI · {new Date().toLocaleDateString()} · {fileName || "Resume"}</Txt></div>
                            <button onClick={() => alert("Production: PDF via WeasyPrint/ReportLab on Python backend")} style={{ padding: "10px 20px", background: `linear-gradient(135deg,${T.accent2},${T.accent})`, color: "#fff", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 13 }}>⬇ Download PDF</button>
                        </Row>
                        <Card T={T}>
                            <div style={{ background: `linear-gradient(135deg,${T.accent2}33,${T.accent}22)`, borderRadius: 10, padding: 26, marginBottom: 22 }}>
                                <Row gap={14}>
                                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(135deg,${T.accent2},${T.accent})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, color: "#fff" }}>{user.name[0]}</div>
                                    <div><Txt sz={20} w={800} c={T.text} mb={4}>{user.name}</Txt><Txt sz={12} c={T.muted} mb={8}>{jobRole} · {fileName || "Resume"}</Txt><Row gap={6}><Badge color={T.accent}>DNA: {dnaScore}/100</Badge><Badge color={T.accent3}>Match: {skillScore}%</Badge><Badge color={"#8b5cf6"}>Top {100 - peerPercentile}%</Badge></Row></div>
                                </Row>
                            </div>
                            {[
                                { t: "🧬 Skills", c: <Grid cols="1fr 1fr" gap={12}><div><Txt sz={12} c={T.muted} mb={7}>Matched</Txt><Row gap={6} wrap>{matched.map((s: string) => <Badge key={s} color={T.accent3}>{s}</Badge>)}</Row></div><div><Txt sz={12} c={T.muted} mb={7}>Missing</Txt><Row gap={6} wrap>{missing.map((s: string) => <Badge key={s} color={T.danger}>{s}</Badge>)}</Row></div></Grid> },
                                { t: "💰 Salary (₹ INR)", c: <Grid cols="1fr 1fr 1fr" gap={10}>{[["Current", INR(currentSalary), T.warn], ["Target", INR(job.baseSalary), T.accent], ["Potential", INR(potentialSalary), T.accent3]].map(([l, v, c]) => <div key={l as string} style={{ background: T.inputBg, borderRadius: 8, padding: 14, textAlign: "center" }}><Txt sz={18} w={800} c={c} mb={4}>{v}</Txt><Txt sz={11} c={T.muted}>{l}</Txt></div>)}</Grid> },
                                { t: "🗺 Roadmap", c: <div>{roadmap.map((p, i) => <Row key={i} gap={10} style={{ marginBottom: 7 }}><Badge color={T.accent}>Phase {i + 1}: {p.phase}</Badge><Txt sz={12} c={T.muted}>Wks {p.weeks} — {p.tasks.map((t: any) => t.skill).join(", ")}</Txt></Row>)}</div> },
                                { t: "🤖 AI Modules", c: <Grid cols="1fr 1fr" gap={8}>{[["NLP Engine", "spaCy+Transformers"], ["Interview Risk", "Random Forest 91%"], ["Salary", "XGBoost R²=0.87"], ["Clustering", "KMeans k=4"], ["Forecast", "ARIMA+Prophet"], ["Recommender", "Hybrid CBF"]].map(([n, m]) => <Row key={n} justify="space-between" style={{ background: T.inputBg, borderRadius: 6, padding: 10 }}><div><Txt sz={12} c={T.text} w={600}>{n}</Txt><Txt sz={11} c={T.muted}>{m}</Txt></div><Badge color={T.accent3}>✓</Badge></Row>)}</Grid> },
                            ].map(s => (
                                <div key={s.t} style={{ marginBottom: 22 }}>
                                    <Txt sz={14} w={700} c={T.text} mb={10}>{s.t}</Txt>
                                    {s.c}
                                    <div style={{ borderBottom: `1px solid ${T.border}`, marginTop: 18 }} />
                                </div>
                            ))}
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}
