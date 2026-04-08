"use client";
import { useState, useEffect, useRef, useCallback } from "react";

const PROJECTS = [
  { title: "Magiceden × Bobblehaus", tag: "Brand Film", desc: "Cinematic collaboration at the intersection of Web3 culture and streetwear.", img: "https://framerusercontent.com/images/nWOyYR7TKtdxQwoNXE3QKelIsc.png?width=1920&height=1080", link: "https://drive.google.com/file/d/1NXDirdL8qLscWClpXbjPpJf21GKOs_br/view?t=1", featured: true },
  { title: "NBC Fall Kickoff Party", tag: "Event Coverage", desc: "Full event coverage and content direction for NBC's seasonal launch.", img: "https://framerusercontent.com/images/4GvbwuAH2nFKMqvSjNVebNBWfk.png?width=1424&height=1080", link: "https://drive.google.com/file/d/1Jy9VsTZTr3WoX8p2EiVfZS7jzhq_rP2e/view" },
  { title: "Future of Humanity Summit", tag: "Summit · Greece 2023", desc: "Capturing the conversations shaping our collective future.", img: "https://framerusercontent.com/images/piHlyOxGFHZVoDI4JC9GHEfU3Y0.png?width=1920&height=1080", link: "https://drive.google.com/drive/folders/1NUnnul5aL7Rpjxlgfy9Iqnf--7g0SK0Q" },
  { title: "Accountable × Token2049", tag: "Highlight Reel", desc: "Event highlight film around Token2049 Singapore.", img: "https://framerusercontent.com/images/uoKBz9GT34H00vWUSGAzWtlqYjg.png?width=1309&height=896", link: "https://drive.google.com/file/d/1XDhNXkgrHfpB-V9yhTvuU6AyaqWo2_nz/view?t=42" },
  { title: "Galaxy × Token2049 Dubai", tag: "Event Film", desc: "Hosted at Bahri, Dubai — capturing Web3's biggest week.", img: "https://framerusercontent.com/images/sFpn6SiVvDZtnvlfE1qQUpROjCE.jpg?width=5472&height=3648", link: "https://drive.google.com/file/d/1oBw_In-zHWX_6u6DUM4f9BLb2xmEdAZF/view?t=5" },
  { title: "Michael Saylor Interview", tag: "Interview · Bitcoin Miami", desc: "An intimate conversation with one of crypto's most prominent voices.", img: "https://framerusercontent.com/images/a03TxL0trgVbNqlpmWUDLm6rJM.png?width=1920&height=1080", link: "https://drive.google.com/file/d/1NxItVAS500t-Be-w0oPT87m9_NStHqrD/view?t=4" },
  { title: "Investcon × StationX", tag: "Interview · Token2049 Dubai", desc: "Builder conversations that move the needle.", img: "https://framerusercontent.com/images/rfx6nKP6dTUK0QRt0aUYerWWjo.png?width=1920&height=1080", link: "https://drive.google.com/file/d/19TCG_AF8gEvURdaoWG5u-p5uLCWVW5MK/view" },
];

const SERVICES = [
  { name: "Videography", desc: "Cinematic brand films, highlight reels, and documentary-style storytelling." },
  { name: "Photography", desc: "Editorial and event photography that captures energy and culture." },
  { name: "Editing & Post", desc: "Color grading, sound design, and polished post-production." },
  { name: "Art Direction", desc: "Creative vision and visual strategy across every touchpoint." },
  { name: "Storytelling", desc: "Narrative development that translates ideas into memorable content." },
  { name: "Podcast Shoots", desc: "Multi-camera production with professional lighting and sound." },
  { name: "Animation", desc: "Motion graphics that bring ideas to life with movement." },
  { name: "Event Management", desc: "Full production — stages, activations, and brand experiences." },
  { name: "Booth Production", desc: "Conference booth design that commands attention." },
];

