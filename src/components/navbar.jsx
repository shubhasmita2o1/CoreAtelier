import { useState, useEffect } from "react";

const NAV_LINKS = ["About", "Classes", "Book", "Shop", "Events", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      {/* ── DESKTOP NAV ── */}
      <nav
        className="nav-fadein fixed top-0 left-0 w-full z-50"
        style={{ height: "var(--nav-height)" }}
      >
        <div
          className="h-full flex items-center justify-between"
          style={{ padding: "0 clamp(20px, 5vw, 72px)" }}
        >

          {/* Logo — left */}
          <a
            href="/"
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "13px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#fff",
              textDecoration: "none",
              opacity: 0.95,
            }}
          >
            core atelier
          </a>

          {/* Nav links — center */}
          <ul
            className="hidden md:flex items-center"
            style={{ gap: "clamp(20px, 3vw, 44px)", listStyle: "none" }}
          >
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`/${link.toLowerCase()}`}
                  className="nav-link"
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: "12px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.82)",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={e => e.target.style.color = "#fff"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.82)"}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Sign in — right */}
          <div className="flex items-center gap-5">
            <a
              href="/sign-in"
              className="hidden md:block nav-link"
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "12px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.82)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.82)"}
            >
              Sign in
            </a>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col justify-center gap-[6px]"
              style={{ width: "28px", background: "none", border: "none", cursor: "pointer", padding: 0 }}
              aria-label="Toggle menu"
            >
              <span style={{
                display: "block", height: "1px", background: "#fff",
                transition: "transform 0.35s ease, opacity 0.35s ease",
                transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
              }} />
              <span style={{
                display: "block", height: "1px", background: "#fff",
                transition: "opacity 0.35s ease",
                opacity: menuOpen ? 0 : 1,
              }} />
              <span style={{
                display: "block", height: "1px", background: "#fff",
                transition: "transform 0.35s ease",
                transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
              }} />
            </button>
          </div>

        </div>
      </nav>

      {/* ── MOBILE MENU OVERLAY ── */}
      <div
        className="md:hidden fixed inset-0 z-40 flex flex-col"
        style={{
          background: "#f5f2ee",
          paddingTop: "var(--nav-height)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.45s ease",
        }}
      >
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            gap: "36px",
          }}
        >
          {NAV_LINKS.map((link, i) => (
            <li
              key={link}
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 0.4s ease ${0.05 * i + 0.15}s, transform 0.4s ease ${0.05 * i + 0.15}s`,
              }}
            >
              <a
                href={`/${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(28px, 6vw, 40px)",
                  fontWeight: 300,
                  letterSpacing: "0.04em",
                  color: "#1a1a1a",
                  textDecoration: "none",
                }}
              >
                {link}
              </a>
            </li>
          ))}
          <li
            style={{
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(16px)",
              transition: `opacity 0.4s ease 0.45s, transform 0.4s ease 0.45s`,
              marginTop: "12px",
            }}
          >
            <a
              href="/sign-in"
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#888",
                textDecoration: "none",
              }}
            >
              Sign in
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}