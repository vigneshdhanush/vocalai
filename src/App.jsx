import { useState, useEffect, useRef } from "react";

const VOICES = [
  {
    id: 0,
    name: "Nova",
    lang: "English",
    style: "Narrator",
    flag: "🇺🇸",
    accent: "#00E5FF",
  },
  {
    id: 1,
    name: "Kai",
    lang: "English",
    style: "Deep",
    flag: "🇬🇧",
    accent: "#7C4DFF",
  },
  {
    id: 2,
    name: "Sakura",
    lang: "Japanese",
    style: "Anime",
    flag: "🇯🇵",
    accent: "#FF4D8B",
  },
  {
    id: 3,
    name: "Atlas",
    lang: "Spanish",
    style: "Dramatic",
    flag: "🇪🇸",
    accent: "#FF9500",
  },
  {
    id: 4,
    name: "Luna",
    lang: "French",
    style: "Calm",
    flag: "🇫🇷",
    accent: "#00E5FF",
  },
  {
    id: 5,
    name: "Deva",
    lang: "Hindi",
    style: "Emotional",
    flag: "🇮🇳",
    accent: "#7C4DFF",
  },
  {
    id: 6,
    name: "Chen",
    lang: "Chinese",
    style: "Documentary",
    flag: "🇨🇳",
    accent: "#00D68F",
  },
  {
    id: 7,
    name: "Raven",
    lang: "German",
    style: "Villain",
    flag: "🇩🇪",
    accent: "#FF4D8B",
  },
  {
    id: 8,
    name: "Arjun",
    lang: "Tamil",
    style: "Narrator",
    flag: "🇮🇳",
    accent: "#FF9500",
  },
];

const FEATURES = [
  {
    icon: "🎙",
    title: "AI Voice Cloning",
    desc: "Upload 30 seconds of audio. Clone any voice with near-perfect accuracy.",
  },
  {
    icon: "🎭",
    title: "Emotion Engine",
    desc: "Inject happiness, fear, anger, and motivation into every sentence.",
  },
  {
    icon: "🌍",
    title: "30+ Languages",
    desc: "Native-quality voices in English, Japanese, Hindi, Tamil, Korean, and more.",
  },
  {
    icon: "🎛",
    title: "Studio Controls",
    desc: "Pitch, speed, breathing, reverb — full professional post-processing.",
  },
  {
    icon: "⚡",
    title: "Instant Generation",
    desc: "No queue. Generate studio-quality audio in under 5 seconds.",
  },
  {
    icon: "🔌",
    title: "REST API",
    desc: "Seamless developer integration. SDKs for Python, Node.js, and Swift.",
  },
];

const PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "/forever",
    features: [
      "10,000 chars/month",
      "3 voices",
      "MP3 download",
      "Standard quality",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "₹1,999",
    period: "/month",
    features: [
      "500,000 chars/month",
      "120+ voices",
      "Voice cloning (3 voices)",
      "HD quality audio",
      "API access",
      "Priority generation",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "₹8,999",
    period: "/month",
    features: [
      "Unlimited characters",
      "Unlimited voices",
      "Unlimited cloning",
      "Custom voice training",
      "24/7 SLA support",
      "White-label API",
    ],
    cta: "Contact Sales",
  },
];

const RECENT = [
  {
    id: 1,
    title: "Product Launch Script",
    voice: "Nova",
    lang: "English",
    duration: "2:34",
    chars: "3.8K",
    date: "2h ago",
  },
  {
    id: 2,
    title: "Podcast Intro Segment",
    voice: "Kai",
    lang: "English",
    duration: "0:47",
    chars: "890",
    date: "5h ago",
  },
  {
    id: 3,
    title: "YouTube Narration — Ep.12",
    voice: "Atlas",
    lang: "Spanish",
    duration: "8:12",
    chars: "12.4K",
    date: "1d ago",
  },
  {
    id: 4,
    title: "Audiobook: Chapter 3",
    voice: "Luna",
    lang: "French",
    duration: "24:07",
    chars: "38.2K",
    date: "2d ago",
  },
  {
    id: 5,
    title: "App Push Notification",
    voice: "Sakura",
    lang: "Japanese",
    duration: "0:08",
    chars: "120",
    date: "3d ago",
  },
];

