// import VectorWordmark from "../component/vector-wordmark";

function About() {
  const skills = [
    "React.js",
    "JavaScript (ES6+)",
    "GSAP Animations",
    "Tailwind CSS",
    "HTML5 & CSS3",
    "Responsive UI",
    "Git & GitHub",
  ];

  const highlights = [
    {
    
      title: "Interactive Frontend",
      desc: "Building fast, clean, and modern web applications with React and Vite.",
    },
    {
      
      title: "Motion & 3D Web",
      desc: "Bringing static pages to life using GSAP timelines and interactive 3D visuals.",
    },
    {
      
      title: "Responsive Design",
      desc: "Crafting layouts that look sharp and smooth on every mobile, tablet, and desktop.",
    },
  ];

  return (
    <section
      id="About"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100dvh",
        boxSizing: "border-box",
        overflow: "hidden",
        backgroundColor: "#0d0d11",
        color: "#ffffff",
        display: "flex",
        alignItems: "center",
        fontFamily: "sans-serif",
        paddingTop:'40px'
      }}
    >
      {/* Background: VectorWordmark */}
      

      {/* Foreground Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(60px, 8vw, 100px) 6%",
          boxSizing: "border-box",
        }}
      >
        {/* Top Badge */}
        <span
          style={{
            display: "inline-block",
            padding: "6px 14px",
            borderRadius: "999px",
            fontSize: "0.8rem",
            fontWeight: "600",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            backgroundColor: "rgba(255, 0, 85, 0.16)",
            color: "#ff4d88",
            border: "1px solid rgba(255, 0, 85, 0.35)",
            marginBottom: "14px",
          }}
        >
          About Me
        </span>

        {/* Main Heading */}
        <h2
          style={{
            fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
            fontWeight: "800",
            lineHeight: 1.15,
            margin: "0 0 18px 0",
          }}
        >
          Turning Code into{" "}
          <span style={{ color: "#ff0055" }}>Interactive Art.</span>
        </h2>

        {/* Intro Paragraph */}
        <p
          style={{
            fontSize: "clamp(1rem, 1.5vw, 1.15rem)",
            color: "#cbd5e1",
            lineHeight: 1.7,
            maxWidth: "750px",
            margin: "0 0 36px 0",
          }}
        >
          Hi, I&apos;m <strong style={{ color: "#ffffff" }}>Anisha Khan</strong> — a
          Frontend &amp; Creative Developer who believes websites shouldn&apos;t just
          sit still; they should feel alive. I love blending clean React code with
          smooth GSAP animations and 3D web elements to build memorable digital
          experiences.
        </p>

        {/* 3 Responsive Highlight Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            marginBottom: "36px",
          }}
        >
          {highlights.map((item, index) => (
        <div
  key={index}
  style={{
    padding: "24px",
    borderRadius: "18px",
    backgroundColor: "rgba(255, 255, 255, 0.18)", // Zyada white frosted glass tint
    backdropFilter: "blur(16px)", // Zyada smooth frost blur
    WebkitBackdropFilter: "blur(16px)",
    border: "1px solid rgba(255, 255, 255, 0.28)", // Bright glass edge border
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
  }}
>


              <div style={{ fontSize: "1.6rem", marginBottom: "10px" }}>
                {item.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: "700",
                  margin: "0 0 8px 0",
                  color: "#ffffff",
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: "0.92rem",
                  color: "#94a3b8",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Stack Pills */}
        <div>
          <p
            style={{
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              color: "#94a3b8",
              margin: "0 0 12px 0",
              fontWeight: "600",
            }}
          >
            Tools &amp; Technologies I Work With
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {skills.map((skill, index) => (
              <span
                key={index}
                style={{
                  padding: "8px 16px",
                  borderRadius: "999px",
                  fontSize: "0.88rem",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  color: "#e2e8f0",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
