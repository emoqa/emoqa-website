import type { Metadata } from "next";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Emoqa Print ATM — Self-Service Printing Kiosk",
  description:
    "A smart, standalone, plug-and-play and fully white-label self-service printing kiosk for campuses, offices, public spaces and enterprises. ₹1,30,000 all-inclusive (without GST).",
};

const ACCENT = "#4B00A0";

const steps = [
  { num: "01", title: "Send Documents", desc: "Upload the file you want to print." },
  { num: "02", title: "Pay Securely", desc: "Make the payment right at the kiosk." },
  { num: "03", title: "Print Instantly", desc: "Your document prints on the spot." },
  { num: "04", title: "All-in-One Self-Service", desc: "Get a digital receipt. No counter, no attendant." },
];

const specs: [string, string][] = [
  ["Display", "16.5\" touchscreen"],
  ["Computer", "Windows · 4 GB RAM · 256 GB SSD"],
  ["Printer", "Canon printer · 250 pages, expandable up to 900 pages"],
  ["Enclosure", "Industrial kiosk, built for 24×7 use"],
  ["Data", "DPDP compliant (privacy & data security)"],
];

const whiteLabel = [
  { title: "Your Brand, Your Look", desc: "The kiosk and its screens carry your branding." },
  { title: "Admin Portal", desc: "Monitor and manage your kiosks remotely." },
  { title: "Franchise / Network Add-on", desc: "Run Print ATM as a franchise or as part of a network." },
  { title: "Fully Configurable & Scalable", desc: "Start with one kiosk and add more as you grow." },
];

const highlights = [
  "Standalone, plug-and-play operation",
  "Secure payments & digital receipts",
  "Remote monitoring & management",
  "Ideal for campuses, corporates, libraries, co-working spaces & public locations",
];

export default function PrintAtmPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: "140px", paddingBottom: "100px", paddingLeft: "24px", paddingRight: "24px", background: "#fff" }}>
        <div className="r-2col-center" style={{ maxWidth: "1100px", margin: "0 auto", gap: "64px" }}>
          <div>
            <div className="anim-badge" style={{
              display: "inline-flex", alignItems: "center",
              padding: "6px 18px", borderRadius: "999px",
              background: "rgba(75,0,160,0.07)", color: ACCENT,
              border: "1px solid rgba(75,0,160,0.2)",
              fontSize: "13px", fontWeight: 600, marginBottom: "32px",
            }}>
              Introducing Emoqa Print ATM
            </div>
            <h1 className="anim-h1" style={{ fontSize: "clamp(40px,6vw,72px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.06, color: "#1D1D1F", marginBottom: "28px" }}>
              <span style={{ background: `linear-gradient(135deg, ${ACCENT}, #1B9FFF)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Print Anytime,
              </span>
              <br />Anywhere.
            </h1>
            <p className="anim-subtext" style={{ fontSize: "20px", color: "#6E6E73", lineHeight: 1.7, marginBottom: "16px" }}>
              A smart, standalone self-service printing kiosk for campuses, offices, public spaces and enterprises.
            </p>
            <p className="anim-subtext" style={{ fontSize: "20px", color: "#1D1D1F", fontWeight: 600, lineHeight: 1.5 }}>
              A plug-and-play, fully white-label print kiosk for your brand.
            </p>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/print-atm.webp"
              alt="Emoqa Print ATM kiosk with a 16.5 inch touchscreen"
              style={{ display: "block", width: "100%", maxWidth: "460px", margin: "0 auto", height: "auto", borderRadius: "24px" }}
            />
          </div>
        </div>
      </section>

      {/* Send, pay, print */}
      <section style={{ background: "#F5F5F7", padding: "80px 24px", borderTop: "1px solid rgba(0,0,0,0.07)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1D1D1F", marginBottom: "32px", textAlign: "center" }}>
            Send · Pay · Print
          </p>
          <div className="r-4col" style={{ gap: "1px", background: "rgba(0,0,0,0.07)" }}>
            {steps.map((s) => (
              <div key={s.title} style={{ padding: "32px 24px", background: "#F5F5F7" }}>
                <p style={{ fontSize: "12px", fontWeight: 700, color: "rgba(75,0,160,0.45)", marginBottom: "12px" }}>{s.num}</p>
                <p style={{ fontSize: "16px", fontWeight: 700, color: ACCENT, marginBottom: "10px" }}>{s.title}</p>
                <p style={{ fontSize: "14px", color: "#6E6E73", lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section style={{ padding: "100px 24px", background: "#0D0D0D" }}>
        <div className="r-2col-center" style={{ maxWidth: "1100px", margin: "0 auto", gap: "64px" }}>
          <div>
            <p style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "20px" }}>Specifications</p>
            <h2 style={{ fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1.1, marginBottom: "24px" }}>
              Built for 24×7 self-service.
            </h2>
            <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>
              An industrial kiosk with a 16.5&quot; touchscreen, a Windows computer and a Canon printer, ready to plug in and run.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {specs.map(([label, val]) => (
              <div key={label} style={{
                padding: "14px 18px", borderRadius: "10px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                display: "flex", gap: "16px", alignItems: "baseline",
              }}>
                <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#FF8D02", minWidth: "100px", flexShrink: 0 }}>{label}</p>
                <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>{val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* White label */}
      <section style={{ padding: "100px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 700, letterSpacing: "-0.03em", textAlign: "center", color: "#1D1D1F", marginBottom: "64px" }}>
            Complete white-label solution.
          </h2>
          <div className="r-4col" style={{ gap: "1px", background: "rgba(0,0,0,0.07)" }}>
            {whiteLabel.map((w, i) => (
              <div key={w.title} className={`hover-lift anim-card-${i + 1}`} style={{ padding: "40px 28px", background: "#fff" }}>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1D1D1F", marginBottom: "12px", letterSpacing: "-0.02em" }}>{w.title}</h3>
                <p style={{ fontSize: "15px", color: "#6E6E73", lineHeight: 1.7 }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price */}
      <section style={{ padding: "100px 24px", background: "#F5F5F7", borderTop: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="r-2col-center" style={{ maxWidth: "1100px", margin: "0 auto", gap: "64px" }}>
          <div style={{ padding: "48px 40px", borderRadius: "24px", background: `linear-gradient(135deg, ${ACCENT}, #7B2FD0)`, color: "#fff" }}>
            <p style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.8, marginBottom: "16px" }}>All-Inclusive Price</p>
            <p style={{ fontSize: "clamp(44px,6vw,64px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}>₹1,30,000</p>
            <p style={{ fontSize: "16px", opacity: 0.8, marginTop: "12px" }}>(Without GST)</p>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "18px" }}>
            {highlights.map((h) => (
              <li key={h} style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", color: "#1D1D1F", lineHeight: 1.5 }}>
                <span aria-hidden style={{ flexShrink: 0, width: "24px", height: "24px", borderRadius: "999px", background: "#00A651", color: "#fff", fontSize: "14px", fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", marginTop: "1px" }}>✓</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA />
    </>
  );
}