function WaveformBars({ active, count = 40 }) {
  const heights = useRef(
    Array.from({ length: count }, () => Math.floor(15 + Math.random() * 75)),
  );
  const delays = useRef(
    Array.from({ length: count }, () => (Math.random() * 0.8).toFixed(2)),
  );
  const speeds = useRef(
    Array.from({ length: count }, () => (0.4 + Math.random() * 0.6).toFixed(2)),
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "2px",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {heights.current.map((h, i) => (
        <div
          key={i}
          style={{
            width: "3px",
            flexShrink: 0,
            height: active ? `${h}%` : "15%",
            background: "linear-gradient(to top, rgba(0,229,255,0.5), #00E5FF)",
            borderRadius: "2px",
            animation: active
              ? `waveBar ${speeds.current[i]}s ease-in-out ${delays.current[i]}s infinite`
              : "none",
            transition: "height 0.4s ease",
          }}
        />
      ))}
    </div>
  );
}

function Slider({ label, value, onChange, accent }) {
  return (
    <div style={{ marginBottom: "14px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "7px",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            color: "#6B7A99",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
        <span style={{ fontSize: "11px", color: accent, fontWeight: 600 }}>
          {value}%
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        step="1"
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--thumb-color": accent, width: "100%" }}
      />
    </div>
  );
}

function Navbar({ page, setPage }) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(6,8,14,0.85)",
        backdropFilter: "blur(20px) saturate(1.5)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        height: "58px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: "pointer",
        }}
        onClick={() => setPage("landing")}
      >
        <div
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "9px",
            background: "linear-gradient(135deg, #00E5FF 0%, #7C4DFF 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "15px",
          }}
        >
          🎙
        </div>
        <span
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "19px",
            letterSpacing: "-0.03em",
            color: "#E2E8F8",
          }}
        >
          VOCA<span style={{ color: "#00E5FF" }}>AI</span>
        </span>
      </div>
      <div
        style={{
          display: "flex",
          gap: "2px",
          background: "rgba(255,255,255,0.04)",
          borderRadius: "10px",
          padding: "3px",
        }}
      >
        {[
          ["landing", "Home"],
          ["studio", "Studio"],
          ["dashboard", "Dashboard"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setPage(key)}
            style={{
              padding: "6px 18px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 500,
              background: page === key ? "rgba(0,229,255,0.12)" : "transparent",
              color: page === key ? "#00E5FF" : "#8892A4",
              transition: "all 0.2s",
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => setPage("dashboard")}
          style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#C0CAE0",
            padding: "7px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: 400,
          }}
        >
          Sign In
        </button>
        <button
          onClick={() => setPage("studio")}
          style={{
            background: "linear-gradient(135deg, #00E5FF, #7C4DFF)",
            border: "none",
            color: "#06080E",
            padding: "8px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "0.02em",
          }}
        >
          Get Started
        </button>
      </div>
    </nav>
  );
}

