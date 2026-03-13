export function AQIBadge({ value }) {
  const color = value <= 50 ? "#22c55e" : value <= 100 ? "#eab308" : "#ef4444";
  const label = value <= 50 ? "Good" : value <= 100 ? "Moderate" : "Poor";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "4px 10px", borderRadius: 100,
      background: color + "22", border: `1.5px solid ${color}44`,
      color, fontFamily: "'DM Sans'", fontWeight: 600, fontSize: 13,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
      {label}
    </span>
  );
}

export function MockMap({ showRoute = false, showHeatmap = false, height = 280 }) {
  return (
    <div className="map-container" style={{ height, width: "100%" }}>
      <div className="map-grid" />
      {[
        { top: 20, left: 20, w: 60, h: 50 }, { top: 20, left: 110, w: 80, h: 50 },
        { top: 20, left: 220, w: 70, h: 50 }, { top: 90, left: 20, w: 60, h: 60 },
        { top: 90, left: 110, w: 80, h: 60 }, { top: 90, left: 220, w: 70, h: 60 },
        { top: 170, left: 20, w: 60, h: 50 }, { top: 170, left: 110, w: 80, h: 50 },
        { top: 170, left: 220, w: 70, h: 50 }, { top: 240, left: 20, w: 130, h: 50 },
        { top: 240, left: 180, w: 110, h: 50 },
      ].map((b, i) => (
        <div key={i} className="map-block" style={{ top: b.top, left: b.left, width: b.w, height: b.h }} />
      ))}
      <div className="map-road-h" style={{ top: 82, left: 0, width: "100%" }} />
      <div className="map-road-h" style={{ top: 162, left: 0, width: "100%" }} />
      <div className="map-road-h" style={{ top: 232, left: 0, width: "100%" }} />
      <div className="map-road-v" style={{ top: 0, left: 92, height: "100%" }} />
      <div className="map-road-v" style={{ top: 0, left: 202, height: "100%" }} />
      <div className="map-road-v" style={{ top: 0, left: 300, height: "100%" }} />
      {showHeatmap && <>
        <div className="heatmap-blob" style={{ width: 160, height: 160, background: "#22c55e", top: -30, left: 10 }} />
        <div className="heatmap-blob" style={{ width: 140, height: 140, background: "#eab308", top: 60, left: 140 }} />
        <div className="heatmap-blob" style={{ width: 120, height: 120, background: "#ef4444", top: 100, left: 230 }} />
        <div className="heatmap-blob" style={{ width: 100, height: 100, background: "#22c55e", top: 160, left: 20 }} />
        <div className="heatmap-blob" style={{ width: 130, height: 130, background: "#f97316", top: 140, left: 180 }} />
      </>}
      {showRoute && (
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <path
            d="M 50 260 L 50 165 L 100 165 L 100 85 L 210 85 L 210 165 L 310 165 L 310 85 L 340 85"
            stroke="#0a0a0a" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="8,4"
          />
          <circle cx="50" cy="260" r="8" fill="#0a0a0a" /><circle cx="50" cy="260" r="4" fill="white" />
          <circle cx="340" cy="85" r="8" fill="#22c55e" /><circle cx="340" cy="85" r="4" fill="white" />
        </svg>
      )}
      <div style={{ position: "absolute", top: 244, left: 40 }}>
        <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#0a0a0a", border: "3px solid white", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }} />
      </div>
    </div>
  );
}
