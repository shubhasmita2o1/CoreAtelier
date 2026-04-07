import heroImage from "../assets/hero.png";

export default function Home() {
  return (
    <main>
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100svh",
          minHeight: "600px",
          overflow: "hidden",
        }}
      >
        {/* Full-bleed hero image */}
        <img
          src={heroImage}
          alt="Core Atelier"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />

        {/*
          Gradient: very subtle dark wash at the bottom-left
          where the text sits — rest stays clean and bright
        */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `
              linear-gradient(
                to top,
                rgba(0, 0, 0, 0.45) 0%,
                rgba(0, 0, 0, 0.18) 35%,
                rgba(0, 0, 0, 0.0) 65%
              )
            `,
          }}
        />

        {/*
          Text block — bottom-left, matching the real site's layout exactly.
          The real site places text near the bottom ~15% from the bottom edge.
        */}
        <div
          style={{
            position: "absolute",
            bottom: "clamp(48px, 8vh, 90px)",
            left: "clamp(20px, 5vw, 72px)",
            zIndex: 2,
          }}
        >
          <h1
            className="hero-text"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5.2vw, 66px)",
              fontWeight: 300,
              lineHeight: 1.15,
              letterSpacing: "0.01em",
              color: "#fff",
              marginBottom: "clamp(20px, 3vh, 32px)",
            }}
          >
            elevated pilates,
            <br />
            crafted{" "}
            <em style={{ fontStyle: "italic", fontWeight: 300 }}>for you.</em>
          </h1>

          <a href="/sign-up" className="btn-signup hero-btn">
            Sign Up Now
          </a>
        </div>

      </section>
    </main>
  );
}