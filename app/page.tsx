"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const floatingElements = [
  { emoji: "🌹", x: 8, y: 12, size: 2.2, delay: 0 },
  { emoji: "🐱", x: 88, y: 8, size: 1.8, delay: 0.5 },
  { emoji: "✨", x: 15, y: 75, size: 1.4, delay: 1.0 },
  { emoji: "🌸", x: 82, y: 70, size: 1.9, delay: 0.3 },
  { emoji: "🐾", x: 50, y: 6, size: 1.5, delay: 0.8 },
  { emoji: "💌", x: 5, y: 45, size: 1.6, delay: 1.2 },
  { emoji: "🐱", x: 92, y: 40, size: 2.0, delay: 0.2 },
  { emoji: "🌹", x: 70, y: 88, size: 1.7, delay: 0.9 },
  { emoji: "✨", x: 30, y: 90, size: 1.3, delay: 0.6 },
  { emoji: "🎀", x: 60, y: 15, size: 1.6, delay: 1.4 },
  { emoji: "🌙", x: 20, y: 30, size: 1.4, delay: 0.7 },
  { emoji: "💫", x: 78, y: 55, size: 1.5, delay: 1.1 }
];

export default function LandingPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<
    { id: number; x: number; y: number; size: number; delay: number }[]
  >([]);

  useEffect(() => {
    setMounted(true);
    const p = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 4
    }));
    setParticles(p);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1a0308 0%, #4A0A12 30%, #6B0F1A 60%, #3D0810 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {mounted &&
        particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: "50%",
              background: "rgba(201, 168, 76, 0.4)",
              animation: `twinkle ${2 + p.delay}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}

      {floatingElements.map((el, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${el.x}%`,
            top: `${el.y}%`,
            fontSize: `${el.size}rem`,
            animation: `floatBob ${3 + el.delay}s ease-in-out infinite`,
            animationDelay: `${el.delay}s`,
            opacity: 0.7,
            userSelect: "none"
          }}
        >
          {el.emoji}
        </div>
      ))}

      <div
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          fontSize: "2rem",
          opacity: 0.5
        }}
      >
        🌹
      </div>
      <div
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          fontSize: "2rem",
          opacity: 0.5
        }}
      >
        🌹
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 16,
          left: 16,
          fontSize: "2rem",
          opacity: 0.5
        }}
      >
        🌹
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 16,
          right: 16,
          fontSize: "2rem",
          opacity: 0.5
        }}
      >
        🌹
      </div>

      <div
        style={{
          position: "absolute",
          inset: "12px",
          border: "1px solid rgba(201, 168, 76, 0.2)",
          borderRadius: "8px",
          pointerEvents: "none"
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: "20px",
          border: "1px solid rgba(201, 168, 76, 0.1)",
          borderRadius: "4px",
          pointerEvents: "none"
        }}
      />

      <div
        style={{
          textAlign: "center",
          zIndex: 10,
          padding: "2rem",
          animation: mounted ? "fadeInUp 1.2s ease both" : "none"
        }}
      >
        <div
          style={{
            fontSize: "3rem",
            marginBottom: "0.5rem",
            animation: "floatBob 3s ease-in-out infinite"
          }}
        >
          🐱
        </div>

        {/* <p style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(1rem, 3vw, 1.5rem)",
          color: "rgba(201, 168, 76, 0.8)",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          marginBottom: "0.75rem",
        }}>
          Para sa aking mahal
        </p> */}

        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.5rem, 8vw, 6rem)",
            fontWeight: 700,
            color: "#F2E8C9",
            lineHeight: 1.1,
            textShadow:
              "0 0 40px rgba(201, 168, 76, 0.3), 0 2px 20px rgba(0,0,0,0.5)",
            marginBottom: "0.5rem"
          }}
        >
          Happy Birthday
        </h1>

        <h2
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(3rem, 10vw, 7rem)",
            fontWeight: 700,
            color: "#C9A84C",
            lineHeight: 1,
            textShadow: "0 0 30px rgba(201, 168, 76, 0.4)",
            marginBottom: "1.5rem"
          }}
        >
          Babi ✨
        </h2>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            marginBottom: "1.5rem"
          }}
        >
          <div
            style={{
              height: "1px",
              width: "80px",
              background:
                "linear-gradient(to right, transparent, rgba(201,168,76,0.6))"
            }}
          />
          <span style={{ color: "#C9A84C", fontSize: "1.2rem" }}>🌹</span>
          <div
            style={{
              height: "1px",
              width: "80px",
              background:
                "linear-gradient(to left, transparent, rgba(201,168,76,0.6))"
            }}
          />
        </div>

        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
            color: "rgba(242, 232, 201, 0.8)",
            letterSpacing: "0.1em",
            marginBottom: "0.5rem"
          }}
        >
          June 26, 2005
        </p>

        <p
          style={{
            fontFamily: "'Lora', serif",
            fontSize: "clamp(0.85rem, 2vw, 1rem)",
            color: "rgba(201, 168, 76, 0.6)",
            marginBottom: "3rem",
            letterSpacing: "0.15em"
          }}
        >
          A day the world got a little brighter
        </p>

        <button
          onClick={() => router.push("/birthday")}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.1rem",
            letterSpacing: "0.2em",
            color: "#1a0308",
            background: "linear-gradient(135deg, #C9A84C, #E8C96A, #C9A84C)",
            border: "none",
            padding: "1rem 3rem",
            borderRadius: "50px",
            cursor: "pointer",
            textTransform: "uppercase",
            boxShadow: "0 4px 30px rgba(201, 168, 76, 0.4)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
            e.currentTarget.style.boxShadow =
              "0 8px 40px rgba(201, 168, 76, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow =
              "0 4px 30px rgba(201, 168, 76, 0.4)";
          }}
        >
          Open My Gift 🎁
        </button>

        <p
          style={{
            marginTop: "1.5rem",
            fontFamily: "'Dancing Script', cursive",
            fontSize: "1rem",
            color: "rgba(201, 168, 76, 0.5)",
            animation: "pulse 2s ease-in-out infinite"
          }}
        >
          A simple gift awaits
        </p>
      </div>

      <style>{`
        @keyframes floatBob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(3deg); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.5); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
