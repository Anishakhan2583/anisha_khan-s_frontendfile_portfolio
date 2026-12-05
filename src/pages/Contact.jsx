
import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import VectorWordmark from "../component/Vector-wordmark";
import TextRing from "../component/Text-ring";
function Contact() {
  const container = useRef();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Background elements aur card ke liye smooth GSAP animations
  useGSAP(() => {
    // TextRing ko continuously smoothly rotate karwana
    gsap.to(".spinning-ring", {
      rotation: 360,
      duration: 18,
      repeat: -1,
      ease: "none",
    });

    // Background VectorWordmark mein subtle breathing pulse effect
    gsap.to(".bg-wordmark", {
      opacity: 0.45,
      scale: 1.03,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, { scope: container });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("anishakhan@example.com"); // Apna asli email yahan likhein
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    border: "1px solid rgba(255, 255, 255, 0.25)",
    color: "#ffffff",
    fontSize: "0.95rem",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "sans-serif",
  };

  return (
    <section
      id="Contact"
      ref={container}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100dvh",
        backgroundColor: "#0b0b0f",
        color: "#ffffff",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        fontFamily: "sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* 1. Background Animated VectorWordmark ("ANISHA KHAN") */}
      <div
        className="bg-wordmark"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
          opacity: 0.25,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <VectorWordmark
          text="ANISHA KHAN"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* 2. Foreground Responsive Container */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(80px, 10vw, 110px) 6% 60px",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          gap: "clamp(32px, 5vw, 60px)",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Left Column: Heading, Spinning TextRing & Direct Info */}
        <div style={{ flex: "1 1 320px", position: "relative" }}>
          {/* Spinning ContactMe TextRing */}
         {/* Size chota karne ke liye width/height 95px aur scale(0.75) lagaya hai */}
{/* Spinning ContactMe TextRing - Choti screen par bhi andar rahega aur overlap nahi karega */}

{/* Spinning ContactMe TextRing (Built-in animation + chota responsive size) */}
<div
  style={{
    width: "140px",
    height: "140px",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  <TextRing
    words={["CONTACT", "ME"]}
    separator="✦"
    diameter={135}
    color="#ffffff"
    onHover="speed"
    hoverSpeed={3}
    font={{
      fontFamily: "sans-serif",
      fontWeight: 700,
      fontSize: "13px",
      letterSpacing: "0.08em",
    }}
  />
</div>


          <span
            style={{
              display: "inline-block",
              padding: "6px 14px",
              borderRadius: "999px",
              fontSize: "0.78rem",
              fontWeight: "600",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              backgroundColor: "rgba(255, 0, 85, 0.18)",
              color: "#ff4d88",
              border: "1px solid rgba(255, 0, 85, 0.4)",
              marginBottom: "14px",
            }}
          >
            Let&apos;s Collaborate
          </span>

          <h2
            style={{
              fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)",
              fontWeight: "800",
              lineHeight: 1.1,
              margin: "0 0 16px 0",
            }}
          >
            Have an idea? <br />
            Let&apos;s build it <span style={{ color: "#ff0055" }}>together.</span>
          </h2>

          <p
            style={{
              fontSize: "1rem",
              color: "#cbd5e1",
              lineHeight: 1.65,
              maxWidth: "440px",
              margin: "0 0 28px 0",
            }}
          >
            Whether you need a modern portfolio, an interactive web app, or creative frontend animations — drop a message and I&apos;ll get back to you soon.
          </p>

          {/* One-Click Copy Email Box */}
          <div
            onClick={handleCopyEmail}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 20px",
              borderRadius: "14px",
              backgroundColor: "rgba(255, 255, 255, 0.16)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              cursor: "pointer",
              marginBottom: "24px",
            }}
          >
            <span style={{ fontSize: "0.95rem", fontWeight: "600" }}>
              anishakhan@example.com
            </span>
            <span
              style={{
                fontSize: "0.78rem",
                padding: "4px 10px",
                borderRadius: "999px",
                backgroundColor: copied ? "#10b981" : "#ff0055",
                color: "#fff",
                fontWeight: "600",
              }}
            >
              {copied ? "Copied!" : "Copy"}
            </span>
          </div>

          {/* Social Links */}
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            {["LinkedIn", "GitHub", "Instagram"].map((platform) => (
              <a
                key={platform}
                href={`#${platform}`}
                style={{
                  padding: "8px 16px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.18)",
                  color: "#f1f5f9",
                  textDecoration: "none",
                  fontSize: "0.88rem",
                  fontWeight: "500",
                }}
              >
                {platform} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Milky Glassmorphism Contact Form */}
        <div
          style={{
            flex: "1 1 340px",
            maxWidth: "500px",
            padding: "clamp(24px, 4vw, 36px)",
            borderRadius: "24px",
            backgroundColor: "rgba(255, 255, 255, 0.18)", // Milky white glass
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
          }}
        >
          {submitted ? (
            <div style={{ textAlign: "center", padding: "40px 10px" }}>
              <div style={{ fontSize: "3rem", marginBottom: "12px" }}>✨</div>
              <h3 style={{ fontSize: "1.5rem", margin: "0 0 8px 0" }}>
                Message Sent!
              </h3>
              <p style={{ color: "#e2e8f0", margin: 0 }}>
                Thank you for reaching out, Anisha will reply to you shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.85rem",
                    marginBottom: "6px",
                    fontWeight: "600",
                    color: "#f1f5f9",
                  }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  style={inputStyle}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.85rem",
                    marginBottom: "6px",
                    fontWeight: "600",
                    color: "#f1f5f9",
                  }}
                >
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  style={inputStyle}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.85rem",
                    marginBottom: "6px",
                    fontWeight: "600",
                    color: "#f1f5f9",
                  }}
                >
                  Message
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder="Tell me about your project or say hello..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </div>

              <button
                type="submit"
                style={{
                  marginTop: "6px",
                  padding: "14px 24px",
                  borderRadius: "999px",
                  border: "none",
                  backgroundColor: "#ff0055",
                  color: "#ffffff",
                  fontWeight: "700",
                  fontSize: "1rem",
                  cursor: "pointer",
                  boxShadow: "0 8px 25px rgba(255, 0, 85, 0.4)",
                }}
              >
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;