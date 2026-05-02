"use client";

import { useState } from "react";
import { Diamond } from "@/components/ornaments";
import { useIsMobile } from "@/components/use-is-mobile";

type FormData = {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  city: string;
  venueType: string;
  occasions: string[];
  looks: number;
  guestCount: string;
  budget: string;
  vibe: string;
  notes: string;
};

const STEPS = ["Introduce", "The Date", "Looks", "Details", "Review"];

const FieldInput = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) => (
  <div>
    <div className="mono" style={{ color: "var(--ink-soft)", marginBottom: 12 }}>
      {label.toUpperCase()}
    </div>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%",
        padding: "16px 20px",
        border: "1px solid var(--line)",
        background: "var(--ivory)",
        fontFamily: "var(--serif)",
        fontSize: 22,
        outline: "none",
        transition: "border 0.2s",
      }}
      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--gold)")}
      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--line)")}
    />
  </div>
);

const FieldSelect = ({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) => (
  <div>
    <div className="mono" style={{ color: "var(--ink-soft)", marginBottom: 12 }}>
      {label.toUpperCase()}
    </div>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%",
        padding: "16px 20px",
        border: "1px solid var(--line)",
        background: "var(--ivory)",
        fontFamily: "var(--serif)",
        fontSize: 22,
        outline: "none",
        appearance: "none",
        cursor: "pointer",
      }}
    >
      <option value="">Select…</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  </div>
);

