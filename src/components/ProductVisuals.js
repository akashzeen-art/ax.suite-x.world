import React from "react";
import "./ProductVisuals.css";
import { OTT_RAINBOW } from "../productThemes";

/* ── Products scroll panel mockups ── */
export function PanelVisual({ id, accent, accent2, accent3 }) {
  if (id === 1) return (
    <div className="pv pv--vpn">
      <div className="pv__vpn-grid" />
      <div className="pv__vpn-phone">
        <div className="pv__vpn-notch" />
        <div className="pv__vpn-screen">
          <div className="pv__vpn-appbar">suitx  VPN</div>
          <div className="pv__vpn-status">● NOT PROTECTED</div>
          <div className="pv__vpn-connect">
            <div className="pv__vpn-ring" />
            <span>⚡</span>
            <small>Tap to Connect</small>
          </div>
          <div className="pv__vpn-ip">
            <span>YOUR IP ADDRESS</span>
            <strong>103.21.58.142</strong>
            <em>📍 India • Exposed</em>
          </div>
        </div>
      </div>
      <div className="pv__vpn-badge" style={{ borderColor: accent + "55", color: accent2 }}>
        8 SERVERS • 4 CONTINENTS
      </div>
    </div>
  );

  if (id === 2) return (
    <div className="pv pv--av">
      <div className="pv__av-shield">
        <div className="pv__av-shield-inner" style={{ borderColor: accent }}>
          <span>🛡️</span>
        </div>
        <div className="pv__av-scan" style={{ background: `conic-gradient(${accent} 0% 78%, rgba(255,255,255,0.08) 78%)` }} />
      </div>
      <div className="pv__av-stats">
        {["🦠 0 Threats", "🔍 Scanning", "✅ Protected"].map((t, i) => (
          <div key={i} className="pv__av-stat" style={{ borderColor: accent + "44" }}>{t}</div>
        ))}
      </div>
      <div className="pv__av-badge" style={{ color: accent }}>99.98% Detection Rate</div>
    </div>
  );

  if (id === 3) return (
    <div className="pv pv--wifi">
      <div className="pv__wifi-grid" />
      <div className="pv__wifi-hub">
        <div className="pv__wifi-hub-icon" style={{ background: accent, boxShadow: `0 8px 32px ${accent}55` }}>📶</div>
        <span className="pv__wifi-hub-label" style={{ color: accent }}>HUB</span>
      </div>
      {[
        { icon: "💻", label: "Laptop", pos: "tl" },
        { icon: "📱", label: "Phone", pos: "tr" },
        { icon: "📺", label: "TV", pos: "bl" },
        { icon: "🖥️", label: "PC", pos: "br" },
      ].map((d, i) => (
        <div key={i} className={`pv__wifi-device pv__wifi-device--${d.pos}`}>
          <span>{d.icon}</span>
          <small>{d.label}</small>
        </div>
      ))}
      <div className="pv__wifi-speed">
        <div><span>Download</span><div className="pv__wifi-bar"><div style={{ width: "82%", background: accent }} /></div><strong>312 Mbps</strong></div>
        <div><span>Upload</span><div className="pv__wifi-bar"><div style={{ width: "64%", background: accent2 }} /></div><strong>148 Mbps</strong></div>
      </div>
      <div className="pv__wifi-live" style={{ color: accent, borderColor: accent + "44" }}>🟢 Hotspot Active</div>
    </div>
  );

  if (id === 4) return (
    <div className="pv pv--ott">
      <div className="pv__ott-glow" style={{ background: `radial-gradient(circle, rgba(168,85,247,0.35), rgba(59,130,246,0.15) 50%, transparent 70%)` }} />
      <div className="pv__ott-screen">
        <div className="pv__ott-hero-bar" style={{ background: OTT_RAINBOW }}>
          <span>DRAMA</span>
        </div>
        <div className="pv__ott-hero-title">Hearts & Shadows</div>
        <div className="pv__ott-hero-meta">Drama • Romance • HD</div>
      </div>
      <div className="pv__ott-row">
        {[
          { name: "Romance", color: "#ec4899", emoji: "💔" },
          { name: "Family", color: "#f59e0b", emoji: "👨‍👩‍👧" },
          { name: "Thriller", color: "#6366f1", emoji: "🌙" },
          { name: "Classic", color: "#a855f7", emoji: "🎭" },
        ].map((p, i) => (
          <div key={i} className="pv__ott-card" style={{ borderColor: p.color + "55" }}>
            <div className="pv__ott-poster" style={{ background: `linear-gradient(160deg, ${p.color}cc, ${p.color}44)` }}>
              <span>{p.emoji}</span>
              <div className="pv__ott-play" style={{ background: OTT_RAINBOW }}>▶</div>
            </div>
            <span>{p.name}</span>
          </div>
        ))}
      </div>
      <div className="pv__ott-badge" style={{ color: accent2, borderColor: accent + "55" }}>Drama Series • HD • Binge Watch</div>
    </div>
  );

  if (id === 5) return (
    <div className="pv pv--quiz">
      <div className="pv__quiz-timer" style={{ borderColor: accent + "55", color: accent }}>
        ⏱ 00:28 <span>Q 7/10</span>
      </div>
      <div className="pv__quiz-podium">
        {[
          { rank: 2, name: "Alex", score: "8,420", h: "60%" },
          { rank: 1, name: "You", score: "9,150", h: "80%" },
          { rank: 3, name: "Sam", score: "7,890", h: "45%" },
        ].map((p, i) => (
          <div key={i} className="pv__quiz-bar-wrap">
            <div className="pv__quiz-bar" style={{ height: p.h, background: `linear-gradient(180deg, ${accent}, ${accent2})` }}>
              <span>{p.rank === 1 ? "👑" : p.rank}</span>
            </div>
            <strong>{p.name}</strong>
            <small>{p.score}</small>
          </div>
        ))}
      </div>
      <div className="pv__quiz-prize" style={{ color: accent2, borderColor: accent + "44" }}>📱 1st Place Wins iPhone</div>
    </div>
  );

  return null;
}

