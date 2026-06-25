"use client";

import { useState, useRef, useEffect } from "react";

// ── PHOTO PLACEHOLDERS ──────────────────────────────────────────────
// Replace these src values with real image paths in /public/photos/
const photos = [
  {
    src: "/photos/1.jpg",
    caption: "Kagalang-galang na ngiti 🌸",
    label: "Photo 1",
    position: "center center"
  },
  {
    src: "/photos/2.jpg",
    caption: "Cutie",
    label: "Photo 2",
    position: "center 30%"
  },
  {
    src: "/photos/3.jpg",
    caption: "Your eyes in this one 💫",
    label: "Photo 3",
    position: "center center"
  },
  {
    src: "/photos/4.jpg",
    caption: "Oh pak, sino ka diyan? 😹",
    label: "Photo 4",
    position: "center center"
  },
  {
    src: "/photos/5.jpg",
    caption: "Just the two of us 🌹",
    label: "Photo 5",
    position: "center 35%"
  },
  {
    src: "/photos/6.jpg",
    caption: "A touch of sun",
    label: "Photo 6",
    position: "center center"
  }
];

// ── MUSIC PLAYLIST ───────────────────────────────────────────────────
// Replace src with real audio file paths in /public/music/
const playlist = [
  {
    title: "Soft Spot",
    artist: "Keshi",
    src: "/music/softspot.mp3"
  },
  {
    title: "I Like Me Better",
    artist: "Lauv",
    src: "/music/ilikemebetter.mp3"
  }
];

// ── LETTER ──────────────────────────────────────────────────────────
const letterContent = `Hi Babi,

Hi hi babi, you know, I'm not really good at expressing my feelings in words, but I want to try my best to put into words how much you mean to me.

Happy Birthday! 21 ka na! I hope this day is filled with love, laughter, and all the things that make you happiest. Thank you for being a good person to me (kahit na masungit ka minsan, kekeke) and for liking me for who I am. Today is all about you, so I hope you feel special and loved because you truly are.

It's your first birthday with me, and I want to make it memorable for you even though we're apart. I hope this little surprise brings a smile to your face and reminds you of how much you mean to me.

I hope that you fullfill all your dreams and aspirations, and that this year brings you closer to achieving them. I want to be there for you every step of the way, supporting you and cheering you on.

Your beauty, goofiness and little jokes are just some of the things that make you so special to me. I love you for who you are and I hope that you love yourself as much as I love you. You deserve all the happiness in the world, and I hope this birthday is just the beginning of a wonderful year ahead.

Thank you again babi for being you and for letting me be a part of your life. I feel so lucky to have you in my life, and I can't wait to celebrate many more birthdays with you in the future.

Happy Birthday again Babi, I love you <3.

- Kent 🌹`;

