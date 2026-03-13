import { useState } from "react";
import { Icons } from "./Icons.jsx";
import {
  OnboardingScreen,
  PermissionScreen,
  HomeScreen,
  PlannerScreen,
  MapScreen,
  HeatmapScreen,
  TrackingScreen,
  SummaryScreen,
  ProfileScreen,
} from "./screens.jsx";

const SCREENS_WITH_NAV = ["home", "heatmap", "profile"];

export default function App() {
  const [screen, setScreen] = useState("onboarding");
  const [history, setHistory] = useState([]);

  const navigate = (s) => {
    setHistory((h) => [...h, screen]);
    setScreen(s);
  };

  const back = () => {
    const h = [...history];
    const prev = h.pop();
    setHistory(h);
    setScreen(prev || "home");
  };

  const time = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit", minute: "2-digit", hour12: false,
  });

  const showNav = SCREENS_WITH_NAV.includes(screen);
  const showStatus = screen !== "onboarding";

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="phone-shell">
        {showStatus && (
          <div className="status-bar">
            <span>{time}</span>
            <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span>▲▲▲</span><span>WiFi</span><span>100%</span>
            </span>
          </div>
        )}

        <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          {screen === "onboarding" && <OnboardingScreen next={() => navigate("permission")} />}
          {screen === "permission" && <PermissionScreen next={() => navigate("home")} />}
          {screen === "home" && <HomeScreen navigate={navigate} />}
          {screen === "planner" && <PlannerScreen navigate={navigate} back={back} />}
          {screen === "map" && <MapScreen navigate={navigate} back={back} />}
          {screen === "heatmap" && <HeatmapScreen back={back} />}
          {screen === "tracking" && <TrackingScreen navigate={navigate} />}
          {screen === "summary" && <SummaryScreen navigate={navigate} />}
          {screen === "profile" && <ProfileScreen back={back} />}
        </div>

        {showNav && (
          <nav className="nav-bar">
            {[
              { id: "home", label: "Home", Icon: Icons.Home },
              { id: "heatmap", label: "Map", Icon: Icons.Map },
              { id: "tracking", label: "Track", Icon: Icons.Activity },
              { id: "profile", label: "Profile", Icon: Icons.User },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                className={`nav-item ${screen === id ? "active" : ""}`}
                onClick={() => id === "tracking" ? navigate("tracking") : navigate(id)}
              >
                <div style={{ width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon s={22} c={screen === id ? "white" : "rgba(255,255,255,0.35)"} />
                </div>
                <span className="nav-label">{label}</span>
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