const CLIENTS = ["Mesh", "RedotPay", "Galaxy", "Accountable", "Sonic Labs", "Rialo", "Yellow"];
const MARQUEE_ITEMS = ["Videography", "Photography", "Art Direction", "Storytelling", "Events", "Editing", "Animation", "Podcast"];

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function useParallax() {
  const [offset, setOffset] = useState(0);
  useEffect(() => { const h = () => setOffset(window.scrollY); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  return offset;
}

function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => { const h = (e) => setPos({ x: e.clientX, y: e.clientY }); window.addEventListener("mousemove", h); return () => window.removeEventListener("mousemove", h); }, []);
  return pos;
}

function Reveal({ children, delay = 0, className = "", style = {} }) {
  const [ref, visible] = useScrollReveal();
  return (<div ref={ref} className={className} style={{ ...style, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(50px)", transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s` }}>{children}</div>);
}

function SplitText({ text, visible, stagger = 0.03 }) {
  return (<span style={{ display: "inline-flex", flexWrap: "wrap", overflow: "hidden" }}>{text.split("").map((ch, i) => (<span key={i} style={{ display: "inline-block", transform: visible ? "translateY(0)" : "translateY(110%)", opacity: visible ? 1 : 0, transition: `transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * stagger}s, opacity 0.5s ease ${i * stagger}s`, whiteSpace: ch === " " ? "pre" : "normal" }}>{ch === " " ? "\u00A0" : ch}</span>))}</span>);
}

function MagneticButton({ children, href, onClick, style: s = {} }) {
  const ref = useRef(null);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const hm = useCallback((e) => { const r = ref.current?.getBoundingClientRect(); if (!r) return; setOff({ x: (e.clientX - r.left - r.width / 2) * 0.2, y: (e.clientY - r.top - r.height / 2) * 0.2 }); }, []);
  const hl = () => setOff({ x: 0, y: 0 });
  const Tag = href ? "a" : "button";
  return (<Tag ref={ref} href={href} onClick={onClick} target={href?.startsWith("http") ? "_blank" : undefined} rel={href?.startsWith("http") ? "noopener noreferrer" : undefined} onMouseMove={hm} onMouseLeave={hl} style={{ ...s, transform: `translate(${off.x}px, ${off.y}px)`, transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), background 0.3s, color 0.3s, box-shadow 0.3s, border-color 0.3s" }}>{children}</Tag>);
}

function WorkCard({ project, index, large = false }) {
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useScrollReveal();
  return (
    <a ref={ref} href={project.link} target="_blank" rel="noopener noreferrer" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ position: "relative", display: "block", borderRadius: 14, overflow: "hidden", aspectRatio: large ? "21/9" : "16/10", gridColumn: large ? "1 / -1" : "auto", cursor: "pointer", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(60px)", transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${index * 0.08}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${index * 0.08}s`, textDecoration: "none", color: "inherit" }}>
      <img src={project.img} alt={project.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.06)" : "scale(1)", filter: hovered ? "brightness(0.8) saturate(1.15)" : "brightness(0.55) saturate(0.85)", transition: "transform 1s cubic-bezier(0.16,1,0.3,1), filter 0.8s ease" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: hovered ? "translate(-50%,-50%) scale(1)" : "translate(-50%,-50%) scale(0.7)", width: 64, height: 64, borderRadius: "50%", background: "rgba(232,252,106,0.14)", backdropFilter: "blur(12px)", border: "1px solid rgba(232,252,106,0.35)", display: "flex", alignItems: "center", justifyContent: "center", opacity: hovered ? 1 : 0, transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)", zIndex: 3 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#e8fc6a"><polygon points="7,3 21,12 7,21" /></svg>
      </div>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,10,0.95) 0%, rgba(8,8,10,0.2) 45%, transparent 70%)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "clamp(18px,3.5vw,34px)" }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#e8fc6a", marginBottom: 8 }}>{project.tag}</span>
        <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: large ? "clamp(24px,3.2vw,40px)" : "clamp(19px,2vw,28px)", lineHeight: 1.15, fontWeight: 400, marginBottom: 6, transform: hovered ? "translateY(-4px)" : "translateY(0)", transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)" }}>{project.title}</h3>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", maxWidth: 380, lineHeight: 1.5, opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(12px)", transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)" }}>{project.desc}</p>
      </div>
      <div style={{ position: "absolute", top: 18, right: 18, width: 42, height: 42, border: hovered ? "1px solid #e8fc6a" : "1px solid rgba(255,255,255,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: hovered ? "rgba(232,252,106,0.1)" : "transparent", opacity: hovered ? 1 : 0, transform: hovered ? "translate(0,0)" : "translate(-8px,8px)", transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f0ece4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
      </div>
    </a>
  );
}

function ClientPill({ name }) {
  const [h, setH] = useState(false);
  return (<span onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ padding: "13px 26px", border: h ? "1px solid #e8fc6a" : "1px solid rgba(255,255,255,0.07)", borderRadius: 100, fontSize: 14, fontWeight: 500, color: h ? "#e8fc6a" : "#8a8690", background: h ? "rgba(232,252,106,0.08)" : "transparent", transform: h ? "translateY(-3px)" : "translateY(0)", transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)", cursor: "default" }}>{name}</span>);
}

function ServiceCard({ service, index }) {
  const [h, setH] = useState(false);
  const [ref, visible] = useScrollReveal();
  return (
    <div ref={ref} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ background: h ? "#131318" : "#0e0e12", padding: "clamp(26px,3.5vw,42px) clamp(20px,2.8vw,34px)", position: "relative", overflow: "hidden", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: `background 0.5s, opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${(index % 3) * 0.1}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${(index % 3) * 0.1}s` }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "#e8fc6a", transform: h ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left", transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)" }} />
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "#5a5660", marginBottom: 18, letterSpacing: "0.1em" }}>{String(index + 1).padStart(2, "0")}</div>
      <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(21px,1.8vw,27px)", fontWeight: 400, marginBottom: 10, color: h ? "#e8fc6a" : "#f0ece4", transition: "color 0.4s" }}>{service.name}</div>
      <div style={{ fontSize: 13, color: "#5a5660", lineHeight: 1.7 }}>{service.desc}</div>
    </div>
  );
}

