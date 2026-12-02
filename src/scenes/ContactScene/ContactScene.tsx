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
    label: "WhatsApp Langsung",
    value: "+62 856-4645-8409",
    actionText: "Chat melalui WhatsApp ↗",
    url: "https://wa.me/6285646458409",
    copyValue: "+6285646458409",
  },
  {
    id: "instagram",
    label: "Portofolio Instagram",
    value: "@kurio_sannn",
    actionText: "Buka Instagram ↗",
    url: "https://www.instagram.com/kurio_sannn?igsh=bjh5c2Z0NGV0bzRs",
    copyValue: "@kurio_sannn",
  },
  {
    id: "email",
    label: "Surel Resmi",
    value: "cleopasker@gmail.com",
    actionText: "Kirim Surel ↗",
    url: "mailto:cleopasker@gmail.com",
    copyValue: "cleopasker@gmail.com",
  },
];

export function ContactScene({ isActive, onNavigate }: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copyFeedback, setCopyFeedback] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [serviceCategory, setServiceCategory] = useState("Ilustrasi Karakter");
  const [briefMessage, setBriefMessage] = useState("");
  const [dispatched, setDispatched] = useState(false);

  useEffect(() => {
    if (isActive && containerRef.current) {
      contactAnimation.enter(containerRef.current);
    }
  }, [isActive]);

  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);
  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setCopyFeedback("Kontak berhasil disalin.");
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopyFeedback("Kontak belum dapat disalin. Pilih teks kontak untuk menyalinnya secara manual.");
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDispatched(true);

    const waText = `Halo Kurio! Saya ${clientName} (${clientContact}).\n\nSaya ingin mendiskusikan komisi untuk kategori: *${serviceCategory}*.\n\nRingkasan Proyek:\n${briefMessage}`;
    const waUrl = `https://wa.me/6285646458409?text=${encodeURIComponent(waText)}`;

    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={`${styles.heroCard} ios-glass-elevated`}>
        <SceneTitle
          align="center"
          chapter="05 Hubungi Kurio"
          title="Kirim Pesan ke Kurio"
          subtitle="Punya konsep karakter, proyek gim, atau ide visual? Mari berkolaborasi melalui WhatsApp, Instagram, atau formulir ringkas di bawah."
        />
        <div className={styles.heroActions}>
          <GameButton
            variant="primary"
            size="md"
            onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
          >
            Tulis Pesan ↓
          </GameButton>
          <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("home")}>
            ← Kembali ke Beranda
          </GameButton>
        </div>
      </div>

      <div className={styles.contactContent}>
        <p className="sr-only" role="status">{copyFeedback}</p>
        <div className={styles.channelsGrid}>
          {CONTACT_CHANNELS.map((ch) => (
            <FantasyFrame key={ch.id} className={`${styles.channelFrame} ios-surface-solid ios-card-hover`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[#0066cc]">
                  {ch.label}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(ch.id, ch.copyValue)}
                  className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-900/[0.08] text-[11px] font-semibold text-slate-600 hover:text-[#0066cc] cursor-pointer transition-colors"
                >
                  {copiedId === ch.id ? "Tersalin ✓" : "Salin"}
                </button>
              </div>

              <div className="text-body font-semibold text-[#0b1220] truncate mb-4">
                {ch.value}
              </div>

              <a
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066cc] hover:underline"
              >
                <span>{ch.actionText}</span>
              </a>
            </FantasyFrame>
          ))}
        </div>

        <div id="contact-form" className={styles.formSection}>
          <FantasyFrame glow={true} className="p-6 sm:p-10 max-w-2xl mx-auto ios-surface-solid">
            {dispatched ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0066cc]/10 text-[#0066cc] flex items-center justify-center text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-h2 font-display text-[#0b1220]">
                  Pesan Siap di WhatsApp
                </h3>
                <p className="text-small text-slate-600 max-w-md mx-auto leading-relaxed">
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
                    Tulis Pesan Lain
                  </GameButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className={styles.contactForm}>
                <div className="text-center pb-4 border-b border-slate-900/[0.08] mb-2">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0066cc] mb-2">
                    Formulir Komisi
                  </span>
                  <p className="text-small text-slate-600">
                    Kirimkan detail ide atau pertanyaan komisi Anda langsung ke WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="client-name" className="block text-xs font-semibold text-[#0b1220] mb-1.5">
                      Nama atau Alias *
                    </label>
                    <input
                      id="client-name" name="name" autoComplete="name" type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Contoh: Alex"
                      className={styles.inputField}
                    />
                  </div>

                  <div>
                    <label htmlFor="client-contact" className="block text-xs font-semibold text-[#0b1220] mb-1.5">
                      WhatsApp atau Surel *
                    </label>
                    <input
                      id="client-contact" name="contact" type="text"
                      required
                      value={clientContact}
                      onChange={(e) => setClientContact(e.target.value)}
                      placeholder="0812xxxx atau email@domain.com"
                      className={styles.inputField}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service-category" className="block text-xs font-semibold text-[#0b1220] mb-1.5">
                    Kategori Layanan *
                  </label>
                  <select id="service-category" name="service"
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className={`${styles.inputField} cursor-pointer`}
                  >
                    <option value="Ilustrasi Karakter">Ilustrasi Karakter (Pose Lengkap)</option>
                    <option value="Ilustrasi Penuh">Ilustrasi Penuh (Karakter dan Latar Kompleks)</option>
                    <option value="Maskot dan Merek">Maskot dan Identitas Produk Kreatif</option>
                    <option value="Desain Grafis Komersial">Desain Grafis Komersial (Poster dan Spanduk)</option>
                    <option value="Kolaborasi Khusus">Pertanyaan Umum atau Kolaborasi Khusus</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="project-message" className="block text-xs font-semibold text-[#0b1220] mb-1.5">
                    Ringkasan Proyek dan Konsep *
                  </label>
                  <textarea id="project-message" name="message"
                    rows={4}
                    required
                    value={briefMessage}
                    onChange={(e) => setBriefMessage(e.target.value)}
                    placeholder="Ceritakan tentang karakter, suasana, referensi pose, atau tujuan desain yang Anda inginkan..."
                    className={`${styles.inputField} resize-y`}
                  />
                </div>

                <GameButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-2"
                  rightIcon={<span>→</span>}
                >
                  Siapkan Pesan WhatsApp
                </GameButton>
              </form>
            )}

            <div className="mt-7 pt-5 border-t border-slate-900/[0.08] text-center text-xs text-slate-500 leading-relaxed">
              &ldquo;Setiap goresan dibuat untuk menghadirkan imajinasi dengan kejelasan dan emosi.&rdquo;
              <div className="text-[#0066cc] mt-1 font-semibold">
                Cleo Firman Ferdinand (Kurio)
              </div>
            </div>
          </FantasyFrame>
        </div>

        <div className="mt-12 text-center flex flex-col items-center gap-4">
          <DecorativeDivider size="md" />

          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("home")}>
              ← Kembali ke Beranda
            </GameButton>

            <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("gallery")}>
              Buka Galeri →
            </GameButton>
          </div>
        </div>
      </div>
    </div>
  );
}
