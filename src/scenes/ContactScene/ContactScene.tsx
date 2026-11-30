"use client";

import React, { useRef, useEffect, useState } from "react";
import { SceneProps } from "@/types/scene";
import {
  SceneTitle,
  FantasyFrame,
  GameButton,
  DecorativeDivider,
} from "@/components/ui";
import { contactAnimation } from "./animation";
import styles from "./ContactScene.module.css";

const CONTACT_CHANNELS = [
  {
    id: "whatsapp",
    label: "WhatsApp Direct",
    value: "+62 856-4645-8409",
    actionText: "Chat on WhatsApp ↗",
    url: "https://wa.me/6285646458409",
    copyValue: "+6285646458409",
    color: "#22c55e",
  },
  {
    id: "instagram",
    label: "Instagram Portfolio",
    value: "@kurio_sannn",
    actionText: "Open Instagram ↗",
    url: "https://www.instagram.com/kurio_sannn?igsh=bjh5c2Z0NGV0bzRs",
    copyValue: "@kurio_sannn",
    color: "#ff3ace",
  },
  {
    id: "email",
    label: "Official Email",
    value: "cleopasker@gmail.com",
    actionText: "Send Email ↗",
    url: "mailto:cleopasker@gmail.com",
    copyValue: "cleopasker@gmail.com",
    color: "var(--color-accent-gold)",
  },
];

interface ContactSceneProps extends SceneProps { embedded?: boolean }