/* ═══════ Animated Studio Visual (Fler-inspired orbital) ═══════ */
function StudioVisual() {
  const orbitBase = { position: "absolute", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.06)" };
  const dotBase = { position: "absolute", width: 7, height: 7, background: "#e8fc6a", borderRadius: "50%", boxShadow: "0 0 14px rgba(232,252,106,0.5)" };
  const labelBase = { position: "absolute", fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.15)" };

  return (
    <div style={{ position: "relative", aspectRatio: "4/5", borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)", background: "#111116", display: "flex", alignItems: "center", justifyContent: "center" }}>

      {/* Ambient glows */}
      <div style={{ position: "absolute", width: 220, height: 220, background: "rgba(232,252,106,0.05)", borderRadius: "50%", top: "15%", left: "10%", filter: "blur(80px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 180, height: 180, background: "rgba(106,232,252,0.04)", borderRadius: "50%", bottom: "15%", right: "5%", filter: "blur(70px)", pointerEvents: "none" }} />

      {/* Dashed outer ring */}
      <div style={{ ...orbitBase, width: "86%", height: "86%", top: "7%", left: "7%", border: "none", borderTop: "1px dashed rgba(232,252,106,0.1)", borderBottom: "1px dashed rgba(232,252,106,0.1)", borderLeft: "1px dashed rgba(232,252,106,0.08)", borderRight: "1px dashed rgba(232,252,106,0.08)", animation: "rb 50s linear infinite reverse" }} />

      {/* Orbit 1 — large */}
      <div style={{ ...orbitBase, width: "72%", height: "72%", top: "14%", left: "14%", animation: "rb 22s linear infinite" }}>
        <div style={{ ...dotBase, top: -3, left: "50%", marginLeft: -3 }} />
      </div>

      {/* Orbit 2 — medium */}
      <div style={{ ...orbitBase, width: "52%", height: "52%", top: "24%", left: "24%", borderColor: "rgba(232,252,106,0.07)", animation: "rb 30s linear infinite reverse" }}>
        <div style={{ ...dotBase, bottom: -3, left: "50%", marginLeft: -3, background: "#6ae8fc", boxShadow: "0 0 14px rgba(106,232,252,0.5)" }} />
      </div>

      {/* Orbit 3 — small */}
      <div style={{ ...orbitBase, width: "32%", height: "32%", top: "34%", left: "34%", animation: "rb 18s linear infinite" }}>
        <div style={{ ...dotBase, top: "50%", right: -3, marginTop: -3, width: 5, height: 5 }} />
      </div>

      {/* Center monogram */}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(40px,5vw,60px)", letterSpacing: "-0.03em", lineHeight: 1, color: "#f0ece4" }}>
          F<span style={{ color: "#e8fc6a" }}>.</span>
        </div>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 8, letterSpacing: "0.35em", textTransform: "uppercase", color: "#5a5660", marginTop: 10 }}>EST. 2024</div>
      </div>

      {/* Corner labels */}
      <span style={{ ...labelBase, top: 22, left: 22 }}>Film</span>
      <span style={{ ...labelBase, top: 22, right: 22 }}>Photo</span>
      <span style={{ ...labelBase, bottom: 22, left: 22 }}>Events</span>
      <span style={{ ...labelBase, bottom: 22, right: 22 }}>Web3</span>
    </div>
  );
}

export default function FanconSite() {
  const [loaded, setLoaded] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const scrollY = useParallax();
  const mouse = useMousePosition();

  useEffect(() => { setTimeout(() => setLoaded(true), 300); setTimeout(() => { setLoaderDone(true); setHeroVisible(true); }, 1300); }, []);
  useEffect(() => { const h = () => setNavScrolled(window.scrollY > 60); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);

  const scrollTo = (id) => { setMobileMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <>
      <div className="grain" />

      {/* LOADER */}
      <div className={`loader ${loaderDone ? "done" : ""}`}>
        <div style={{ overflow: "hidden", display: "flex" }}>
          {"FANCON".split("").map((ch, i) => (
            <span key={i} style={{ display: "inline-block", fontFamily: "'Instrument Serif', serif", fontSize: "clamp(48px,10vw,110px)", letterSpacing: "-0.03em", transform: loaded ? "translateY(0)" : "translateY(110%)", opacity: loaded ? 1 : 0, transition: `transform 0.7s cubic-bezier(0.16,1,0.3,1) ${0.08 + i * 0.06}s, opacity 0.5s ease ${0.08 + i * 0.06}s` }}>{ch}</span>
          ))}
        </div>
        <div className="loader-line" />
      </div>

      {/* MOBILE MENU */}
      <div className={`mob-menu ${mobileMenuOpen ? "" : "closed"}`}>
        {["work", "about", "services", "contact"].map((id) => (
          <button key={id} onClick={() => scrollTo(id)} style={{ background: "none", border: "none", color: "#f0ece4", fontFamily: "'Instrument Serif', serif", fontSize: 36, cursor: "pointer", textTransform: "capitalize" }}>{id}</button>
        ))}
      </div>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: navScrolled ? "13px 0" : "20px 0", background: navScrolled ? "rgba(8,8,10,0.88)" : "transparent", backdropFilter: navScrolled ? "blur(30px) saturate(1.5)" : "none", borderBottom: navScrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent", transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,4vw,60px)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#" style={{ fontFamily: "'Instrument Serif', serif", fontSize: 26, letterSpacing: "-0.02em", display: "flex", alignItems: "baseline", gap: 4 }}>
            FANCON<span style={{ fontSize: 9, color: "#8a8690", fontFamily: "'Space Mono', monospace" }}>®</span>
          </a>
          <div className="dn" style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {[{ l: "Work", id: "work" }, { l: "Studio", id: "about" }, { l: "Services", id: "services" }].map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)} className="nlink" style={{ background: "none", border: "none", color: "#8a8690", fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", position: "relative" }} onMouseEnter={(e) => e.target.style.color = "#f0ece4"} onMouseLeave={(e) => e.target.style.color = "#8a8690"}>{item.l}</button>
            ))}
            <MagneticButton onClick={() => scrollTo("contact")} style={{ padding: "10px 26px", border: "1px solid #e8fc6a", color: "#e8fc6a", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 600, background: "none", cursor: "pointer", display: "inline-block" }}>
              <span onMouseEnter={(e) => { const b = e.target.closest("button"); b.style.background = "#e8fc6a"; b.style.color = "#08080a"; }} onMouseLeave={(e) => { const b = e.target.closest("button"); b.style.background = "none"; b.style.color = "#e8fc6a"; }}>Contact</span>
            </MagneticButton>
          </div>
          <button className="mt" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: "none", flexDirection: "column", gap: 6, background: "none", border: "none", cursor: "pointer", zIndex: 1001, padding: 8 }}>
            <span style={{ width: 26, height: 1.5, background: "#f0ece4", display: "block", transition: "all 0.3s", transform: mobileMenuOpen ? "rotate(45deg) translate(4px,4px)" : "none" }} />
            <span style={{ width: 26, height: 1.5, background: "#f0ece4", display: "block", transition: "all 0.3s", opacity: mobileMenuOpen ? 0 : 1 }} />
            <span style={{ width: 26, height: 1.5, background: "#f0ece4", display: "block", transition: "all 0.3s", transform: mobileMenuOpen ? "rotate(-45deg) translate(4px,-4px)" : "none" }} />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero-section" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 80 }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)", backgroundSize: "100px 100px", maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)", WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)" }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 30% 40%, rgba(232,252,106,0.035) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 80% 70%, rgba(106,232,252,0.02) 0%, transparent 60%)" }} />
          <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(232,252,106,0.012) 0%, transparent 70%)", left: mouse.x - 250, top: mouse.y - 250, pointerEvents: "none", transition: "left 1s ease, top 1s ease" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "25%", background: "linear-gradient(to top, #08080a, transparent)" }} />
        </div>

        {/* Scroll indicator */}
        <div className="scr-ind hide-mobile" style={{ position: "absolute", bottom: 30, right: "clamp(20px,4vw,60px)", display: "flex", flexDirection: "column", alignItems: "center", fontFamily: "'Space Mono', monospace", fontSize: 8, letterSpacing: "0.35em", textTransform: "uppercase", color: "#5a5660", writingMode: "vertical-rl", zIndex: 1, opacity: heroVisible ? 1 : 0, transition: "opacity 1s ease 1.2s" }}>Scroll</div>

        {/* Hero content — split layout */}
        <div className="hero-split" style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,4vw,60px)", position: "relative", zIndex: 1, width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(40px, 6vw, 80px)", alignItems: "center", transform: `translateY(${scrollY * 0.08}px)`, opacity: Math.max(0, 1 - scrollY / 700) }}>

          {/* Left — Title block */}
          <div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.35em", textTransform: "uppercase", color: "#e8fc6a", marginBottom: 28, display: "flex", alignItems: "center", gap: 14, opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateX(0)" : "translateX(-30px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.5s" }}>
              <span style={{ width: 36, height: 1, background: "#e8fc6a", display: "block" }} />Web3 Creative Studio
            </div>

            <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(42px, 6.5vw, 96px)", lineHeight: 1.08, letterSpacing: "-0.025em", fontWeight: 400, marginBottom: 28 }}>
              <span style={{ display: "block", overflow: "hidden", paddingBottom: 4 }}>
                <span style={{ display: "inline-block", transform: heroVisible ? "translateY(0)" : "translateY(105%)", transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.55s" }}>Creating</span>
              </span>
              <span style={{ display: "block", overflow: "hidden", paddingBottom: 4 }}>
                <span style={{ display: "inline-block", fontStyle: "italic", color: "#e8fc6a", transform: heroVisible ? "translateY(0)" : "translateY(105%)", transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.7s" }}>Creative</span>
              </span>
              <span style={{ display: "block", overflow: "hidden", paddingBottom: 6 }}>
                <span style={{ display: "inline-block", transform: heroVisible ? "translateY(0)" : "translateY(105%)", transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.85s" }}>Experiences</span>
              </span>
            </h1>

            <p style={{ fontSize: "clamp(14px, 1.1vw, 17px)", color: "#8a8690", maxWidth: 420, lineHeight: 1.75, opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(20px)", transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 1s" }}>
              A storytelling studio creating experiences through filmmaking, photography, events, and creative direction for the builders of Web3.
            </p>
          </div>

          {/* Right — Stats + visual accent */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 48 }}>
            {/* Featured image card */}
            <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", aspectRatio: "16/10", opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0) scale(1)" : "translateY(30px) scale(0.96)", transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.8s" }}>
              <img src="https://framerusercontent.com/images/nWOyYR7TKtdxQwoNXE3QKelIsc.png?width=1920&height=1080" alt="Fancon reel" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.6) saturate(0.9)" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(8,8,10,0.4) 0%, transparent 50%, rgba(232,252,106,0.05) 100%)" }} />
              {/* Play indicator */}
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 56, height: 56, borderRadius: "50%", background: "rgba(232,252,106,0.12)", backdropFilter: "blur(10px)", border: "1px solid rgba(232,252,106,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#e8fc6a"><polygon points="8,4 20,12 8,20" /></svg>
              </div>
              {/* Label */}
              <div style={{ position: "absolute", bottom: 16, left: 18, fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>Latest Reel</div>
            </div>

            {/* Stats row */}
            <div className="hm" style={{ display: "flex", gap: "clamp(28px, 4vw, 56px)", opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(25px)", transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 1.1s" }}>
              {[{ num: "50+", label: "Events Covered" }, { num: "20+", label: "Core Clients" }, { num: "∞", label: "Stories Told" }].map((s, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(28px, 2.5vw, 38px)" }}>{s.num}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "#5a5660" }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* MARQUEE */}
      <div style={{ padding: "26px 0", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <div className="mq-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(26px,4.5vw,52px)", whiteSpace: "nowrap", color: "#5a5660", display: "flex", alignItems: "center", gap: 48, transition: "color 0.3s", cursor: "default" }} onMouseEnter={(e) => e.currentTarget.style.color = "#f0ece4"} onMouseLeave={(e) => e.currentTarget.style.color = "#5a5660"}>
              {item}<span style={{ width: 6, height: 6, background: "#e8fc6a", borderRadius: "50%", flexShrink: 0 }} />
            </span>
          ))}
        </div>
      </div>

      {/* WORK */}
      <section id="work" style={{ padding: "clamp(80px,10vw,150px) 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,4vw,60px)" }}>
          <Reveal><div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#e8fc6a", marginBottom: 18, display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 20, height: 1, background: "#e8fc6a" }} />Selected Work</div></Reveal>
          <Reveal delay={0.1}><h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(34px,5vw,68px)", lineHeight: 1.05, letterSpacing: "-0.02em", fontWeight: 400, marginBottom: 14 }}>Stories that<br />stay with you.</h2></Reveal>
          <Reveal delay={0.2}><p style={{ fontSize: "clamp(14px,1.2vw,17px)", color: "#8a8690", maxWidth: 500, lineHeight: 1.7 }}>From cinematic brand films and event coverage to social-first visuals — we create work people remember.</p></Reveal>
          <div className="wg" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18, marginTop: 52 }}>
            {PROJECTS.map((p, i) => <WorkCard key={i} project={p} index={i} large={p.featured} />)}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "clamp(80px,10vw,150px) 0", background: "#0e0e12" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,4vw,60px)" }}>
          <Reveal><div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#e8fc6a", marginBottom: 18, display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 20, height: 1, background: "#e8fc6a" }} />The Studio</div></Reveal>
          <Reveal delay={0.1}><h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(34px,5vw,68px)", lineHeight: 1.05, fontWeight: 400, marginBottom: 48 }}>We make <em style={{ fontStyle: "italic", color: "#e8fc6a" }}>visuals</em><br />people remember.</h2></Reveal>
          <div className="ag" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
            <div>
              <Reveal delay={0.15}><p style={{ fontSize: "clamp(16px,1.4vw,21px)", lineHeight: 1.75, color: "#8a8690", marginBottom: 22 }}><strong style={{ color: "#f0ece4", fontWeight: 600 }}>Fancon is a Web3 storytelling studio</strong> creating experiences through events, filmmaking, photography, and creative direction.</p></Reveal>
              <Reveal delay={0.25}><p style={{ fontSize: "clamp(16px,1.4vw,21px)", lineHeight: 1.75, color: "#8a8690", marginBottom: 22 }}>We work with founders, brands, and communities to turn ideas into compelling stories — from cinematic brand films and event coverage to social-first visuals that capture the culture of the space.</p></Reveal>
              <Reveal delay={0.35}><p style={{ fontSize: "clamp(16px,1.4vw,21px)", lineHeight: 1.75, color: "#8a8690" }}>Our focus is simple: <strong style={{ color: "#f0ece4", fontWeight: 600 }}>create visuals that people remember.</strong></p></Reveal>
            </div>
            <Reveal delay={0.2}>
              <div style={{ position: "relative" }}>
                <StudioVisual />
                <div className="rot" style={{ position: "absolute", bottom: -16, right: -16, width: 105, height: 105, background: "#e8fc6a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 7, letterSpacing: "0.1em", textTransform: "uppercase", color: "#08080a", textAlign: "center", fontWeight: 700, lineHeight: 1.3, animation: "rb 15s linear infinite reverse" }}>WEB3 ✦ FILM ✦<br />PHOTO ✦ EVENTS</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section style={{ padding: "clamp(70px,9vw,130px) 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,4vw,60px)" }}>
          <Reveal><div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#e8fc6a", marginBottom: 18, display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 20, height: 1, background: "#e8fc6a" }} />Trusted By</div></Reveal>
          <Reveal delay={0.1}><h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(34px,5vw,68px)", lineHeight: 1.05, fontWeight: 400, marginBottom: 12 }}>Our clients</h2></Reveal>
          <Reveal delay={0.15}><p style={{ fontSize: "clamp(14px,1.2vw,17px)", color: "#8a8690", maxWidth: 460, lineHeight: 1.7 }}>Building stories for the most ambitious teams in Web3.</p></Reveal>
          <Reveal delay={0.25}><div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 38 }}>{CLIENTS.map((c, i) => <ClientPill key={i} name={c} />)}</div></Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "clamp(80px,10vw,150px) 0", background: "#0e0e12" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,4vw,60px)" }}>
          <Reveal><div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#e8fc6a", marginBottom: 18, display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 20, height: 1, background: "#e8fc6a" }} />What We Do</div></Reveal>
          <Reveal delay={0.1}><h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(34px,5vw,68px)", lineHeight: 1.05, fontWeight: 400, marginBottom: 12 }}>Full-spectrum<br />creative services</h2></Reveal>
          <Reveal delay={0.15}><p style={{ fontSize: "clamp(14px,1.2vw,17px)", color: "#8a8690", maxWidth: 460, lineHeight: 1.7 }}>End-to-end production for brands that move culture forward.</p></Reveal>
          <div className="sg" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2, marginTop: 52, background: "rgba(255,255,255,0.06)", borderRadius: 16, overflow: "hidden" }}>
            {SERVICES.map((s, i) => <ServiceCard key={i} service={s} index={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" style={{ padding: "clamp(100px,14vw,200px) 0", textAlign: "center", position: "relative" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", width: 500, height: 500, background: "radial-gradient(circle, rgba(232,252,106,0.06) 0%, transparent 70%)", transform: "translate(-50%,-50%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,4vw,60px)", position: "relative" }}>
          <Reveal><div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#e8fc6a", marginBottom: 18, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}><span style={{ width: 20, height: 1, background: "#e8fc6a" }} />Now Booking</div></Reveal>
          <Reveal delay={0.1}><h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(36px,6vw,80px)", lineHeight: 1.05, fontWeight: 400, marginBottom: 20 }}>Let&#39;s create something<br /><em style={{ fontStyle: "italic", color: "#e8fc6a" }}>unforgettable</em></h2></Reveal>
          <Reveal delay={0.2}><p style={{ fontSize: 16, color: "#8a8690", maxWidth: 440, margin: "0 auto 36px", lineHeight: 1.7 }}>Currently open to new projects and collaborations around the biggest Web3 events.</p></Reveal>
          <Reveal delay={0.3}>
            <div className="ce" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
              {["Consensus", "Token2049", "Devcon"].map((e) => (
                <span key={e} style={{ padding: "10px 22px", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 100, fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8a8690" }}>{e}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <MagneticButton href="mailto:bizdev@fancon.xyz" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 38px", background: "#e8fc6a", color: "#08080a", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: 100, border: "none", cursor: "pointer", textDecoration: "none" }}>
                Get in Touch <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
              </MagneticButton>
              <MagneticButton href="https://drive.google.com/drive/folders/1de594ad2ErAyJ-UI-QjZIrl_Z2cbEbr7" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 38px", background: "transparent", color: "#f0ece4", fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: 100, border: "1px solid rgba(255,255,255,0.12)", cursor: "pointer", textDecoration: "none" }}>
                Full Portfolio <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "50px 0 32px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(20px,4vw,60px)" }}>
          <div className="fg" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 40, marginBottom: 44 }}>
            <div>
              <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 22, marginBottom: 12, display: "flex", alignItems: "baseline", gap: 4 }}>FANCON<span style={{ fontSize: 9, color: "#5a5660", fontFamily: "'Space Mono', monospace" }}>®</span></div>
              <p style={{ fontSize: 13, color: "#5a5660", maxWidth: 260, lineHeight: 1.7 }}>A Web3 storytelling studio creating experiences through filmmaking, photography, and events.</p>
            </div>
            <div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "#5a5660", marginBottom: 16 }}>Resources</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                <a href="https://drive.google.com/drive/folders/1de594ad2ErAyJ-UI-QjZIrl_Z2cbEbr7" target="_blank" rel="noopener noreferrer" style={{ color: "#8a8690", fontSize: 14, transition: "color 0.3s" }} onMouseEnter={(e) => e.target.style.color = "#e8fc6a"} onMouseLeave={(e) => e.target.style.color = "#8a8690"}>Portfolio</a>
                <a href="https://hexagonal-fountain-393.notion.site/Highlight-your-brand-in-motion-during-Web3-s-biggest-week-2e959ecd33a5800d8f39ef62b8c4b68e" target="_blank" rel="noopener noreferrer" style={{ color: "#8a8690", fontSize: 14, transition: "color 0.3s" }} onMouseEnter={(e) => e.target.style.color = "#e8fc6a"} onMouseLeave={(e) => e.target.style.color = "#8a8690"}>Notion</a>
              </div>
            </div>
            <div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "#5a5660", marginBottom: 16 }}>Contact</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                <a href="mailto:bizdev@fancon.xyz" style={{ color: "#8a8690", fontSize: 14, transition: "color 0.3s" }} onMouseEnter={(e) => e.target.style.color = "#e8fc6a"} onMouseLeave={(e) => e.target.style.color = "#8a8690"}>bizdev@fancon.xyz</a>
                <a href="https://t.me/Swapneel25" target="_blank" rel="noopener noreferrer" style={{ color: "#8a8690", fontSize: 14, transition: "color 0.3s" }} onMouseEnter={(e) => e.target.style.color = "#e8fc6a"} onMouseLeave={(e) => e.target.style.color = "#8a8690"}>@Swapneel25</a>
              </div>
            </div>
          </div>
          <div className="fb" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.06)", fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#5a5660" }}>
            <span>© 2024 Fancon</span>
            <span>Creating Creative Experiences</span>
          </div>
        </div>
      </footer>
    </>
  );
}
