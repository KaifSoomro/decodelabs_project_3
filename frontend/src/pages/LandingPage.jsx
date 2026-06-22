import React, { useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Award,
  Zap,
  Shield,
  Sparkles,
} from "lucide-react";
import GlassCard from "../components/GlassCard";
import ThemeToggle from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";
import gsap from "gsap";

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const heroRef = useRef(null);
  const cardsRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      headerRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 },
    );

    tl.fromTo(
      heroRef.current.querySelectorAll(".animate-hero"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 },
      "-=0.6",
    );

    tl.fromTo(
      cardsRef.current.querySelectorAll(".pricing-card"),
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2 },
      "-=0.8",
    );

    gsap.to(".hero-preview-card", {
      y: 12,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        paddingBottom: "100px",
      }}
    >
      <div className="blob-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <header
        ref={headerRef}
        className="glass-panel"
        style={{
          margin: "20px auto",
          maxWidth: "1200px",
          width: "90%",
          padding: "14px 28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "var(--accent-gradient)",
              display: "flex",
              alignItems: "center",
              justify: "center",
            }}
          >
            <Sparkles size={16} color="#fff" style={{ margin: "auto" }} />
          </div>
          <span
            style={{
              fontSize: "1.25rem",
              fontWeight: 800,
              fontFamily: "var(--font-heading)",
            }}
            className="accent-text"
          >
            AURA
          </span>
        </div>

        <nav style={{ display: "flex", alignItems: "center", gap: "30px" }}>
          <a
            href="#features"
            style={{
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "var(--text-muted)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--text-main)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-muted)")
            }
          >
            Features
          </a>
          <a
            href="#pricing"
            style={{
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "var(--text-muted)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--text-main)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-muted)")
            }
          >
            Pricing
          </a>
          <ThemeToggle />
          <Link to="/login">
            <button
              className="outline-btn"
              style={{
                padding: "8px 16px",
                borderRadius: "10px",
                fontSize: "0.85rem",
              }}
            >
              Sign In
            </button>
          </Link>
          <Link to="/signup">
            <button
              className="glow-btn"
              style={{
                padding: "8px 16px",
                borderRadius: "10px",
                fontSize: "0.85rem",
              }}
            >
              Start Free <ArrowRight size={14} />
            </button>
          </Link>
        </nav>
      </header>

      <section
        ref={heroRef}
        style={{
          maxWidth: "1200px",
          margin: "80px auto 40px auto",
          width: "90%",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
        }}
      >
        <div
          className="animate-hero glass-panel"
          style={{
            padding: "6px 14px",
            fontSize: "0.8rem",
            fontWeight: 600,
            borderRadius: "99px",
            background: "var(--glass-bg)",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            color: "var(--accent)",
          }}
        >
          <Award size={14} /> Awwwards Site of the Month Design
        </div>

        <h1
          className="animate-hero"
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
            lineHeight: 1.1,
            maxWidth: "900px",
            fontWeight: 800,
            fontFamily: "var(--font-heading)",
          }}
        >
          Clarity in tasking.
          <br />
          <span className="accent-text">Liquid glass productivity.</span>
        </h1>

        <p
          className="animate-hero"
          style={{
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            color: "var(--text-muted)",
            maxWidth: "650px",
            lineHeight: 1.6,
          }}
        >
          Meet Aura—a next-generation SaaS todo planner. Immersive Apple-style
          glassmorphic design, seamless JWT authorization, and instant visual
          Recharts analytics.
        </p>

        <div
          className="animate-hero"
          style={{ display: "flex", gap: "16px", marginTop: "10px" }}
        >
          <Link to="/signup">
            <button className="glow-btn">
              Get Started Free <ArrowRight size={18} />
            </button>
          </Link>
          <a href="#features">
            <button className="outline-btn">Explore Features</button>
          </a>
        </div>

        <div
          className="animate-hero hero-preview-card"
          style={{
            width: "100%",
            maxWidth: "850px",
            marginTop: "60px",
            perspective: "1000px",
          }}
        >
          <GlassCard
            style={{
              padding: "16px",
              borderRadius: "24px",
              border: "1px solid var(--glass-border-hover)",
              boxShadow: "0 40px 100px -20px rgba(0,0,0,0.3)",
              background: "var(--glass-bg)",
              textAlign: "left",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                borderBottom: "1px solid var(--glass-border)",
                paddingBottom: "12px",
                marginBottom: "14px",
              }}
            >
              <span
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#ff5f56",
                }}
              ></span>
              <span
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#ffbd2e",
                }}
              ></span>
              <span
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#27c93f",
                }}
              ></span>
              <span
                style={{
                  fontSize: "0.8rem",
                  color: "var(--text-muted)",
                  marginLeft: "12px",
                  fontFamily: "var(--font-heading)",
                }}
              >
                Workspace Preview - aura.decodelabs.co
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div
                  className="glass-panel"
                  style={{
                    padding: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    borderLeft: "4px solid var(--priority-high)",
                  }}
                >
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      border: "2px solid var(--text-muted)",
                    }}
                  ></div>
                  <div>
                    <h5 style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                      Design system UI mockup
                    </h5>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      Add fluid hover animations and glass reflection overlays
                    </p>
                  </div>
                </div>

                <div
                  className="glass-panel"
                  style={{
                    padding: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    borderLeft: "4px solid var(--priority-medium)",
                  }}
                >
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      border: "2px solid var(--text-muted)",
                    }}
                  ></div>
                  <div>
                    <h5 style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                      Connect authentication API
                    </h5>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      Deploy database fallback routes
                    </p>
                  </div>
                </div>

                <div
                  className="glass-panel"
                  style={{
                    padding: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    background: "rgba(99, 102, 241, 0.05)",
                    borderLeft: "4px solid var(--text-muted)",
                  }}
                >
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      background: "var(--accent-gradient)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <CheckCircle2 size={10} color="#fff" />
                  </div>
                  <div>
                    <h5
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        textDecoration: "line-through",
                        color: "var(--text-muted)",
                      }}
                    >
                      Initialize Vite Scaffold
                    </h5>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                        textDecoration: "line-through",
                      }}
                    >
                      Successfully scaffolded react frontend client
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="glass-panel"
                style={{
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                    fontWeight: 600,
                  }}
                >
                  COMPLETION RATE
                </span>
                <div
                  style={{
                    width: "90px",
                    height: "90px",
                    borderRadius: "50%",
                    background:
                      "conic-gradient(var(--accent) 70%, rgba(255,255,255,0.05) 0)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "74px",
                      height: "74px",
                      borderRadius: "50%",
                      background: "var(--bg-app)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontSize: "1.2rem", fontWeight: 800 }}>
                      70%
                    </span>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "0.7rem",
                    color: "var(--priority-low)",
                    fontWeight: 600,
                  }}
                >
                  +12% Since yesterday
                </span>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      <section
        id="features"
        style={{
          maxWidth: "1200px",
          margin: "100px auto 40px auto",
          width: "90%",
          display: "flex",
          flexDirection: "column",
          gap: "50px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "14px" }}>
            Engineered for Visual Excellence
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              maxWidth: "500px",
              margin: "0 auto",
            }}
          >
            Aura couples modern aesthetic gradients with deep workflow tools.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px",
          }}
        >
          <GlassCard
            hoverEffect={true}
            style={{
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                background: "rgba(99, 102, 241, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--accent)",
              }}
            >
              <Zap size={22} />
            </div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700 }}>
              GSAP Micro-Interactions
            </h3>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.9rem",
                lineHeight: 1.6,
              }}
            >
              Fluid card hover movements, scale toggle checks, and entry curves
              that respond to every mouse stroke.
            </p>
          </GlassCard>

          <GlassCard
            hoverEffect={true}
            style={{
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                background: "rgba(16, 185, 129, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--priority-low)",
              }}
            >
              <Shield size={22} />
            </div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700 }}>
              JWT Secured Accounts
            </h3>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.9rem",
                lineHeight: 1.6,
              }}
            >
              Robust, stateful server authentication using password hashes and
              encrypted Web Tokens.
            </p>
          </GlassCard>

          <GlassCard
            hoverEffect={true}
            style={{
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                background: "rgba(245, 158, 11, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--priority-medium)",
              }}
            >
              <ArrowRight size={22} />
            </div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700 }}>
              Liquid Glass Toggle
            </h3>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.9rem",
                lineHeight: 1.6,
              }}
            >
              Beautiful light and dark themes using hardware-accelerated CSS
              variables and backdrop blurring filter shaders.
            </p>
          </GlassCard>
        </div>
      </section>

      <section
        id="pricing"
        style={{
          maxWidth: "1200px",
          margin: "100px auto 40px auto",
          width: "90%",
          display: "flex",
          flexDirection: "column",
          gap: "50px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "14px" }}>
            Simple, Translucent Pricing
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              maxWidth: "500px",
              margin: "0 auto",
            }}
          >
            Choose a tier. Upgrade whenever your tasks demand clarity.
          </p>
        </div>

        <div
          ref={cardsRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "30px",
            maxWidth: "900px",
            margin: "0 auto",
            width: "100%",
          }}
        >
          <GlassCard
            className="pricing-card"
            style={{
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div>
              <h4 style={{ fontSize: "1rem", color: "var(--text-muted)" }}>
                Free Core
              </h4>
              <p
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  margin: "10px 0 6px 0",
                  fontFamily: "var(--font-heading)",
                }}
              >
                $0
              </p>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                Forever free
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "0.85rem",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <CheckCircle2 size={16} color="var(--priority-low)" /> 50 Active
                Todos
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <CheckCircle2 size={16} color="var(--priority-low)" /> Standard
                Categories
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <CheckCircle2 size={16} color="var(--priority-low)" /> Local
                Storage Backup
              </div>
            </div>
            <Link to="/signup" style={{ marginTop: "auto" }}>
              <button
                className="outline-btn"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Get Started
              </button>
            </Link>
          </GlassCard>

          <GlassCard
            className="pricing-card"
            style={{
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              border: "2px solid var(--accent)",
              background: "rgba(99, 102, 241, 0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <h4
                  style={{
                    fontSize: "1rem",
                    color: "var(--accent)",
                    fontWeight: 700,
                  }}
                >
                  Pro Aura
                </h4>
                <p
                  style={{
                    fontSize: "2.2rem",
                    fontWeight: 800,
                    margin: "10px 0 6px 0",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  $9
                  <span style={{ fontSize: "1rem", fontWeight: 400 }}>/mo</span>
                </p>
                <span
                  style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}
                >
                  Billed monthly
                </span>
              </div>
              <span
                className="glass-panel"
                style={{
                  padding: "4px 10px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "var(--accent)",
                  background: "var(--glass-bg)",
                  borderColor: "var(--accent)",
                }}
              >
                POPULAR
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "0.85rem",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <CheckCircle2 size={16} color="var(--accent)" /> Unlimited Todos
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <CheckCircle2 size={16} color="var(--accent)" /> Advanced
                Recharts Analytics
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <CheckCircle2 size={16} color="var(--accent)" /> Custom
                Workspace Categories
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <CheckCircle2 size={16} color="var(--accent)" /> JWT Session
                Cloud Sync
              </div>
            </div>
            <Link to="/signup" style={{ marginTop: "auto" }}>
              <button
                className="glow-btn"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Upgrade Pro
              </button>
            </Link>
          </GlassCard>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