export function ContactScene({ isActive, onNavigate, embedded = false }: ContactSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form states
  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [serviceCategory, setServiceCategory] = useState("Character Illustration");
  const [briefMessage, setBriefMessage] = useState("");
  const [dispatched, setDispatched] = useState(false);

  useEffect(() => {
    if (isActive && containerRef.current) {
      contactAnimation.enter(containerRef.current);
    }
  }, [isActive]);

  const handleCopy = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDispatched(true);

    const waText = `Halo Kurio! Saya ${clientName} (${clientContact}).\n\nSaya ingin mendiskusikan komisi untuk kategori: *${serviceCategory}*.\n\nDetail Brief:\n${briefMessage}`;
    const waUrl = `https://wa.me/6285646458409?text=${encodeURIComponent(waText)}`;

    // Open WhatsApp in new tab
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank");
    }
  };

  return (
    <div ref={containerRef} className={styles.container + (embedded ? " " + styles.embedded : "")}>
      <section className={styles.chapterHero} aria-label="Contact observatory entrance">
        <div className={styles.heroCopy}>
          <span className={styles.heroEyebrow}>The observatory awaits</span>
          <SceneTitle
            align="center"
            chapter="CHAPTER VI • CELESTIAL COMMUNION"
            title="Send word to Kurio"
            subtitle="Have a character, world, or visual idea in mind? Tell me where the story begins."
            className={styles.heroTitle}
          />
          <div className={styles.heroActions}>
            <GameButton
              variant="primary"
              size="md"
              onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
            >
              Begin an inquiry ↓
            </GameButton>
            <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("home")}>
              Return to world
            </GameButton>
          </div>
        </div>
        <div className={`${styles.heroMarker} kenney-border-tab`} aria-hidden="true">THE LAST CHAPTER / A NEW BEGINNING</div>
      </section>

      <div className={styles.contactContent}>
        <div className={styles.sectionHeading}>
          <span>OPEN CHANNELS</span>
          <p>Choose how you would like to connect.</p>
        </div>
        <DecorativeDivider motif="star" size="sm" useKenneyAsset={true} />

      {/* 3 Prominent Functional Channels */}
      <div className={styles.channelsGrid}>
        {CONTACT_CHANNELS.map((ch) => (
          <FantasyFrame
            key={ch.id}
            model="card"
            useKenneyBorder={false}
            corners={false}
            innerStroke={false}
            className={styles.channelFrame}
          >
            <div className="flex items-center justify-between mb-2">
              <span
                className="text-micro font-display tracking-widest uppercase font-semibold"
                style={{ color: ch.color }}
              >
                {ch.label}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(ch.id, ch.copyValue)}
                className="text-[10px] font-display text-[var(--color-accent-gold)] hover:underline cursor-pointer"
              >
                {copiedId === ch.id ? "COPIED! ✓" : "COPY"}
              </button>
            </div>

            <div className="text-small font-display text-[var(--color-text-primary)] font-semibold truncate mb-4">
              {ch.value}
            </div>

            <a
              href={ch.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-micro font-display text-[var(--color-accent-gold-light)] hover:text-white transition-colors"
            >
              <span>{ch.actionText}</span>
            </a>
          </FantasyFrame>
        ))}
      </div>

      {/* Main Inscription Form Card */}
      <div id="contact-form" className={styles.formSection}>
        <FantasyFrame
          model="grand"
          glow={true}
          useKenneyBorder={true}
          className="p-6 sm:p-10 max-w-2xl mx-auto bg-gradient-to-b from-[#141a38]/95 via-[#11172e]/95 to-[#0b101c]/95 shadow-[0_0_35px_rgba(255,166,0,0.25)]"
        >
          {dispatched ? (
            <div className="py-8 text-center space-y-4">
              <span className="text-4xl text-[var(--color-accent-gold)]">✦</span>
              <h3 className="text-h2 font-display text-[var(--color-text-primary)] font-semibold">
                Scroll Inscription Dispatched
              </h3>
              <p className="text-small text-[var(--color-text-secondary)] max-w-md mx-auto leading-relaxed">
                Pesan Anda telah disiapkan dan diarahkan ke WhatsApp Kurio (+62 856-4645-8409). Saya akan membalas ketersediaan slot dan estimasi waktu sesegera mungkin.
              </p>
              <div className="pt-2">
                <GameButton
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setDispatched(false);
                    setBriefMessage("");
                  }}
                >
                  Write Another Inscription
                </GameButton>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className={styles.contactForm}>
              <div className="text-center pb-2 border-b border-[var(--color-border-subtle)] mb-2">
                <div className="text-micro font-display text-[var(--color-accent-gold)] tracking-[0.2em] uppercase font-semibold">
                  COMMISSION INQUIRY FORM
                </div>
                <p className="text-small text-[var(--color-text-secondary)] mt-1">
                  Kirimkan detail ide atau pertanyaan komisi Anda secara langsung.
                </p>
              </div>

              {/* Name & Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-micro font-display text-[var(--color-accent-gold-light)] tracking-widest uppercase mb-1">
                    Your Name / Alias *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Contoh: Alex / Traveler"
                    className="w-full px-3.5 py-2.5 rounded-[var(--radius-subtle)] bg-[#0a0f1d] border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] focus:border-[var(--color-accent-gold)] focus:outline-none text-small"
                  />
                </div>

                <div>
                  <label className="block text-micro font-display text-[var(--color-accent-gold-light)] tracking-widest uppercase mb-1">
                    WhatsApp or Email *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientContact}
                    onChange={(e) => setClientContact(e.target.value)}
                    placeholder="0812xxxx / email@domain.com"
                    className="w-full px-3.5 py-2.5 rounded-[var(--radius-subtle)] bg-[#0a0f1d] border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] focus:border-[var(--color-accent-gold)] focus:outline-none text-small"
                  />
                </div>
              </div>

              {/* Service Category */}
              <div>
                <label className="block text-micro font-display text-[var(--color-accent-gold-light)] tracking-widest uppercase mb-1">
                  Service Category *
                </label>
                <select
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[var(--radius-subtle)] bg-[#0a0f1d] border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] focus:border-[var(--color-accent-gold)] focus:outline-none text-small cursor-pointer"
                >
                  <option value="Character Illustration">Character Illustration (Splash Art / Full-body)</option>
                  <option value="Full Masterpiece">Full Masterpiece (Character + Complex Background)</option>
                  <option value="Mascot & Brand Ecosystem">Mascot & Merchandise Branding</option>
                  <option value="Commercial Graphic Design">Commercial Graphic Design (Posters / Banners)</option>
                  <option value="General Question / Other">Pertanyaan Umum / Kolaborasi Khusus</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-micro font-display text-[var(--color-accent-gold-light)] tracking-widest uppercase mb-1">
                  Project Brief &amp; Concept Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={briefMessage}
                  onChange={(e) => setBriefMessage(e.target.value)}
                  placeholder="Ceritakan tentang karakter, suasana, referensi pose, atau tujuan desain yang Anda inginkan..."
                  className="w-full px-3.5 py-2.5 rounded-[var(--radius-subtle)] bg-[#0a0f1d] border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] focus:border-[var(--color-accent-gold)] focus:outline-none text-small resize-none"
                />
              </div>

              <GameButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-2"
                rightIcon={<span>✦</span>}
              >
                Send Inquiry to WhatsApp Direct
              </GameButton>
            </form>
          )}

          {/* Closing Inscription Note */}
          <div className="mt-8 pt-6 border-t border-[var(--color-border-subtle)] text-center text-micro text-[var(--color-text-muted)] font-display leading-relaxed">
            &ldquo;Every brush stroke is dedicated to bringing imagination to life with clarity and emotion.&rdquo;
            <div className="text-[var(--color-accent-gold)] mt-1 uppercase tracking-widest font-semibold">
              &bull; Cleo Firman Ferdinand (Kurio) &bull;
            </div>
          </div>
        </FantasyFrame>
      </div>

      {/* Footer Navigation CTA */}
      <div className={styles.footerNavigation + " mt-12 text-center flex flex-col items-center gap-4"}>
        <DecorativeDivider motif="star" size="md" useKenneyAsset={true} />

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <GameButton
            variant="secondary"
            size="md"
            onClick={() => onNavigate?.("home")}
          >
            ← Return to Prologue (Home)
          </GameButton>

          <GameButton
            variant="secondary"
            size="md"
            onClick={() => onNavigate?.("gallery")}
          >
            Inspect Visual Codex (Gallery) →
          </GameButton>
        </div>
      </div>
      </div>
    </div>
  );
}