export default function BirthdayPage() {
  const [activeSection, setActiveSection] = useState<
    "photos" | "music" | "letter"
  >("photos");
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current || !playlist[currentTrack].src) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg, #1a0308 0%, #3D0810 40%, #4A0A12 70%, #2a0508 100%)",
        color: "#F2E8C9",
        fontFamily: "'Lora', serif"
      }}
    >
      {/* Hidden audio element */}
      {playlist[currentTrack].src && (
        <audio
          ref={audioRef}
          src={playlist[currentTrack].src}
          onTimeUpdate={() => {
            if (audioRef.current) setProgress(audioRef.current.currentTime);
          }}
          onLoadedMetadata={() => {
            if (audioRef.current) setDuration(audioRef.current.duration);
          }}
          onEnded={() => {
            setCurrentTrack((prev) => (prev + 1) % playlist.length);
            setIsPlaying(false);
          }}
        />
      )}

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          padding: "3rem 1rem 1.5rem",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
          position: "relative"
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 20,
            fontSize: "1.5rem",
            opacity: 0.5
          }}
        >
          🐾
        </div>
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 20,
            fontSize: "1.5rem",
            opacity: 0.5
          }}
        >
          🐾
        </div>

        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            color: "#C9A84C",
            fontSize: "1.1rem",
            letterSpacing: "0.2em",
            marginBottom: "0.5rem"
          }}
        >
          Little surprise for my babi 🌹
        </p>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 6vw, 4rem)",
            fontWeight: 700,
            color: "#F2E8C9",
            textShadow: "0 0 30px rgba(201,168,76,0.3)"
          }}
        >
          Happy Birthday, Babi 🎂
        </h1>
        {/* <p
          style={{
            color: "rgba(201,168,76,0.6)",
            fontSize: "0.9rem",
            marginTop: "0.5rem",
            letterSpacing: "0.1em"
          }}
        >
          June 26, 2005 · turning special today
        </p> */}
      </div>

      {/* Tab navigation */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "0.5rem",
          padding: "1.5rem 1rem",
          flexWrap: "wrap"
        }}
      >
        {[
          { key: "photos", label: "📸 Photos" },
          { key: "music", label: "🎵 Our Music" },
          { key: "letter", label: "💌 My Letter" }
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() =>
              setActiveSection(key as "photos" | "music" | "letter")
            }
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1rem",
              padding: "0.75rem 2rem",
              borderRadius: "50px",
              border:
                activeSection === key
                  ? "none"
                  : "1px solid rgba(201,168,76,0.4)",
              background:
                activeSection === key
                  ? "linear-gradient(135deg, #C9A84C, #E8C96A)"
                  : "rgba(255,255,255,0.04)",
              color: activeSection === key ? "#1a0308" : "#C9A84C",
              cursor: "pointer",
              fontWeight: activeSection === key ? 700 : 400,
              transition: "all 0.3s ease",
              letterSpacing: "0.05em"
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Content area */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "1rem 1.5rem 4rem"
        }}
      >
        {/* ── PHOTOS ── */}
        {activeSection === "photos" && (
          <div>
            {/* <p
              style={{
                textAlign: "center",
                color: "rgba(201,168,76,0.6)",
                fontStyle: "italic",
                marginBottom: "2rem",
                fontSize: "0.9rem"
              }}
            >
              🐱 Replace these with her real photos in /public/photos/ 🐱
            </p> */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "1.5rem"
              }}
            >
              {photos.map((photo, i) => (
                <div
                  key={i}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    animationName: mounted ? "fadeInUp" : "none",
                    animationDuration: "0.6s",
                    animationTimingFunction: "ease",
                    animationFillMode: "both",
                    animationDelay: `${i * 0.1}s`
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform =
                      "translateY(-6px) rotate(0.5deg)";
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 12px 40px rgba(0,0,0,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform =
                      "translateY(0) rotate(0)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  {/* Photo slot */}
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "3/4",
                      minHeight: "400px",
                      background: "rgba(201,168,76,0.05)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      borderBottom: "1px solid rgba(201,168,76,0.1)",
                      overflow: "hidden"
                    }}
                  >
                    {photo.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: photo.position ?? "center center"
                        }}
                      />
                    ) : (
                      <>
                        <span style={{ fontSize: "3rem" }}>🐱</span>
                        <span
                          style={{
                            fontSize: "0.8rem",
                            color: "rgba(201,168,76,0.4)",
                            fontStyle: "italic"
                          }}
                        >
                          {photo.label}
                        </span>
                      </>
                    )}
                  </div>
                  {/* Caption */}
                  <div style={{ padding: "1rem 1.25rem" }}>
                    <p
                      style={{
                        fontFamily: "'Dancing Script', cursive",
                        fontSize: "1.1rem",
                        color: "#C9A84C",
                        textAlign: "center"
                      }}
                    >
                      {photo.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── MUSIC ── */}
        {activeSection === "music" && (
          <div style={{ maxWidth: "560px", margin: "0 auto" }}>
            <p
              style={{
                textAlign: "center",
                color: "rgba(201,168,76,0.6)",
                fontStyle: "italic",
                marginBottom: "2rem",
                fontSize: "0.9rem"
              }}
            >
              🎵 Songs that play in my head when I think about you. 🎵
            </p>

            {/* Now playing card */}
            <div
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,168,76,0.25)",
                borderRadius: "20px",
                padding: "2.5rem",
                textAlign: "center",
                marginBottom: "1.5rem"
              }}
            >
              {/* Album art placeholder */}
              <div
                style={{
                  width: "160px",
                  height: "160px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #4A0A12, #8B1A2A)",
                  border: "3px solid rgba(201,168,76,0.4)",
                  margin: "0 auto 1.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "4rem",
                  animation: isPlaying ? "spin 8s linear infinite" : "none"
                }}
              >
                🌹
              </div>

              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.4rem",
                  color: "#F2E8C9",
                  marginBottom: "0.3rem"
                }}
              >
                {playlist[currentTrack].title}
              </h3>
              <p
                style={{
                  color: "rgba(201,168,76,0.7)",
                  fontSize: "0.95rem",
                  marginBottom: "1.5rem"
                }}
              >
                {playlist[currentTrack].artist}
              </p>

              {/* Progress bar */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div
                  style={{
                    height: "4px",
                    background: "rgba(201,168,76,0.2)",
                    borderRadius: "2px",
                    cursor: "pointer",
                    marginBottom: "0.5rem"
                  }}
                  onClick={(e) => {
                    if (!audioRef.current || !duration) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = (e.clientX - rect.left) / rect.width;
                    audioRef.current.currentTime = ratio * duration;
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${duration ? (progress / duration) * 100 : 0}%`,
                      background: "linear-gradient(to right, #C9A84C, #E8C96A)",
                      borderRadius: "2px",
                      transition: "width 0.3s linear"
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.75rem",
                    color: "rgba(201,168,76,0.5)"
                  }}
                >
                  <span>{formatTime(progress)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1.5rem"
                }}
              >
                <button
                  onClick={() =>
                    setCurrentTrack(
                      (prev) => (prev - 1 + playlist.length) % playlist.length
                    )
                  }
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1.5rem",
                    color: "#C9A84C"
                  }}
                >
                  ⏮
                </button>
                <button
                  onClick={togglePlay}
                  style={{
                    background: playlist[currentTrack].src
                      ? "linear-gradient(135deg, #C9A84C, #E8C96A)"
                      : "rgba(201,168,76,0.2)",
                    border: "none",
                    borderRadius: "50%",
                    width: "60px",
                    height: "60px",
                    fontSize: "1.5rem",
                    cursor: playlist[currentTrack].src
                      ? "pointer"
                      : "not-allowed",
                    color: playlist[currentTrack].src ? "#1a0308" : "#C9A84C",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "transform 0.2s ease"
                  }}
                  title={
                    playlist[currentTrack].src
                      ? undefined
                      : "Add audio file to /public/music/"
                  }
                >
                  {isPlaying ? "⏸" : "▶"}
                </button>
                <button
                  onClick={() =>
                    setCurrentTrack((prev) => (prev + 1) % playlist.length)
                  }
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1.5rem",
                    color: "#C9A84C"
                  }}
                >
                  ⏭
                </button>
              </div>

              {!playlist[currentTrack].src && (
                <p
                  style={{
                    marginTop: "1rem",
                    fontSize: "0.8rem",
                    color: "rgba(201,168,76,0.4)",
                    fontStyle: "italic"
                  }}
                >
                  Add an mp3 to /public/music/ and update the playlist at the
                  top of birthday/page.tsx
                </p>
              )}
            </div>

            {/* Playlist */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem"
              }}
            >
              {playlist.map((track, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setCurrentTrack(i);
                    setIsPlaying(false);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    padding: "0.85rem 1.25rem",
                    background:
                      currentTrack === i
                        ? "rgba(201,168,76,0.1)"
                        : "rgba(255,255,255,0.02)",
                    border:
                      currentTrack === i
                        ? "1px solid rgba(201,168,76,0.4)"
                        : "1px solid rgba(201,168,76,0.1)",
                    borderRadius: "10px",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                >
                  <span
                    style={{
                      color: "#C9A84C",
                      fontSize: "0.9rem",
                      minWidth: "20px"
                    }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p style={{ fontSize: "0.95rem", color: "#F2E8C9" }}>
                      {track.title}
                    </p>
                    <p
                      style={{
                        fontSize: "0.8rem",
                        color: "rgba(201,168,76,0.6)"
                      }}
                    >
                      {track.artist}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── LETTER ── */}
        {activeSection === "letter" && (
          <div style={{ maxWidth: "680px", margin: "0 auto" }}>
            {/* Parchment letter */}
            <div
              style={{
                position: "relative",
                background:
                  "linear-gradient(160deg, #C8A96B 0%, #D4B87A 20%, #C2A05E 50%, #BF9B55 70%, #C8A96B 100%)",
                borderRadius: "4px",
                padding: "3rem 3.5rem",
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.2)",
                border: "1px solid rgba(139,87,20,0.4)",
                color: "#2C1A0E",
                fontFamily: "'Lora', serif",
                animation: mounted ? "fadeInUp 0.8s ease both" : "none"
              }}
            >
              {/* Parchment texture overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(139,87,20,0.06) 28px, rgba(139,87,20,0.06) 29px)",
                  borderRadius: "4px",
                  pointerEvents: "none"
                }}
              />

              {/* Aged edges */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(ellipse at top left, rgba(139,87,20,0.3) 0%, transparent 40%), radial-gradient(ellipse at bottom right, rgba(139,87,20,0.25) 0%, transparent 40%), radial-gradient(ellipse at top right, rgba(200,169,107,0.1) 0%, transparent 30%)",
                  borderRadius: "4px",
                  pointerEvents: "none"
                }}
              />

              {/* Cat doodle top right */}
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "20px",
                  fontSize: "2rem",
                  opacity: 0.4,
                  transform: "rotate(10deg)"
                }}
              >
                🐱
              </div>

              {/* Cat paw prints scattered */}
              <div
                style={{
                  position: "absolute",
                  bottom: "60px",
                  right: "24px",
                  fontSize: "1.1rem",
                  opacity: 0.25,
                  transform: "rotate(-15deg)"
                }}
              >
                🐾
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "40px",
                  right: "44px",
                  fontSize: "0.8rem",
                  opacity: 0.2,
                  transform: "rotate(5deg)"
                }}
              >
                🐾
              </div>
              <div
                style={{
                  position: "absolute",
                  top: "80px",
                  left: "20px",
                  fontSize: "0.9rem",
                  opacity: 0.2,
                  transform: "rotate(-10deg)"
                }}
              >
                🐾
              </div>

              {/* Small flower doodles */}
              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  left: "20px",
                  fontSize: "1rem",
                  opacity: 0.3
                }}
              >
                🌸
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "20px",
                  fontSize: "0.9rem",
                  opacity: 0.25
                }}
              >
                🌸
              </div>

              {/* Letter header */}
              <div
                style={{
                  textAlign: "center",
                  marginBottom: "2rem",
                  position: "relative",
                  zIndex: 1
                }}
              >
                <p
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: "1.1rem",
                    color: "rgba(44,26,14,0.6)",
                    letterSpacing: "0.2em"
                  }}
                >
                  — Para sa aking babi —
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    margin: "0.5rem 0"
                  }}
                >
                  <div
                    style={{
                      height: "1px",
                      flex: 1,
                      background: "rgba(44,26,14,0.25)"
                    }}
                  />
                  <span style={{ fontSize: "1.2rem", opacity: 0.5 }}>🌹</span>
                  <div
                    style={{
                      height: "1px",
                      flex: 1,
                      background: "rgba(44,26,14,0.25)"
                    }}
                  />
                </div>
              </div>

              {/* Letter body */}
              <div style={{ position: "relative", zIndex: 1 }}>
                {letterContent.split("\n\n").map((paragraph, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily:
                        i === 0 ||
                        i === letterContent.split("\n\n").length - 1 ||
                        i === letterContent.split("\n\n").length - 2
                          ? "'Dancing Script', cursive"
                          : "'Lora', serif",
                      fontSize:
                        i === 0 ||
                        i === letterContent.split("\n\n").length - 1 ||
                        i === letterContent.split("\n\n").length - 2
                          ? "1.35rem"
                          : "1.05rem",
                      fontStyle:
                        i > 0 && i < letterContent.split("\n\n").length - 2
                          ? "italic"
                          : "normal",
                      lineHeight: 1.8,
                      marginBottom: "1.2rem",
                      color: "#2C1A0E",
                      textIndent:
                        i > 0 && i < letterContent.split("\n\n").length - 2
                          ? "1.5rem"
                          : "0"
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Wax seal decoration */}
              <div
                style={{
                  textAlign: "right",
                  marginTop: "1rem",
                  position: "relative",
                  zIndex: 1
                }}
              >
                <span style={{ fontSize: "2.5rem" }}>💌</span>
              </div>
            </div>

            {/* Note below */}
            <p
              style={{
                textAlign: "center",
                marginTop: "1.5rem",
                fontFamily: "'Dancing Script', cursive",
                color: "rgba(201,168,76,0.5)",
                fontSize: "1rem",
                fontStyle: "italic"
              }}
            >
              A simple letter from me to you ❤.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          padding: "2rem",
          borderTop: "1px solid rgba(201,168,76,0.1)",
          color: "rgba(201,168,76,0.4)",
          fontSize: "0.85rem"
        }}
      >
        <p>June 26, 2005</p>
        <p
          style={{
            marginTop: "0.3rem",
            fontFamily: "'Dancing Script', cursive",
            fontSize: "1.1rem",
            color: "rgba(201,168,76,0.6)"
          }}
        >
          Happy Birthday, Babi 🎂🌹
        </p>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