export function Contact() {
  const isMobile = useIsMobile();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    city: "",
    venueType: "",
    occasions: [],
    looks: 2,
    guestCount: "",
    budget: "",
    vibe: "",
    notes: "",
  });

  const toggleOcc = (o: string) => {
    setData((d) => ({
      ...d,
      occasions: d.occasions.includes(o) ? d.occasions.filter((x) => x !== o) : [...d.occasions, o],
    }));
  };

  const next = () => setStep((s) => Math.min(5, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div style={{ paddingTop: isMobile ? 80 : 120, minHeight: "100vh" }}>
      <section style={{ padding: isMobile ? "40px 20px 20px" : "60px 48px 40px" }}>
        <div className="eyebrow-gold">Book · A Consultation</div>
        <h1 className="display-xl" style={{ marginTop: 24 }}>
          Let us begin with
          <br />
          <span className="italic" style={{ color: "var(--gold-deep)" }}>
            your date.
          </span>
        </h1>
      </section>

      <section
        style={{
          padding: isMobile ? "20px 20px" : "40px 48px",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
          background: "var(--ivory-2)",
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-between", gap: 8 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  border: "1px solid " + (step > i ? "var(--gold)" : "var(--line)"),
                  background:
                    step === i + 1 ? "var(--ink)" : step > i + 1 ? "var(--gold)" : "transparent",
                  color: step === i + 1 ? "var(--ivory)" : step > i + 1 ? "var(--ivory)" : "var(--ink-soft)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  borderRadius: "50%",
                  flexShrink: 0,
                }}
              >
                {step > i + 1 ? "✓" : i + 1}
              </div>
              {!isMobile && (
                <div
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: 11,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: step >= i + 1 ? "var(--ink)" : "var(--ink-soft)",
                    fontWeight: step === i + 1 ? 500 : 400,
                  }}
                >
                  {s}
                </div>
              )}
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: 1, background: step > i + 1 ? "var(--gold)" : "var(--line)" }} />
              )}
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: isMobile ? "40px 20px 80px" : "80px 48px 140px",
          maxWidth: 900,
          margin: "0 auto",
        }}
      >
        {step === 1 && (
          <div>
            <h3 className="display-md">Tell us who you are.</h3>
            <p className="body-lg" style={{ marginTop: 16 }}>
              Aastha reads every inquiry. She replies within 24 hours.
            </p>
            <div style={{ marginTop: 40, display: "grid", gap: 24 }}>
              <FieldInput
                label="Full name"
                value={data.name}
                onChange={(v) => setData((d) => ({ ...d, name: v }))}
                placeholder="Priya Agarwal"
              />
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 24 }}>
                <FieldInput
                  label="Email"
                  value={data.email}
                  onChange={(v) => setData((d) => ({ ...d, email: v }))}
                  placeholder="you@example.com"
                />
                <FieldInput
                  label="Phone (WhatsApp preferred)"
                  value={data.phone}
                  onChange={(v) => setData((d) => ({ ...d, phone: v }))}
                  placeholder="+91 98XXXX XXXX"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="display-md">When &amp; where?</h3>
            <p className="body-lg" style={{ marginTop: 16 }}>
              Wedding season dates close quickly. Tell us what we&apos;re holding.
            </p>
            <div style={{ marginTop: 40, display: "grid", gap: 24 }}>
              <FieldInput
                label="Primary wedding date"
                value={data.eventDate}
                onChange={(v) => setData((d) => ({ ...d, eventDate: v }))}
                placeholder="12 November 2026"
                type="date"
              />
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 24 }}>
                <FieldInput
                  label="City"
                  value={data.city}
                  onChange={(v) => setData((d) => ({ ...d, city: v }))}
                  placeholder="Lucknow"
                />
                <FieldSelect
                  label="Venue"
                  value={data.venueType}
                  onChange={(v) => setData((d) => ({ ...d, venueType: v }))}
                  options={["Hotel ballroom", "Heritage property", "Farmhouse", "Family home", "Destination", "Other"]}
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="display-md">Which looks do you need?</h3>
            <p className="body-lg" style={{ marginTop: 16 }}>
              Pick each occasion we&apos;re dressing you for.
            </p>
            <div
              style={{
                marginTop: 40,
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)",
                gap: 12,
              }}
            >
              {[
                "Engagement",
                "Haldi",
                "Mehendi",
                "Sangeet",
                "Wedding",
                "Reception",
                "Pre-wedding shoot",
                "Farewell brunch",
              ].map((o) => {
                const on = data.occasions.includes(o);
                return (
                  <div
                    key={o}
                    onClick={() => toggleOcc(o)}
                    style={{
                      padding: 20,
                      border: "1px solid " + (on ? "var(--ink)" : "var(--line)"),
                      background: on ? "var(--ink)" : "var(--ivory)",
                      color: on ? "var(--ivory)" : "var(--ink)",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderRadius: 16,
                    }}
                  >
                    <span style={{ fontFamily: "var(--serif)", fontSize: 20 }}>{o}</span>
                    <Diamond size={8} color={on ? "var(--gold-soft)" : "var(--line)"} />
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 40 }}>
              <div className="mono" style={{ color: "var(--ink-soft)" }}>
                BRIDAL PARTY LOOKS (MOTHER, SISTERS, FRIENDS)
              </div>
              <input
                type="range"
                min={0}
                max={12}
                value={data.looks}
                onChange={(e) => setData((d) => ({ ...d, looks: Number(e.target.value) }))}
                style={{ width: "100%", marginTop: 16, accentColor: "var(--gold-deep)" }}
              />
              <div className="display-sm" style={{ fontSize: 24 }}>
                {data.looks} additional looks
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="display-md">A few specifics.</h3>
            <p className="body-lg" style={{ marginTop: 16 }}>
              Optional, but helpful for the mood-board.
            </p>
            <div style={{ marginTop: 40, display: "grid", gap: 24 }}>
              <FieldSelect
                label="Budget range"
                value={data.budget}
                onChange={(v) => setData((d) => ({ ...d, budget: v }))}
                options={["Under ₹1 L", "₹1 – 2.5 L", "₹2.5 – 5 L", "₹5 – 10 L", "₹10 L+", "Open"]}
              />
              <div>
                <div className="mono" style={{ color: "var(--ink-soft)", marginBottom: 12 }}>
                  THE VIBE YOU&apos;RE DRAWN TO
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
                    gap: 8,
                  }}
                >
                  {[
                    "Royal & Regal",
                    "Ethereal Soft",
                    "Contemporary",
                    "Heritage Traditional",
                    "Old Hollywood",
                    "Floral Ethereal",
                    "Bold & Modern",
                    "Still undecided",
                  ].map((v) => (
                    <div
                      key={v}
                      onClick={() => setData((d) => ({ ...d, vibe: v }))}
                      style={{
                        padding: 12,
                        border: "1px solid " + (data.vibe === v ? "var(--gold)" : "var(--line)"),
                        background: data.vibe === v ? "rgba(184,134,74,0.08)" : "var(--ivory)",
                        fontFamily: "var(--serif)",
                        fontSize: 15,
                        fontStyle: "italic",
                        textAlign: "center",
                        cursor: "pointer",
                        borderRadius: 14,
                      }}
                    >
                      {v}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="mono" style={{ color: "var(--ink-soft)", marginBottom: 12 }}>
                  A NOTE TO AASTHA
                </div>
                <textarea
                  value={data.notes}
                  onChange={(e) => setData((d) => ({ ...d, notes: e.target.value }))}
                  placeholder="Tell us something only the bride would know…"
                  style={{
                    width: "100%",
                    padding: 20,
                    border: "1px solid var(--line)",
                    background: "var(--ivory)",
                    fontFamily: "var(--serif)",
                    fontSize: 18,
                    minHeight: 120,
                    resize: "vertical",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--gold)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "var(--line)")}
                />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <h3 className="display-md">A quiet review.</h3>
            <p className="body-lg" style={{ marginTop: 16 }}>
              We&apos;ll confirm the details by WhatsApp within 24 hours.
            </p>
            <div
              style={{
                marginTop: 40,
                border: "1px solid var(--line)",
                background: "var(--ivory-2)",
                padding: isMobile ? 24 : 40,
                borderRadius: 24,
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 24 }}>
                {[
                  ["NAME", data.name || "—"],
                  ["CONTACT", (data.email || "—") + " · " + (data.phone || "—")],
                  ["DATE", data.eventDate || "—"],
                  ["LOCATION", (data.city || "—") + " · " + (data.venueType || "—")],
                  ["OCCASIONS", data.occasions.join(", ") || "—"],
                  ["PARTY LOOKS", String(data.looks)],
                  ["BUDGET", data.budget || "—"],
                  ["VIBE", data.vibe || "—"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div className="mono" style={{ color: "var(--ink-soft)" }}>
                      {k}
                    </div>
                    <div style={{ fontFamily: "var(--serif)", fontSize: 20, marginTop: 4 }}>{v}</div>
                  </div>
                ))}
              </div>
              {data.notes && (
                <div style={{ marginTop: 24, paddingTop: 24, borderTop: "1px dashed var(--line)" }}>
                  <div className="mono" style={{ color: "var(--ink-soft)" }}>
                    A NOTE TO AASTHA
                  </div>
                  <div className="italic" style={{ fontFamily: "var(--serif)", fontSize: 20, marginTop: 8 }}>
                    &ldquo;{data.notes}&rdquo;
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 32,
            borderTop: "1px solid var(--line)",
          }}
        >
          <button className="btn-text" onClick={back} disabled={step === 1} style={{ opacity: step === 1 ? 0.3 : 1 }}>
            ← Back
          </button>
          <div className="mono" style={{ color: "var(--ink-soft)" }}>
            {step} / {STEPS.length}
          </div>
          {step < 5 ? (
            <button className="btn" onClick={next}>
              Continue →
            </button>
          ) : (
            <button className="btn" onClick={() => alert("Inquiry sent. Aastha will write within 24 hrs.")}>
              Send Inquiry
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