function LandingPage({ setPage }) {
  const [demoPlaying, setDemoPlaying] = useState(false);

  return (
    <div style={{ paddingTop: "58px" }}>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
          padding: "72px 40px 60px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "-8%",
            width: "560px",
            height: "560px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,229,255,0.07) 0%, transparent 68%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-15%",
            right: "-8%",
            width: "480px",
            height: "480px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(124,77,255,0.09) 0%, transparent 68%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "45%",
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,77,139,0.05) 0%, transparent 68%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: "1180px",
            margin: "0 auto",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "72px",
            alignItems: "center",
          }}
        >
          <div style={{ animation: "fadeSlide 0.7s ease forwards" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(0,229,255,0.07)",
                border: "1px solid rgba(0,229,255,0.18)",
                borderRadius: "100px",
                padding: "5px 14px",
                marginBottom: "30px",
              }}
            >
              <div
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#00E5FF",
                  animation: "pulseGlow 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontSize: "11px",
                  color: "#00E5FF",
                  letterSpacing: "0.1em",
                  fontWeight: 600,
                }}
              >
                POWERED BY NEURAL AI · v3.0
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(38px, 4.5vw, 62px)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
                color: "#E8EEFF",
                marginBottom: "22px",
              }}
            >
              Transform Text Into
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #00E5FF 0%, #7C4DFF 45%, #FF4D8B 100%)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "gradientShift 5s linear infinite",
                }}
              >
                Living Voice
              </span>
            </h1>

            <p
              style={{
                fontSize: "17px",
                color: "#7A8BA8",
                lineHeight: 1.75,
                marginBottom: "38px",
                maxWidth: "460px",
              }}
            >
              Studio-quality AI voices in 30+ languages. Clone any voice,
              control every emotion, generate audio indistinguishable from human
              speech.
            </p>

            <div
              style={{
                display: "flex",
                gap: "14px",
                marginBottom: "40px",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={() => setPage("studio")}
                style={{
                  background: "linear-gradient(135deg, #00E5FF, #7C4DFF)",
                  border: "none",
                  color: "#06080E",
                  padding: "14px 28px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Start Creating Free <span style={{ fontSize: "18px" }}>→</span>
              </button>
              <button
                onClick={() => setDemoPlaying(!demoPlaying)}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#C8D4E8",
                  padding: "14px 24px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontSize: "15px",
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  fontWeight: 400,
                }}
              >
                <span style={{ fontSize: "16px" }}>
                  {demoPlaying ? "⏸" : "▶"}
                </span>{" "}
                {demoPlaying ? "Pause Demo" : "Hear Demo"}
              </button>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                maxWidth: "420px",
              }}
            >
              <button
                onClick={() => setDemoPlaying(!demoPlaying)}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: demoPlaying ? "rgba(0,229,255,0.12)" : "#00E5FF",
                  border: `1px solid ${demoPlaying ? "rgba(0,229,255,0.4)" : "#00E5FF"}`,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                  flexShrink: 0,
                  color: demoPlaying ? "#00E5FF" : "#06080E",
                  fontWeight: 700,
                }}
              >
                {demoPlaying ? "⏸" : "▶"}
              </button>
              <div style={{ flex: 1, height: "40px" }}>
                <WaveformBars active={demoPlaying} count={55} />
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontSize: "11px", color: "#6B7A99" }}>
                  Nova · English
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#E2E8F8",
                    fontWeight: 500,
                    marginTop: "2px",
                  }}
                >
                  0:42
                </div>
              </div>
            </div>
          </div>

          {/* Voice Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "11px",
            }}
          >
            {VOICES.slice(0, 6).map((v, i) => (
              <div
                key={v.id}
                onClick={() => setPage("studio")}
                style={{
                  background: "rgba(255,255,255,0.028)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "14px",
                  padding: "16px",
                  cursor: "pointer",
                  animation: `fadeSlide ${0.3 + i * 0.08}s ease forwards`,
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${v.accent}50`;
                  e.currentTarget.style.background = `${v.accent}09`;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.028)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "10px",
                  }}
                >
                  <div
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "50%",
                      background: `${v.accent}18`,
                      border: `1px solid ${v.accent}35`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                    }}
                  >
                    {v.flag}
                  </div>
                  <span
                    style={{
                      fontSize: "10px",
                      background: `${v.accent}14`,
                      color: v.accent,
                      padding: "3px 9px",
                      borderRadius: "100px",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {v.style}
                  </span>
                </div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: "15px",
                    color: "#E2E8F8",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {v.name}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#6B7A99",
                    marginTop: "3px",
                  }}
                >
                  {v.lang}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(255,255,255,0.018)",
          padding: "22px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1180px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {[
            ["50K+", "Active Users"],
            ["2M+", "Audio Generated"],
            ["120+", "AI Voices"],
            ["30+", "Languages"],
            ["99.9%", "Uptime SLA"],
          ].map(([val, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "28px",
                  fontWeight: 800,
                  color: "#00E5FF",
                  letterSpacing: "-0.025em",
                }}
              >
                {val}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#6B7A99",
                  marginTop: "5px",
                  letterSpacing: "0.02em",
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <section style={{ padding: "88px 40px" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(32px, 3.5vw, 46px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#E8EEFF",
                marginBottom: "14px",
              }}
            >
              Every feature you need.
              <br />
              <span style={{ color: "#00E5FF" }}>Nothing you don't.</span>
            </h2>
            <p style={{ color: "#7A8BA8", fontSize: "17px" }}>
              Built for creators, developers, and enterprises who demand the
              best.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "18px",
            }}
          >
            {FEATURES.map((f, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.028)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "16px",
                  padding: "28px 26px",
                  transition: "all 0.25s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(0,229,255,0.22)";
                  e.currentTarget.style.background = "rgba(0,229,255,0.04)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.028)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: "34px", marginBottom: "16px" }}>
                  {f.icon}
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#E2E8F8",
                    marginBottom: "9px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {f.title}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    color: "#7A8BA8",
                    lineHeight: 1.65,
                  }}
                >
                  {f.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        style={{ padding: "80px 40px", background: "rgba(255,255,255,0.012)" }}
      >
        <div style={{ maxWidth: "920px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(30px, 3.5vw, 44px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#E8EEFF",
              }}
            >
              Simple, transparent pricing
            </h2>
            <p
              style={{ color: "#7A8BA8", marginTop: "12px", fontSize: "16px" }}
            >
              Cancel anytime. No hidden fees.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "18px",
            }}
          >
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                style={{
                  background: plan.popular
                    ? "rgba(0,229,255,0.045)"
                    : "rgba(255,255,255,0.028)",
                  border: `1px solid ${plan.popular ? "rgba(0,229,255,0.3)" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: "20px",
                  padding: "30px 26px",
                  position: "relative",
                  boxShadow: plan.popular
                    ? "0 0 40px rgba(0,229,255,0.06)"
                    : "none",
                }}
              >
                {plan.popular && (
                  <div
                    style={{
                      position: "absolute",
                      top: "-13px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "linear-gradient(135deg, #00E5FF, #7C4DFF)",
                      color: "#06080E",
                      fontSize: "10px",
                      fontWeight: 700,
                      padding: "4px 14px",
                      borderRadius: "100px",
                      whiteSpace: "nowrap",
                      letterSpacing: "0.06em",
                    }}
                  >
                    MOST POPULAR
                  </div>
                )}
                <div
                  style={{
                    fontSize: "13px",
                    color: "#7A8BA8",
                    marginBottom: "8px",
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  {plan.name}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "5px",
                    marginBottom: "6px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "38px",
                      fontWeight: 800,
                      color: plan.popular ? "#00E5FF" : "#E2E8F8",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {plan.price}
                  </span>
                  <span style={{ color: "#6B7A99", fontSize: "13px" }}>
                    {plan.period}
                  </span>
                </div>
                <div
                  style={{
                    margin: "22px 0",
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    marginBottom: "26px",
                  }}
                >
                  {plan.features.map((f) => (
                    <div
                      key={f}
                      style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start",
                      }}
                    >
                      <span
                        style={{
                          color: plan.popular ? "#00E5FF" : "#3A4A60",
                          fontSize: "14px",
                          flexShrink: 0,
                          marginTop: "1px",
                        }}
                      >
                        ✓
                      </span>
                      <span
                        style={{
                          fontSize: "13px",
                          color: "#9AAABF",
                          lineHeight: 1.4,
                        }}
                      >
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  style={{
                    width: "100%",
                    background: plan.popular
                      ? "linear-gradient(135deg, #00E5FF, #7C4DFF)"
                      : "rgba(255,255,255,0.06)",
                    border: plan.popular
                      ? "none"
                      : "1px solid rgba(255,255,255,0.1)",
                    color: plan.popular ? "#06080E" : "#C0CAE0",
                    padding: "13px",
                    borderRadius: "10px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 700,
                    letterSpacing: "0.02em",
                  }}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "88px 40px", textAlign: "center" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(32px, 4vw, 50px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#E8EEFF",
              marginBottom: "18px",
              lineHeight: 1.1,
            }}
          >
            Ready to give your words a voice?
          </h2>
          <p
            style={{ color: "#7A8BA8", fontSize: "17px", marginBottom: "32px" }}
          >
            Join 50,000+ creators generating studio-quality audio in seconds.
          </p>
          <button
            onClick={() => setPage("studio")}
            style={{
              background: "linear-gradient(135deg, #00E5FF, #7C4DFF)",
              border: "none",
              color: "#06080E",
              padding: "16px 36px",
              borderRadius: "14px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.02em",
            }}
          >
            Start for Free — No Credit Card
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "28px 40px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <span
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "17px",
            color: "#E2E8F8",
          }}
        >
          VOCA<span style={{ color: "#00E5FF" }}>AI</span>
        </span>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          {["Privacy", "Terms", "API Docs", "Blog", "Contact"].map((l) => (
            <span
              key={l}
              style={{
                fontSize: "13px",
                color: "#6B7A99",
                cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#00E5FF")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#6B7A99")}
            >
              {l}
            </span>
          ))}
        </div>
        <span style={{ fontSize: "12px", color: "#3A4A60" }}>
          © 2025 VocaAI. All rights reserved.
        </span>
      </footer>
    </div>
  );
}

function StudioPage({
  selectedVoice,
  setSelectedVoice,
  isPlaying,
  setIsPlaying,
  isGenerating,
  setIsGenerating,
  generated,
  setGenerated,
  script,
  setScript,
  sliders,
  setSliders,
}) {
  const [activeEmotion, setActiveEmotion] = useState("Neutral");
  const [leftTab, setLeftTab] = useState("voices");
  const EMOTIONS = [
    "Neutral",
    "Happy",
    "Sad",
    "Angry",
    "Fear",
    "Dramatic",
    "Motivational",
  ];
  const v = VOICES[selectedVoice];

  const handleGenerate = () => {
    if (!script.trim()) return;
    setIsGenerating(true);
    setGenerated(false);
    setIsPlaying(false);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
    }, 2800);
  };

  const estSecs = Math.max(1, Math.ceil(script.length / 14));
  const estTime =
    estSecs >= 60
      ? `${Math.floor(estSecs / 60)}:${String(estSecs % 60).padStart(2, "0")}`
      : `0:${String(estSecs).padStart(2, "0")}`;

  return (
    <div
      style={{
        paddingTop: "58px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Left Panel */}
        <div
          style={{
            width: "255px",
            borderRight: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            flexDirection: "column",
            flexShrink: 0,
            overflowY: "auto",
          }}
        >
          <div
            style={{
              padding: "14px",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                background: "rgba(255,255,255,0.05)",
                borderRadius: "9px",
                padding: "3px",
                gap: "2px",
              }}
            >
              {["voices", "settings"].map((t) => (
                <button
                  key={t}
                  onClick={() => setLeftTab(t)}
                  style={{
                    flex: 1,
                    padding: "6px 0",
                    borderRadius: "7px",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: 500,
                    textTransform: "capitalize",
                    background:
                      leftTab === t ? "rgba(0,229,255,0.15)" : "transparent",
                    color: leftTab === t ? "#00E5FF" : "#6B7A99",
                    transition: "all 0.2s",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {leftTab === "voices" ? (
            <div
              style={{
                padding: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              {VOICES.map((voice) => (
                <div
                  key={voice.id}
                  onClick={() => setSelectedVoice(voice.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "9px 11px",
                    borderRadius: "10px",
                    cursor: "pointer",
                    background:
                      selectedVoice === voice.id
                        ? `${voice.accent}10`
                        : "transparent",
                    border: `1px solid ${selectedVoice === voice.id ? `${voice.accent}35` : "transparent"}`,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (selectedVoice !== voice.id)
                      e.currentTarget.style.background =
                        "rgba(255,255,255,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    if (selectedVoice !== voice.id)
                      e.currentTarget.style.background = "transparent";
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: `${voice.accent}18`,
                      border: `1px solid ${voice.accent}35`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      flexShrink: 0,
                    }}
                  >
                    {voice.flag}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#E2E8F8",
                      }}
                    >
                      {voice.name}
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#6B7A99",
                        marginTop: "1px",
                      }}
                    >
                      {voice.lang} · {voice.style}
                    </div>
                  </div>
                  {selectedVoice === voice.id && (
                    <div
                      style={{
                        width: "7px",
                        height: "7px",
                        borderRadius: "50%",
                        background: voice.accent,
                        flexShrink: 0,
                        boxShadow: `0 0 6px ${voice.accent}`,
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div style={{ padding: "16px 14px" }}>
              <div
                style={{
                  fontSize: "10px",
                  color: "#6B7A99",
                  marginBottom: "14px",
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                }}
              >
                Voice Controls
              </div>
              {Object.entries(sliders).map(([key, val]) => (
                <Slider
                  key={key}
                  label={key.charAt(0).toUpperCase() + key.slice(1)}
                  value={val}
                  onChange={(nv) => setSliders((s) => ({ ...s, [key]: nv }))}
                  accent={v.accent}
                />
              ))}
            </div>
          )}
        </div>

        {/* Center: Script Editor */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            minWidth: 0,
          }}
        >
          <div
            style={{
              padding: "14px 22px",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#E2E8F8",
                  letterSpacing: "-0.01em",
                }}
              >
                Voice Studio
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#6B7A99",
                  marginTop: "2px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span>{v.flag}</span> {v.name} · {v.lang} · {v.style}
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#7A8BA8",
                  padding: "7px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: 400,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                📄 Upload
              </button>
              <button
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#7A8BA8",
                  padding: "7px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: 400,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                ✨ AI Enhance
              </button>
            </div>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
              display: "flex",
              gap: "6px",
              alignItems: "center",
              flexWrap: "wrap",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: "10px",
                color: "#6B7A99",
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                marginRight: "4px",
              }}
            >
              Emotion:
            </span>
            {EMOTIONS.map((em) => (
              <button
                key={em}
                onClick={() => setActiveEmotion(em)}
                style={{
                  padding: "4px 12px",
                  borderRadius: "100px",
                  border: `1px solid ${activeEmotion === em ? `${v.accent}55` : "rgba(255,255,255,0.08)"}`,
                  background:
                    activeEmotion === em ? `${v.accent}14` : "transparent",
                  color: activeEmotion === em ? v.accent : "#6B7A99",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: activeEmotion === em ? 600 : 400,
                  transition: "all 0.15s",
                }}
              >
                {em}
              </button>
            ))}
          </div>

          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            <textarea
              value={script}
              onChange={(e) => {
                setScript(e.target.value);
                setGenerated(false);
              }}
              placeholder="Type or paste your script here. Supports plain text, markdown, and SSML tags..."
              style={{
                width: "100%",
                height: "100%",
                background: "transparent",
                border: "none",
                color: "#E2E8F8",
                fontSize: "16px",
                lineHeight: 1.82,
                fontFamily: "'DM Sans', -apple-system, sans-serif",
                outline: "none",
                resize: "none",
                padding: "24px 22px",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "12px",
                right: "16px",
                fontSize: "11px",
                color: "#3A4A60",
                display: "flex",
                gap: "12px",
              }}
            >
              <span>{script.length.toLocaleString()} chars</span>
              <span>~{estTime} audio</span>
            </div>
          </div>

          <div
            style={{
              padding: "14px 22px",
              borderTop: "1px solid rgba(255,255,255,0.07)",
              flexShrink: 0,
            }}
          >
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !script.trim()}
              style={{
                width: "100%",
                padding: "13px",
                borderRadius: "12px",
                border: "none",
                background: isGenerating
                  ? "rgba(255,255,255,0.04)"
                  : `linear-gradient(135deg, ${v.accent}, #7C4DFF)`,
                color: isGenerating ? "#6B7A99" : "#06080E",
                fontSize: "14px",
                fontWeight: 700,
                cursor: isGenerating ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                letterSpacing: "0.02em",
                transition: "all 0.3s",
              }}
            >
              {isGenerating ? (
                <>
                  <div
                    style={{
                      width: "15px",
                      height: "15px",
                      border: "2px solid rgba(255,255,255,0.15)",
                      borderTopColor: "#00E5FF",
                      borderRadius: "50%",
                      animation: "spinAnim 0.7s linear infinite",
                    }}
                  />
                  Generating neural audio…
                </>
              ) : (
                <>🎙 Generate Voice</>
              )}
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div
          style={{
            width: "272px",
            borderLeft: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            flexDirection: "column",
            flexShrink: 0,
            overflowY: "auto",
          }}
        >
          <div
            style={{
              padding: "18px 18px 14px",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontSize: "10px",
                color: "#6B7A99",
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              Output
            </div>
            {generated ? (
              <div>
                <div
                  style={{
                    height: "60px",
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: "12px",
                    padding: "8px 12px",
                    marginBottom: "10px",
                  }}
                >
                  <WaveformBars active={isPlaying} count={48} />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "11px",
                    color: "#6B7A99",
                    marginBottom: "10px",
                  }}
                >
                  <span>{isPlaying ? "0:06" : "0:00"}</span>
                  <span>{estTime}</span>
                </div>
                <div
                  style={{ display: "flex", gap: "6px", marginBottom: "8px" }}
                >
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    style={{
                      flex: 1,
                      background: `${v.accent}18`,
                      border: `1px solid ${v.accent}40`,
                      color: v.accent,
                      padding: "10px",
                      borderRadius: "9px",
                      cursor: "pointer",
                      fontSize: "16px",
                    }}
                  >
                    {isPlaying ? "⏸" : "▶"}
                  </button>
                  <button
                    style={{
                      padding: "10px 13px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#6B7A99",
                      borderRadius: "9px",
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    ⏮
                  </button>
                  <button
                    style={{
                      padding: "10px 13px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#6B7A99",
                      borderRadius: "9px",
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    ⏭
                  </button>
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    style={{
                      flex: 1,
                      background: `linear-gradient(135deg, ${v.accent}, #7C4DFF)`,
                      border: "none",
                      color: "#06080E",
                      padding: "9px",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontSize: "12px",
                      fontWeight: 700,
                    }}
                  >
                    ↓ MP3
                  </button>
                  <button
                    style={{
                      flex: 1,
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#7A8BA8",
                      padding: "9px",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    ↓ WAV
                  </button>
                </div>
              </div>
            ) : (
              <div
                style={{
                  textAlign: "center",
                  padding: "28px 0",
                  color: "#3A4A60",
                }}
              >
                <div style={{ fontSize: "30px", marginBottom: "8px" }}>🎵</div>
                <div style={{ fontSize: "12px", lineHeight: 1.5 }}>
                  {isGenerating
                    ? "Generating your audio…"
                    : "Generate a script to hear output"}
                </div>
              </div>
            )}
          </div>

          <div style={{ padding: "16px 18px", flex: 1 }}>
            <div
              style={{
                fontSize: "10px",
                color: "#6B7A99",
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              Voice Controls
            </div>
            {Object.entries(sliders).map(([key, val]) => (
              <Slider
                key={key}
                label={key.charAt(0).toUpperCase() + key.slice(1)}
                value={val}
                onChange={(nv) => setSliders((s) => ({ ...s, [key]: nv }))}
                accent={v.accent}
              />
            ))}
          </div>

          <div
            style={{
              padding: "14px 18px",
              borderTop: "1px solid rgba(255,255,255,0.07)",
              background: "rgba(255,255,255,0.018)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "12px",
                marginBottom: "6px",
              }}
            >
              <span style={{ color: "#6B7A99" }}>Credits</span>
              <span style={{ color: "#00E5FF", fontWeight: 600 }}>
                48,230 left
              </span>
            </div>
            <div
              style={{
                height: "3px",
                background: "rgba(255,255,255,0.06)",
                borderRadius: "2px",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: "48%",
                  background: `linear-gradient(90deg, ${v.accent}, #7C4DFF)`,
                  borderRadius: "2px",
                }}
              />
            </div>
            <div
              style={{ fontSize: "10px", color: "#3A4A60", marginTop: "5px" }}
            >
              48,230 / 100,000 used this month
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardPage() {
  const STATS = [
    {
      label: "Total Generations",
      value: "1,247",
      sub: "+23 today",
      color: "#00E5FF",
    },
    {
      label: "Characters Used",
      value: "248K",
      sub: "of 500K plan limit",
      color: "#7C4DFF",
    },
    {
      label: "Audio Generated",
      value: "38.4h",
      sub: "cumulative duration",
      color: "#FF4D8B",
    },
    {
      label: "Credits Left",
      value: "251K",
      sub: "Resets in 18 days",
      color: "#FF9500",
    },
  ];
  const VOICE_USAGE = [
    { name: "Nova", count: 423, pct: 82, color: "#00E5FF" },
    { name: "Kai", count: 198, pct: 38, color: "#7C4DFF" },
    { name: "Sakura", count: 145, pct: 28, color: "#FF4D8B" },
    { name: "Atlas", count: 89, pct: 17, color: "#FF9500" },
    { name: "Others", count: 392, pct: 76, color: "#3A4A60" },
  ];

  return (
    <div
      style={{
        paddingTop: "58px",
        minHeight: "100vh",
        padding: "76px 36px 40px",
      }}
    >
      <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
        <div
          style={{
            marginBottom: "30px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "13px",
                color: "#6B7A99",
                marginBottom: "5px",
              }}
            >
              Good morning 👋
            </div>
            <h1
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "28px",
                fontWeight: 800,
                color: "#E2E8F8",
                letterSpacing: "-0.025em",
              }}
            >
              Your Dashboard
            </h1>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <div
              style={{
                background: "rgba(0,229,255,0.08)",
                border: "1px solid rgba(0,229,255,0.2)",
                borderRadius: "8px",
                padding: "6px 14px",
                fontSize: "13px",
                color: "#00E5FF",
                fontWeight: 500,
              }}
            >
              Pro Plan
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px",
                padding: "6px 14px",
                fontSize: "13px",
                color: "#6B7A99",
              }}
            >
              May 2025
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "14px",
            marginBottom: "24px",
          }}
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              style={{
                background: "rgba(255,255,255,0.028)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                padding: "18px 20px",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  color: "#6B7A99",
                  marginBottom: "8px",
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "28px",
                  fontWeight: 800,
                  color: s.color,
                  letterSpacing: "-0.025em",
                }}
              >
                {s.value}
              </div>
              <div
                style={{ fontSize: "11px", color: "#3A4A60", marginTop: "5px" }}
              >
                {s.sub}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: "18px",
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.028)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "16px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "18px 22px",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{ fontWeight: 600, color: "#E2E8F8", fontSize: "15px" }}
              >
                Recent Generations
              </div>
              <button
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#00E5FF",
                  fontSize: "12px",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                View all →
              </button>
            </div>
            {RECENT.map((item, i) => (
              <div
                key={item.id}
                style={{
                  padding: "13px 22px",
                  borderBottom:
                    i < RECENT.length - 1
                      ? "1px solid rgba(255,255,255,0.05)"
                      : "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  transition: "background 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.02)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: "rgba(0,229,255,0.07)",
                    border: "1px solid rgba(0,229,255,0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "17px",
                    flexShrink: 0,
                  }}
                >
                  🎙
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "#E2E8F8",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#6B7A99",
                      marginTop: "2px",
                    }}
                  >
                    {item.voice} · {item.lang} · {item.chars} chars
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#E2E8F8",
                      fontWeight: 500,
                    }}
                  >
                    {item.duration}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#3A4A60",
                      marginTop: "2px",
                    }}
                  >
                    {item.date}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "5px", flexShrink: 0 }}>
                  <button
                    style={{
                      padding: "5px 10px",
                      background: "transparent",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#6B7A99",
                      borderRadius: "7px",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    ▶
                  </button>
                  <button
                    style={{
                      padding: "5px 10px",
                      background: "transparent",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#6B7A99",
                      borderRadius: "7px",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    ↓
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.028)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "16px",
              padding: "18px 20px",
            }}
          >
            <div
              style={{
                fontWeight: 600,
                color: "#E2E8F8",
                fontSize: "15px",
                marginBottom: "20px",
              }}
            >
              Voice Usage
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "13px" }}
            >
              {VOICE_USAGE.map((vu) => (
                <div key={vu.name}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "6px",
                    }}
                  >
                    <span style={{ fontSize: "13px", color: "#B0C0D8" }}>
                      {vu.name}
                    </span>
                    <span style={{ fontSize: "12px", color: "#6B7A99" }}>
                      {vu.count}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "4px",
                      background: "rgba(255,255,255,0.06)",
                      borderRadius: "2px",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${vu.pct}%`,
                        background: vu.color,
                        borderRadius: "2px",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: "26px",
                padding: "14px",
                background: "rgba(0,229,255,0.05)",
                border: "1px solid rgba(0,229,255,0.15)",
                borderRadius: "12px",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  color: "#00E5FF",
                  fontWeight: 600,
                  marginBottom: "5px",
                }}
              >
                🔥 Pro tip
              </div>
              <div
                style={{ fontSize: "12px", color: "#7A8BA8", lineHeight: 1.55 }}
              >
                Try voice cloning to create a custom voice that sounds exactly
                like you.
              </div>
              <button
                style={{
                  marginTop: "10px",
                  background: "rgba(0,229,255,0.14)",
                  border: "1px solid rgba(0,229,255,0.28)",
                  color: "#00E5FF",
                  padding: "6px 12px",
                  borderRadius: "7px",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: 500,
                }}
              >
                Clone Your Voice →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VocaApp() {
  const [page, setPage] = useState("landing");
  const [selectedVoice, setSelectedVoice] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [script, setScript] = useState(
    "Welcome to the future of voice synthesis. With VocaAI, your words come alive with emotion, clarity, and depth that feels indistinguishably human — at scale.",
  );
  const [sliders, setSliders] = useState({
    Pitch: 50,
    Speed: 52,
    Emotion: 62,
    Clarity: 78,
    Volume: 80,
    Breathing: 32,
  });

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; background: #06080E; color: #E2E8F8; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; overflow-x: hidden; }
      ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.09); border-radius: 2px; }
      textarea { resize: none; outline: none; background: transparent; color: #E2E8F8; font-family: 'DM Sans', sans-serif; }
      input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.09); outline: none; cursor: pointer; }
      input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 14px; height: 14px; border-radius: 50%; background: var(--thumb-color, #00E5FF); cursor: pointer; box-shadow: 0 0 0 3px rgba(0,229,255,0.15); }
      input[type=range]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: var(--thumb-color, #00E5FF); cursor: pointer; border: none; }
      @keyframes fadeSlide { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes pulseGlow { 0%,100% { transform: scale(1); opacity: 0.6; } 50% { transform: scale(1.4); opacity: 1; } }
      @keyframes waveBar { 0%,100% { transform: scaleY(0.25); } 50% { transform: scaleY(1); } }
      @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
      @keyframes spinAnim { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(style);
    };
  }, []);

  const studioProps = {
    selectedVoice,
    setSelectedVoice,
    isPlaying,
    setIsPlaying,
    isGenerating,
    setIsGenerating,
    generated,
    setGenerated,
    script,
    setScript,
    sliders,
    setSliders,
  };

  return (
    <div style={{ minHeight: "100vh", background: "#06080E" }}>
      <Navbar page={page} setPage={setPage} />
      {page === "landing" && <LandingPage setPage={setPage} />}
      {page === "studio" && <StudioPage {...studioProps} />}
      {page === "dashboard" && <DashboardPage />}
    </div>
  );
}
