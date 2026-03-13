import { useState, useEffect, useRef } from "react";
import { Icons } from "./Icons.jsx";
import { AQIBadge, MockMap } from "./components.jsx";

// ── ONBOARDING ────────────────────────────────────────────────────────────────
export function OnboardingScreen({ next }) {
  return (
    <div className="screen animate-in" style={{ background: "#0a0a0a", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "40px 32px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icons.Wind s={22} c="#0a0a0a" />
          </div>
          <span className="font-mono" style={{ color: "white", fontSize: 18, fontWeight: 700, letterSpacing: "0.1em" }}>AIRPATH</span>
        </div>
        <div style={{ width: 40, height: 2, background: "white", marginTop: 8 }} />
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 32px" }}>
        <div style={{ width: "100%", position: "relative" }}>
          <div style={{ width: 240, height: 240, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.15)", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ width: 200, height: 200, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 160, height: 160, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <circle cx="38" cy="14" r="8" fill="white" opacity="0.9" />
                  <path d="M38 22 L32 38 L20 50" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
                  <path d="M38 22 L44 38 L58 46" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
                  <path d="M32 38 L26 56 L18 66" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
                  <path d="M44 38 L50 56 L60 68" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
                </svg>
              </div>
            </div>
            {[
              { top: 20, right: 30, color: "#22c55e", label: "32" },
              { top: 80, right: -10, color: "#eab308", label: "78" },
              { bottom: 30, right: 20, color: "#ef4444", label: "142" },
            ].map((dot, i) => (
              <div key={i} style={{ position: "absolute", top: dot.top, right: dot.right, bottom: dot.bottom, background: "rgba(255,255,255,0.06)", border: `1px solid ${dot.color}40`, borderRadius: 8, padding: "4px 8px", display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: dot.color }} />
                <span className="font-mono" style={{ color: "white", fontSize: 11 }}>AQI {dot.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "0 32px 40px" }}>
        <h1 className="font-display" style={{ color: "white", fontSize: 52, lineHeight: 1, marginBottom: 12 }}>
          BREATHE<br />SMARTER,<br />RUN FURTHER
        </h1>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.6, marginBottom: 32 }}>
          Find healthier running and cycling routes using real-time air quality data.
        </p>
        <button className="btn-primary" onClick={next} style={{ background: "white", color: "#0a0a0a" }}>
          Get Started →
        </button>
        <p style={{ textAlign: "center", marginTop: 16, color: "rgba(255,255,255,0.3)", fontSize: 12 }}>Free. No account needed.</p>
      </div>
    </div>
  );
}

// ── PERMISSION ────────────────────────────────────────────────────────────────
export function PermissionScreen({ next }) {
  const [loading, setLoading] = useState(false);
  const allow = () => { setLoading(true); setTimeout(next, 1200); };
  return (
    <div className="screen animate-in" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 32px", height: "100%" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100%" }}>
        <div style={{ width: 88, height: 88, borderRadius: 28, background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32, boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
          <Icons.Location s={38} c="white" />
        </div>
        <h2 style={{ fontSize: 26, fontWeight: 700, textAlign: "center", marginBottom: 12, lineHeight: 1.2 }}>Allow Location<br />Access</h2>
        <p style={{ color: "#8a8a85", textAlign: "center", lineHeight: 1.7, fontSize: 15, maxWidth: 260 }}>
          We need your location to suggest the cleanest routes nearby.
        </p>
        <div style={{ marginTop: 40, width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
          <button className="btn-primary" onClick={allow} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            {loading ? <div className="loader" style={{ borderTopColor: "white" }} /> : "Allow Location Access"}
          </button>
          <button className="btn-ghost" style={{ width: "100%" }}>Not now</button>
        </div>
      </div>
      <p style={{ fontSize: 12, color: "#8a8a85", textAlign: "center", lineHeight: 1.5 }}>
        Your location is only used to suggest routes.<br />We never store or share it.
      </p>
    </div>
  );
}

// ── HOME ──────────────────────────────────────────────────────────────────────
export function HomeScreen({ navigate }) {
  const aqi = 42;
  const color = "#22c55e";
  const time = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  return (
    <div className="screen animate-in" style={{ paddingBottom: 0 }}>
      <div style={{ padding: "24px 24px 0", background: "#0a0a0a" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <Icons.Location s={14} c="rgba(255,255,255,0.5)" />
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>Sector 17, Chandigarh</span>
            </div>
            <span className="font-mono" style={{ color: "white", fontSize: 13 }}>{time}</span>
          </div>
          <button onClick={() => navigate("profile")} style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(255,255,255,0.08)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icons.User s={18} c="white" />
          </button>
        </div>
        <div style={{ paddingBottom: 32, textAlign: "center" }}>
          <p className="font-mono" style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: "0.15em", marginBottom: 8 }}>AIR QUALITY INDEX</p>
          <div className="aqi-ring-container" style={{ marginBottom: 12, height: 120, width: 120, margin: "0 auto 12px" }}>
            <div className="pulse-ring" style={{ color }} />
            <div className="pulse-ring" style={{ color, animationDelay: "0.7s" }} />
            <div className="font-display" style={{ fontSize: 96, color, lineHeight: 1 }}>{aqi}</div>
          </div>
          <AQIBadge value={aqi} />
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, marginTop: 12 }}>Great time for outdoor activity</p>
        </div>
      </div>

      <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[{ label: "HUMIDITY", val: "62%", icon: "💧" }, { label: "WIND", val: "12 km/h", icon: "🌬️" }].map((s, i) => (
            <div key={i} className="card" style={{ padding: 16 }}>
              <span style={{ fontSize: 20 }}>{s.icon}</span>
              <div className="font-display" style={{ fontSize: 28, marginTop: 4 }}>{s.val}</div>
              <div className="font-mono" style={{ fontSize: 10, color: "#8a8a85", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
        <div className="card" style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <span style={{ fontSize: 22 }}>✅</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Excellent Air Quality</div>
              <div style={{ fontSize: 13, color: "#4a4a47", lineHeight: 1.5 }}>AQI is low. All outdoor activities are safe. Best window: next 4 hours.</div>
            </div>
          </div>
        </div>
        <button className="btn-primary" onClick={() => navigate("planner")} style={{ marginTop: 4, fontSize: 17, padding: "20px" }}>Plan a Route →</button>
        <button className="btn-outline" onClick={() => navigate("heatmap")} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%" }}>
          <Icons.Layers s={18} />View AQI Heatmap
        </button>
      </div>
    </div>
  );
}

// ── PLANNER ───────────────────────────────────────────────────────────────────
export function PlannerScreen({ navigate, back }) {
  const [selected, setSelected] = useState(5);
  const [activity, setActivity] = useState("run");
  const [pref, setPref] = useState(0);

  return (
    <div className="screen animate-in" style={{ padding: "24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <button onClick={back} style={{ width: 40, height: 40, borderRadius: 12, border: "1.5px solid #e8e8e3", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icons.ArrowLeft s={18} />
        </button>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700 }}>Plan Route</h2>
          <p style={{ fontSize: 13, color: "#8a8a85" }}>Set your activity preferences</p>
        </div>
      </div>

      <div style={{ marginBottom: 24 }}>
        <label className="font-mono" style={{ fontSize: 11, color: "#8a8a85", letterSpacing: "0.1em", marginBottom: 10, display: "block" }}>ACTIVITY TYPE</label>
        <div className="toggle-pill">
          {[{ id: "run", label: "🏃 Run" }, { id: "cycle", label: "🚴 Cycle" }, { id: "walk", label: "🚶 Walk" }].map(a => (
            <button key={a.id} className={`toggle-option ${activity === a.id ? "active" : ""}`} onClick={() => setActivity(a.id)}>{a.label}</button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 24 }}>
        <label className="font-mono" style={{ fontSize: 11, color: "#8a8a85", letterSpacing: "0.1em", marginBottom: 10, display: "block" }}>START LOCATION</label>
        <div className="card" style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px" }}>
          <Icons.Location s={18} c="#22c55e" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Current Location</div>
            <div style={{ fontSize: 12, color: "#8a8a85" }}>Sector 17, Chandigarh</div>
          </div>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} />
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <label className="font-mono" style={{ fontSize: 11, color: "#8a8a85", letterSpacing: "0.1em", marginBottom: 10, display: "block" }}>DISTANCE</label>
        <div className="distance-grid">
          {[3, 5, 10].map(d => (
            <button key={d} className={`distance-btn ${selected === d ? "selected" : ""}`} onClick={() => setSelected(d)}>
              <span className="dist-num">{d}</span><span className="dist-unit">km</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <label className="font-mono" style={{ fontSize: 11, color: "#8a8a85", letterSpacing: "0.1em", marginBottom: 10, display: "block" }}>ROUTE PREFERENCE</label>
        {[
          { label: "Cleanest Air", desc: "Prioritize lowest AQI" },
          { label: "Shortest Path", desc: "Prioritize distance" },
          { label: "Balanced", desc: "Mix of both" },
        ].map((opt, i) => (
          <div key={i} className="card" onClick={() => setPref(i)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", cursor: "pointer", marginBottom: 8, borderColor: pref === i ? "#0a0a0a" : undefined }}>
            <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${pref === i ? "#0a0a0a" : "#d0d0cb"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {pref === i && <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#0a0a0a" }} />}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{opt.label}</div>
              <div style={{ fontSize: 12, color: "#8a8a85" }}>{opt.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <button className="btn-primary" onClick={() => navigate("map")} style={{ fontSize: 16, padding: "18px" }}>Generate Route →</button>
    </div>
  );
}

// ── MAP ───────────────────────────────────────────────────────────────────────
export function MapScreen({ navigate, back }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1500); return () => clearTimeout(t); }, []);

  return (
    <div className="screen animate-in" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "16px 24px", background: "#f5f5f0", borderBottom: "1px solid #e8e8e3" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <button onClick={back} style={{ width: 36, height: 36, borderRadius: 10, border: "1.5px solid #e8e8e3", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icons.ArrowLeft s={16} />
          </button>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>5 km Route</h3>
            <p style={{ fontSize: 12, color: "#8a8a85" }}>Sector 17 → Leisure Valley</p>
          </div>
          <AQIBadge value={38} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {[{ label: "DISTANCE", val: "5.0 km" }, { label: "AVG AQI", val: "38" }, { label: "EST TIME", val: "28 min" }].map((s, i) => (
            <div key={i} style={{ background: "#e8e8e3", borderRadius: 10, padding: "10px 12px", textAlign: "center" }}>
              <div className="font-mono" style={{ fontSize: 16, fontWeight: 700 }}>{s.val}</div>
              <div className="font-mono" style={{ fontSize: 9, color: "#8a8a85", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {loading ? (
          <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, background: "#e8e8e3" }}>
            <div className="loader" />
            <span className="font-mono" style={{ fontSize: 13, color: "#8a8a85" }}>Calculating cleanest route...</span>
          </div>
        ) : (
          <div style={{ height: "100%" }}><MockMap showRoute height="100%" /></div>
        )}
        {!loading && (
          <div style={{ position: "absolute", top: 12, right: 12, background: "white", borderRadius: 12, padding: "8px 12px", boxShadow: "0 4px 16px rgba(0,0,0,0.12)", display: "flex", flexDirection: "column", gap: 4 }}>
            <div className="font-mono" style={{ fontSize: 9, color: "#8a8a85" }}>CURRENT AQI</div>
            <div className="font-display" style={{ fontSize: 32, color: "#22c55e" }}>38</div>
          </div>
        )}
      </div>

      <div style={{ padding: "16px 24px 20px", background: "#f5f5f0", borderTop: "1px solid #e8e8e3" }}>
        <button className="btn-primary" onClick={() => navigate("tracking")} disabled={loading} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <Icons.Play s={18} c="white" />Start Activity
        </button>
      </div>
    </div>
  );
}

// ── HEATMAP ───────────────────────────────────────────────────────────────────
export function HeatmapScreen({ back }) {
  const [heatmap, setHeatmap] = useState(true);
  return (
    <div className="screen animate-in" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <MockMap showHeatmap={heatmap} height="100%" />
        <div style={{ position: "absolute", top: 16, left: 16, right: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <button onClick={back} style={{ width: 40, height: 40, borderRadius: 12, background: "white", border: "none", cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icons.ArrowLeft s={18} />
          </button>
          <button onClick={() => setHeatmap(!heatmap)} style={{ padding: "10px 14px", borderRadius: 12, background: heatmap ? "#0a0a0a" : "white", color: heatmap ? "white" : "#0a0a0a", border: "none", cursor: "pointer", fontFamily: "'DM Sans'", fontWeight: 600, fontSize: 13, boxShadow: "0 2px 12px rgba(0,0,0,0.15)", display: "flex", alignItems: "center", gap: 6 }}>
            <Icons.Layers s={14} c={heatmap ? "white" : "#0a0a0a"} />
            {heatmap ? "Hide Heatmap" : "Show Heatmap"}
          </button>
        </div>
        {heatmap && (
          <div style={{ position: "absolute", bottom: 20, left: 16, background: "white", borderRadius: 12, padding: "12px 16px", boxShadow: "0 4px 16px rgba(0,0,0,0.12)" }}>
            <div className="font-mono" style={{ fontSize: 10, color: "#8a8a85", marginBottom: 8 }}>AQI LEVEL</div>
            {[{ color: "#22c55e", label: "Good (0–50)" }, { color: "#eab308", label: "Moderate (51–100)" }, { color: "#f97316", label: "Unhealthy (101–150)" }, { color: "#ef4444", label: "Poor (150+)" }].map((l, i) => (
              <div key={i} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: i < 3 ? 6 : 0 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: l.color }} />
                <span style={{ fontSize: 12 }}>{l.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── TRACKING ──────────────────────────────────────────────────────────────────
export function TrackingScreen({ navigate }) {
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dist, setDist] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (!paused) {
      ref.current = setInterval(() => {
        setElapsed(e => e + 1);
        setDist(d => +(d + 0.0018).toFixed(4));
      }, 1000);
    }
    return () => clearInterval(ref.current);
  }, [paused]);

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="screen animate-in" style={{ background: "#0a0a0a", display: "flex", flexDirection: "column", height: "100%", padding: "28px 28px 20px" }}>
      <div style={{ marginBottom: 32 }}>
        <p className="font-mono" style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: "0.15em", marginBottom: 4 }}>
          {paused ? "⏸ PAUSED" : "● RECORDING"}
        </p>
        <h2 style={{ color: "white", fontSize: 20, fontWeight: 700 }}>Activity in Progress</h2>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 0 }}>
        <div style={{ marginBottom: 32 }}>
          <div className="font-display" style={{ fontSize: 80, color: "white", lineHeight: 1 }}>{fmt(elapsed)}</div>
          <div className="font-mono" style={{ fontSize: 14, color: "#8a8a85", marginTop: 4 }}>ELAPSED TIME</div>
        </div>
        <div style={{ marginBottom: 32 }}>
          <div className="font-display" style={{ fontSize: 80, color: "white", lineHeight: 1 }}>{dist.toFixed(2)}</div>
          <div className="font-mono" style={{ fontSize: 14, color: "#8a8a85", marginTop: 4 }}>KILOMETERS</div>
        </div>
        <div className="card" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div className="font-mono" style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, letterSpacing: "0.1em", marginBottom: 6 }}>AQI EXPOSURE</div>
              <div className="font-display" style={{ fontSize: 48, color: "#22c55e" }}>36</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <AQIBadge value={36} />
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 8 }}>Low pollution<br />route segment</div>
            </div>
          </div>
          <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2, marginTop: 16 }}>
            <div style={{ width: `${Math.min((dist / 5) * 100, 100)}%`, height: "100%", background: "#22c55e", borderRadius: 2, transition: "width 0.5s" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>0 km</span>
            <span className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>5 km</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        <button onClick={() => setPaused(!paused)} style={{ flex: 1, height: 64, borderRadius: 20, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {paused ? <Icons.Play s={28} c="white" /> : <Icons.Pause s={28} c="white" />}
        </button>
        <button onClick={() => navigate("summary")} style={{ flex: 1, height: 64, borderRadius: 20, background: "#ef4444", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icons.Stop s={28} c="white" />
        </button>
      </div>
    </div>
  );
}

// ── SUMMARY ───────────────────────────────────────────────────────────────────
export function SummaryScreen({ navigate }) {
  return (
    <div className="screen animate-in" style={{ padding: "28px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <Icons.Check s={28} c="white" />
        </div>
        <h1 className="font-display" style={{ fontSize: 42 }}>WORKOUT COMPLETE</h1>
        <p style={{ color: "#8a8a85", fontSize: 14 }}>Nice effort! Here's your summary.</p>
      </div>

      <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: 20, border: "1.5px solid #e8e8e3" }}>
        <MockMap showRoute height={160} />
        <div style={{ padding: "12px 16px", background: "#e8e8e3", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Sector 17 → Leisure Valley</span>
          <span className="font-mono" style={{ fontSize: 12, color: "#8a8a85" }}>5.0 km</span>
        </div>
      </div>

      <div className="stat-grid" style={{ marginBottom: 16 }}>
        {[{ label: "DISTANCE", val: "5.0 km", dark: true }, { label: "DURATION", val: "28:42", dark: false }, { label: "AVG AQI", val: "38", dark: false }, { label: "PACE", val: "5:44/km", dark: true }].map((s, i) => (
          <div key={i} className={s.dark ? "stat-card" : "stat-card-light"}>
            <div className="font-display" style={{ fontSize: 34 }}>{s.val}</div>
            <div className="font-mono" style={{ fontSize: 10, opacity: 0.5 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ background: "#f0fdf4", borderColor: "#bbf7d0", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ fontSize: 20 }}>🌿</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Low Pollution Exposure</div>
            <div style={{ fontSize: 13, color: "#4a4a47", lineHeight: 1.5 }}>Your route had 34% lower AQI exposure than the city average. Great choice!</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button className="btn-primary" onClick={() => navigate("home")} style={{ flex: 1 }}>Back to Home</button>
        <button className="btn-outline" onClick={() => navigate("profile")} style={{ flex: 1 }}>View Profile</button>
      </div>
    </div>
  );
}

// ── PROFILE ───────────────────────────────────────────────────────────────────
export function ProfileScreen({ back }) {
  const activities = [
    { date: "Mar 10", dist: "5.0 km", aqi: 42, type: "Run" },
    { date: "Mar 8", dist: "3.2 km", aqi: 58, type: "Run" },
    { date: "Mar 6", dist: "10.0 km", aqi: 35, type: "Cycle" },
    { date: "Mar 4", dist: "5.0 km", aqi: 71, type: "Run" },
    { date: "Mar 1", dist: "3.0 km", aqi: 44, type: "Walk" },
  ];

  return (
    <div className="screen animate-in">
      <div style={{ background: "#0a0a0a", padding: "24px 24px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <button onClick={back} style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.08)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icons.ArrowLeft s={16} c="white" />
          </button>
          <span style={{ color: "white", fontSize: 18, fontWeight: 700 }}>Profile</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>👤</div>
          <div>
            <div style={{ color: "white", fontSize: 18, fontWeight: 700 }}>Aryan Sharma</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>Running since Jan 2025</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 24px" }}>
        <div className="stat-grid" style={{ marginBottom: 20 }}>
          {[{ label: "ACTIVITIES", val: "24", dark: true }, { label: "TOTAL KM", val: "118.4", dark: false }, { label: "AVG AQI", val: "47", dark: false }, { label: "STREAK", val: "6 days", dark: true }].map((s, i) => (
            <div key={i} className={s.dark ? "stat-card" : "stat-card-light"}>
              <div className="font-display" style={{ fontSize: 32 }}>{s.val}</div>
              <div className="font-mono" style={{ fontSize: 10, opacity: 0.5 }}>{s.label}</div>
            </div>
          ))}
        </div>
        <div className="font-mono" style={{ fontSize: 11, color: "#8a8a85", letterSpacing: "0.1em", marginBottom: 4 }}>RECENT ACTIVITIES</div>
        {activities.map((a, i) => {
          const aqiColor = a.aqi <= 50 ? "#22c55e" : a.aqi <= 100 ? "#eab308" : "#ef4444";
          return (
            <div key={i} className="activity-row">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: "#e8e8e3", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                  {a.type === "Run" ? "🏃" : a.type === "Cycle" ? "🚴" : "🚶"}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{a.type} · {a.dist}</div>
                  <div style={{ fontSize: 12, color: "#8a8a85" }}>{a.date}</div>
                </div>
              </div>
              <div className="font-mono" style={{ fontSize: 14, color: aqiColor, fontWeight: 700 }}>AQI {a.aqi}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