/* ── Modal hero mockups (larger) ── */
export function ModalVisual({ id, accent, accent2, accent3 }) {
  if (id === 1) return (
    <div className="pmv pmv--vpn">
      <div className="pmv__vpn-grid" />
      <div className="pmv__vpn-stars" />
      <div className="pmv__vpn-wrap">
        <div className="pmv__vpn-phone">
          <div className="pmv__vpn-notch" />
          <div className="pmv__vpn-screen">
            <div className="pmv__vpn-appbar">
              <span className="pmv__vpn-logo" style={{ background: `linear-gradient(135deg, ${accent}, ${accent3})` }}>⚡</span>
              suitx  VPN
            </div>
            <div className="pmv__vpn-pill">● NOT PROTECTED</div>
            <div className="pmv__vpn-connect">
              <div className="pmv__vpn-ring pmv__vpn-ring--1" style={{ borderColor: accent + "66" }} />
              <div className="pmv__vpn-ring pmv__vpn-ring--2" style={{ borderColor: accent3 + "44" }} />
              <div className="pmv__vpn-btn" style={{ background: `linear-gradient(135deg, ${accent}, ${accent3})` }}>⚡</div>
              <small>Tap to Connect</small>
            </div>
            <div className="pmv__vpn-ip">
              <span>YOUR IP ADDRESS</span>
              <strong>103.21.58.142</strong>
              <em>📍 India • Exposed</em>
            </div>
          </div>
        </div>
        <div className="pmv__vpn-chips">
          {["AES-256", "WireGuard", "Kill Switch", "Zero Logs"].map((c, i) => (
            <span key={i} style={{ borderColor: accent + "44", color: accent2 }}>{c}</span>
          ))}
        </div>
      </div>
      <div className="pmv__vpn-badge" style={{ borderColor: accent + "55", color: accent2 }}>
        ● 8 SERVERS • 4 CONTINENTS • WINDOWS & ANDROID
      </div>
    </div>
  );

  if (id === 2) return (
    <div className="pmv pmv--av">
      <div className="pmv__av-grid" />
      <div className="pmv__av-center">
        <div className="pmv__av-ring" style={{ borderColor: accent + "44" }} />
        <div className="pmv__av-shield" style={{ background: `linear-gradient(135deg, ${accent}, ${accent3})` }}>🛡️</div>
        <div className="pmv__av-pulse" style={{ borderColor: accent + "55" }} />
      </div>
      <div className="pmv__av-nodes">
        {["🦠 Malware Blocked", "🔍 Deep Scan", "🚫 Threats: 0", "✅ System Clean"].map((l, i) => (
          <div key={i} className="pmv__av-node" style={{ borderColor: accent + "55", color: accent2 }}>{l}</div>
        ))}
      </div>
      <div className="pmv__av-badge pmv__av-badge--tl" style={{ borderColor: accent + "44", color: accent }}>🪟 Windows Only</div>
      <div className="pmv__av-badge pmv__av-badge--br" style={{ borderColor: accent + "44", color: accent }}>99.98% Detection</div>
    </div>
  );

  if (id === 3) return (
    <div className="pmv pmv--wifi">
      <div className="pmv__wifi-grid" />
      <div className="pmv__wifi-dashboard">
        <div className="pmv__wifi-header">
          <span style={{ color: accent }}>📶 WiFi</span>
          <span className="pmv__wifi-live" style={{ background: accent + "18", color: accent }}>LIVE</span>
        </div>
        <div className="pmv__wifi-body">
          <div className="pmv__wifi-hub" style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})`, boxShadow: `0 0 40px ${accent}55` }}>📶</div>
          {["💻", "📱", "📺", "🖥️"].map((ic, i) => (
            <div key={i} className={`pmv__wifi-node pmv__wifi-node--${i + 1}`} style={{ borderColor: accent + "44" }}>{ic}</div>
          ))}
          <svg className="pmv__wifi-lines" viewBox="0 0 400 200" preserveAspectRatio="none">
            <path d="M200 100 L80 50 M200 100 L320 50 M200 100 L80 150 M200 100 L320 150" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.45" strokeDasharray="4 4" />
          </svg>
        </div>
        <div className="pmv__wifi-speeds">
          <div><span>Download</span><div className="pmv__wifi-bar"><div style={{ width: "85%", background: accent }} /></div><strong>312 Mbps</strong></div>
          <div><span>Upload</span><div className="pmv__wifi-bar"><div style={{ width: "62%", background: accent2 }} /></div><strong>148 Mbps</strong></div>
        </div>
        <div className="pmv__wifi-badge" style={{ color: accent, borderColor: accent + "33", background: accent + "10" }}>
          💻 Windows • 📱 Android • One Plan
        </div>
      </div>
    </div>
  );

  if (id === 4) return (
    <div className="pmv pmv--ott">
      <div className="pmv__ott-glow" style={{ background: `radial-gradient(ellipse at 30% 50%, rgba(168,85,247,0.3), rgba(59,130,246,0.12) 55%, transparent 70%)` }} />
      <div className="pmv__ott-layout">
        <div className="pmv__ott-featured" style={{ background: `linear-gradient(135deg, rgba(239,68,68,0.55) 0%, rgba(245,158,11,0.45) 25%, rgba(34,197,94,0.4) 50%, rgba(59,130,246,0.45) 75%, rgba(168,85,247,0.5) 100%)` }}>
          <span className="pmv__ott-now" style={{ background: OTT_RAINBOW }}>DRAMA</span>
          <h4>Hearts & Shadows</h4>
          <p>Drama • Romance • Emotional Story</p>
          <div className="pmv__ott-progress"><div style={{ width: "38%", background: OTT_RAINBOW }} /></div>
        </div>
        <div className="pmv__ott-strip">
          {[
            { name: "Romance", emoji: "💔", color: "#ec4899" },
            { name: "Family", emoji: "👨‍👩‍👧", color: "#f59e0b" },
            { name: "Thriller", emoji: "🌙", color: "#6366f1" },
            { name: "Classic", emoji: "🎭", color: "#a855f7" },
          ].map((n, i) => (
            <div key={i} className="pmv__ott-tile" style={{ borderColor: n.color + "55" }}>
              <div className="pmv__ott-tile-bg" style={{ background: `linear-gradient(135deg, ${n.color}88, ${n.color}22)` }} />
              <span>{n.emoji}</span>
              <small>{n.name}</small>
              <div className="pmv__ott-tile-play" style={{ background: OTT_RAINBOW }}>▶</div>
            </div>
          ))}
        </div>
      </div>
      <div className="pmv__ott-badge" style={{ color: accent2, borderColor: accent + "55" }}>Drama Series • HD Streaming • Binge Watch</div>
    </div>
  );

  if (id === 5) return (
    <div className="pmv pmv--quiz">
      <div className="pmv__quiz-glow" style={{ background: `radial-gradient(circle, ${accent}22, transparent 70%)` }} />
      <div className="pmv__quiz-board">
        <div className="pmv__quiz-q" style={{ borderColor: accent + "44" }}>
          <span style={{ color: accent }}>QUESTION 7</span>
          <p>Which planet is known as the Red Planet?</p>
          <div className="pmv__quiz-options">
            {["Venus", "Mars ✓", "Jupiter", "Saturn"].map((o, i) => (
              <div key={i} className={i === 1 ? "pmv__quiz-opt pmv__quiz-opt--correct" : "pmv__quiz-opt"} style={i === 1 ? { borderColor: accent, background: accent + "18" } : {}}>{o}</div>
            ))}
          </div>
        </div>
        <div className="pmv__quiz-rank" style={{ borderColor: accent3 + "44" }}>
          <h5 style={{ color: accent2 }}>🏆 Live Leaderboard</h5>
          {[["🥇", "You", "9,150"], ["🥈", "Alex", "8,420"], ["🥉", "Sam", "7,890"]].map(([medal, name, score], i) => (
            <div key={i} className="pmv__quiz-row"><span>{medal}</span><span>{name}</span><strong style={{ color: accent }}>{score}</strong></div>
          ))}
        </div>
      </div>
      <div className="pmv__quiz-badge" style={{ color: accent2, borderColor: accent + "44" }}>📱 1st Place Wins iPhone • 300+ Questions</div>
    </div>
  );

  return null;
}
