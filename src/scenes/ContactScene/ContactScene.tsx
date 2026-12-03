"use client";

import React, { useRef, useEffect, useState } from "react";
import { GameButton } from "@/components/ui";
import { CREATOR_CONTACT, CV_PATH } from "@/data/creator";
import styles from "./ContactScene.module.css";

const CONTACT_CHANNELS = CREATOR_CONTACT.filter((channel) => channel.id !== "email-studio");

const WORKFLOW_STEPS = [
  { step: "01", title: "Arahan", desc: "Referensi & kebutuhan" },
  { step: "02", title: "Purwarupa", desc: "Sketsa atau alur UI" },
  { step: "03", title: "Produksi", desc: "Kode & visual detail" },
  { step: "04", title: "Serah Terima", desc: "Rilis siap pakai" },
] as const;

export function ContactScene() {
  const [copyFeedback, setCopyFeedback] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [serviceCategory, setServiceCategory] = useState("Pengembangan Web & AI");
  const [briefMessage, setBriefMessage] = useState("");
  const [dispatched, setDispatched] = useState(false);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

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

    const waText = `Halo Kurio! Saya ${clientName} (${clientContact}).\n\nSaya ingin mendiskusikan kolaborasi untuk kategori: *${serviceCategory}*.\n\nRingkasan Proyek:\n${briefMessage}`;
    const waUrl = `https://wa.me/6285646458409?text=${encodeURIComponent(waText)}`;

    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="bento-shell">
      <p className="sr-only" role="status">{copyFeedback}</p>

      <header className="bento-tile bento-strip-header">
        <div className="bento-strip-title-group">
          <h1>Kirim Pesan &amp; Kolaborasi</h1>
          <p className="hidden lg:inline">
            Diskusi proyek web, AI, gim Godot 4, UI/UX, atau komisi ilustrasi langsung via kanal resmi.
          </p>
        </div>
      </header>

      <div className={styles.bentoGrid}>
        <div className={styles.leftCol}>
          <section className="bento-tile p-4" aria-labelledby="contact-channels-title">
            <h2 id="contact-channels-title" className="text-[15px] font-bold text-[var(--color-text-primary)]">
              Kanal Kontak
            </h2>
            <ul className={styles.channelsGrid}>
              {CONTACT_CHANNELS.map((channel) => (
                <li key={channel.id} className={styles.channelRow}>
                  <a
                    href={channel.url}
                    target={channel.url.startsWith("https:") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={styles.channelLink}
                  >
                    <span>{channel.id === "email-cv" ? "Surel" : channel.label}</span>
                    <strong>{channel.value}</strong>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(channel.id, "copyValue" in channel ? channel.copyValue : channel.value)}
                    className={styles.copyButton}
                    aria-label={channel.id === "email-cv" ? "Salin alamat surel" : "Salin " + channel.label}
                  >
                    {copiedId === channel.id ? "Tersalin" : "Salin"}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <article className="bento-tile bento-tile-accent p-4 flex flex-col justify-between gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--color-border-subtle)]">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--color-accent-interactive)]">
                  Status &amp; Alur Kerja
                </span>
                <h2 className="text-[15px] font-bold text-[var(--color-text-primary)] mt-0.5">
                  Siap Menerima Kolaborasi 2026
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[var(--color-google-blue-tint)] border border-[var(--color-google-blue-border)] text-[11px] font-semibold text-[var(--color-accent-interactive)]">
                Magetan (63319) &amp; Surabaya
              </span>
            </div>

            <div className={styles.workflowGrid}>
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-2 rounded-[12px] bg-[var(--color-bg-subpanel)] border border-[var(--color-border-subtle)]"
                >
                  <span className="text-[10px] font-bold text-[var(--color-accent-interactive)]">
                    {item.step}
                  </span>
                  <strong className="block text-[11.5px] font-semibold text-[var(--color-text-primary)] mt-0.5">
                    {item.title}
                  </strong>
                  <span className="block text-[10.5px] text-[var(--color-text-muted)] leading-tight mt-0.5">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
            <a href={CV_PATH} download className="bento-chip-btn bento-chip-btn-primary self-start">
              Unduh CV (PDF)
            </a>
          </article>
        </div>

        <article id="contact-form" className="bento-tile bento-tile-accent p-5 flex flex-col justify-between">
          {dispatched ? (
            <div className="my-auto py-8 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[var(--color-google-blue-tint)] text-[var(--color-accent-interactive)] flex items-center justify-center text-xl font-bold">
                ✓
              </div>
              <h2 className="text-h3 font-display text-[var(--color-text-primary)]">
                Pesan Siap di WhatsApp
              </h2>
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
                  Tulis Pesan Lain
                </GameButton>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className={styles.contactForm}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--color-border-subtle)]">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-accent-interactive)]">
                    Formulir Kolaborasi &amp; Komisi
                  </span>
                  <p className="text-[12px] text-[var(--color-text-secondary)] mt-0.5">
                    Kirimkan detail kebutuhan proyek web, gim Godot, UI/UX, atau ilustrasi langsung ke WhatsApp.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="client-name" className="block text-[11.5px] font-semibold text-[var(--color-text-primary)] mb-1">
                    Nama atau Alias *
                  </label>
                  <input
                    id="client-name"
                    name="name"
                    autoComplete="name"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Contoh: Alex"
                    className={styles.inputField}
                  />
                </div>

                <div>
                  <label htmlFor="client-contact" className="block text-[11.5px] font-semibold text-[var(--color-text-primary)] mb-1">
                    WhatsApp atau Surel *
                  </label>
                  <input
                    id="client-contact"
                    name="contact"
                    type="text"
                    required
                    value={clientContact}
                    onChange={(e) => setClientContact(e.target.value)}
                    placeholder="0812xxxx atau email@domain.com"
                    className={styles.inputField}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service-category" className="block text-[11.5px] font-semibold text-[var(--color-text-primary)] mb-1">
                  Jenis Kolaborasi atau Layanan *
                </label>
                <select
                  id="service-category"
                  name="service"
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  className={`${styles.inputField} cursor-pointer`}
                >
                  <option value="Pengembangan Web & AI">Pengembangan Web &amp; AI</option>
                  <option value="Pengembangan Gim Godot">Pengembangan Gim Godot</option>
                  <option value="Desain UI/UX & Produk">Desain UI/UX &amp; Produk</option>
                  <option value="Ilustrasi Karakter">Ilustrasi Karakter</option>
                  <option value="Identitas Merek & Grafis">Identitas Merek &amp; Grafis</option>
                </select>
              </div>

              <div>
                <label htmlFor="project-message" className="block text-[11.5px] font-semibold text-[var(--color-text-primary)] mb-1">
                  Ringkasan Proyek dan Konsep *
                </label>
                <textarea
                  id="project-message"
                  name="message"
                  rows={4}
                  required
                  value={briefMessage}
                  onChange={(e) => setBriefMessage(e.target.value)}
                  placeholder="Ceritakan tentang sistem aplikasi, konsep gim, antarmuka, atau ilustrasi yang Anda inginkan..."
                  className={`${styles.inputField} resize-none`}
                />
              </div>

              <GameButton
                type="submit"
                variant="primary"
                size="md"
                className="w-full mt-auto"
                rightIcon={<span>→</span>}
              >
                Siapkan Pesan WhatsApp
              </GameButton>
            </form>
          )}
        </article>
      </div>
    </div>
  );
}
