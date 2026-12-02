"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { SceneProps } from "@/types/scene";
import {
  SceneTitle,
  FantasyFrame,
  GameButton,
  DecorativeDivider,
  EventModal,
} from "@/components/ui";
import { profileAnimation } from "./animation";
import { TechStack } from "@/components/ui/TechStack";
import styles from "./ProfileScene.module.css";

export function ProfileScene({ isActive, onNavigate }: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (isActive && containerRef.current) {
      profileAnimation.enter(containerRef.current);
    }
  }, [isActive]);

  return (
    <div ref={containerRef} className={styles.container}>
      <SceneTitle
        align="left"
        chapter="01 Profil Kreator"
        title="Mengenal Kreator"
        subtitle="Cleo Firman Ferdinand merancang gim, karakter, dan dunia visual tempat kode dan ilustrasi berpadu."
      />

      <div className={styles.profileLayout}>
        <div data-animate="profile-card" className={styles.portraitShell}>
          <FantasyFrame glow={true} className={`${styles.portraitCard} p-6 sm:p-7 ios-surface-solid`}>
            <div className="w-full flex items-center justify-between pb-3 border-b border-slate-900/[0.08]">
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0066cc]">
                Kurio Studio
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                Indonesia
              </span>
            </div>

            <div className="relative w-full max-w-[280px] h-[340px] my-5 rounded-[22px] overflow-hidden border border-slate-900/[0.08] shadow-[0_16px_36px_-12px_rgba(15,35,85,0.14)] group bg-slate-50">
              <Image
                src="/images/kurio/PORTO.webp"
                alt="Potret Cleo Firman Ferdinand"
                width={280}
                height={320}
                className="w-full h-full object-contain object-center"
                loading="eager"
              />

            </div>

            <h3 className="text-h2 font-display text-[#0b1220]">
              Cleo Firman Ferdinand
            </h3>
            <p className="text-small font-semibold text-[#0066cc] mt-1">
              Pengembang Gim dan Ilustrator
            </p>

            <div className="w-full mt-5 pt-4 border-t border-slate-900/[0.08] space-y-2.5 text-small text-left">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Studio</span>
                <span className="text-[#0b1220] font-semibold">Kurio Studio</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Fokus</span>
                <span className="text-[#0b1220] font-semibold">Gim dan Seni Visual</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Proyek Aktif</span>
                <span className="text-[#0066cc] font-semibold">Destiny Realms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Lokasi</span>
                <span className="text-slate-700 font-medium">Indonesia</span>
              </div>
            </div>

            <div className="w-full grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-slate-900/[0.08]">
              <a
                href="https://www.instagram.com/kurio_sannn?igsh=bjh5c2Z0NGV0bzRs"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-2 rounded-xl bg-slate-100/90 hover:bg-[#0066cc]/10 border border-slate-900/[0.07] hover:border-[#0066cc]/30 text-xs font-semibold text-slate-700 hover:text-[#0066cc] text-center transition-colors"
                title="Instagram @kurio_sannn"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/6285646458409"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-2 rounded-xl bg-slate-100/90 hover:bg-[#0066cc]/10 border border-slate-900/[0.07] hover:border-[#0066cc]/30 text-xs font-semibold text-slate-700 hover:text-[#0066cc] text-center transition-colors"
                title="WhatsApp Langsung"
              >
                WhatsApp
              </a>
              <a
                href="mailto:cleopasker@gmail.com"
                className="py-2 px-2 rounded-xl bg-slate-100/90 hover:bg-[#0066cc]/10 border border-slate-900/[0.07] hover:border-[#0066cc]/30 text-xs font-semibold text-slate-700 hover:text-[#0066cc] text-center transition-colors"
                title="Kirim Surel"
              >
                Email
              </a>
            </div>

            <div className="w-full space-y-2.5 mt-5">
              <GameButton
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setModalOpen(true)}
                rightIcon={<span>→</span>}
              >
                Alur Komisi
              </GameButton>

              <GameButton
                variant="secondary"
                size="md"
                className="w-full"
                onClick={() => onNavigate?.("works")}
              >
                Jelajahi Semua Karya
              </GameButton>
            </div>
          </FantasyFrame>
        </div>

        <div className={styles.detailsPanel}>
          <FantasyFrame className="p-6 sm:p-8 ios-surface-solid"><div className="studio-section-heading"><div><span className="studio-eyebrow">Perangkat kreatif</span><h3>Dari ide menjadi pengalaman.</h3></div></div><TechStack compact /></FantasyFrame>
          <div data-animate="profile-card">
            <FantasyFrame className="p-6 sm:p-8 ios-surface-solid">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0066cc]">
                  Latar Belakang
                </span>
                <span className="text-xs font-medium text-slate-500">Arahan Kreatif</span>
              </div>

              <h4 className="text-h2 font-display text-[#0b1220] mb-3">
                &ldquo;Membangun dunia yang bisa dijelajahi&rdquo;
              </h4>

              <p className="text-body text-slate-600 leading-relaxed mb-4">
                Saya <strong className="text-[#0b1220]">Cleo Firman Ferdinand (Kurio)</strong>. Saya menggabungkan pengembangan gim, ilustrasi karakter, dan desain visual untuk membangun pengalaman yang punya cerita dan karakter yang kuat.
              </p>

              <p className="text-body text-slate-600 leading-relaxed">
                <em>Destiny Realms</em> adalah salah satu proyek gim yang saya kembangkan di Godot. Di luar gim, saya juga memproduksi ilustrasi karakter anime, identitas visual merek, dan karya desain komersial.
              </p>

              <div className="mt-5 pt-4 border-t border-slate-900/[0.08] flex flex-wrap gap-2">
                {[
                  "Desain Karakter",
                  "Pengembangan Gim",
                  "Identitas Merek",
                  "Visual Utama Anime",
                  "Desain Komersial",
                ].map((tag) => (
                  <span key={tag} className={styles.sparkleTag}>
                    {tag}
                  </span>
                ))}
              </div>
            </FantasyFrame>
          </div>

          <div data-animate="profile-card">
            <FantasyFrame className="p-6 sm:p-8 ios-surface-solid">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0066cc]">
                  Keahlian Utama
                </span>
                <span className="text-xs font-medium text-slate-500">3 Pilar</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-[18px] bg-[#f8fbff] border border-slate-900/[0.07] hover:border-[#0066cc]/30 transition-colors">
                  <h5 className="text-small font-semibold text-[#0066cc] mb-2.5">
                    Ilustrasi
                  </h5>
                  <ul className="text-small text-slate-600 space-y-1.5 leading-relaxed">
                    <li>Ilustrasi Karakter Penuh</li>
                    <li>Pose Dinamis dan Anatomi</li>
                    <li>Pencahayaan Dramatis</li>
                    <li>Gaya Anime Ekspresif</li>
                  </ul>
                </div>

                <div className="p-4 rounded-[18px] bg-[#f8fbff] border border-slate-900/[0.07] hover:border-[#0066cc]/30 transition-colors">
                  <h5 className="text-small font-semibold text-[#0066cc] mb-2.5">
                    Desain Grafis
                  </h5>
                  <ul className="text-small text-slate-600 space-y-1.5 leading-relaxed">
                    <li>Identitas Merek dan Logo</li>
                    <li>Poster Acara dan Spanduk</li>
                    <li>Komposisi Tipografi</li>
                    <li>Aset Produk Kreatif</li>
                  </ul>
                </div>

                <div className="p-4 rounded-[18px] bg-[#f8fbff] border border-slate-900/[0.07] hover:border-[#0066cc]/30 transition-colors">
                  <h5 className="text-small font-semibold text-[#0066cc] mb-2.5">
                    Perangkat Digital
                  </h5>
                  <ul className="text-small text-slate-600 space-y-1.5 leading-relaxed">
                    <li>Ibis Paint X</li>
                    <li>Clip Studio Paint</li>
                    <li>Adobe Photoshop</li>
                    <li>Godot 4 dan GDScript</li>
                  </ul>
                </div>
              </div>
            </FantasyFrame>
          </div>

          <div data-animate="profile-card">
            <FantasyFrame className="p-6 sm:p-8 ios-surface-solid">
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0066cc]">
                  Karya Pilihan
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate?.("works")}
                  className="text-xs font-semibold text-[#0066cc] hover:text-[#0b1220] transition-colors cursor-pointer"
                >
                  Buka Karya →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate?.("works")}
                  className="group text-left rounded-[18px] overflow-hidden border border-slate-900/[0.08] hover:border-[#0066cc]/35 transition-all cursor-pointer bg-white"
                >
                  <div className="h-44 overflow-hidden bg-slate-100">
                    <Image
                      src="/images/kurio/takashi.webp"
                      alt="Karya karakter Takashi"
                      width={380}
                      height={180}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5">
                    <div className="text-[11px] text-[#0066cc] font-semibold uppercase tracking-wide">
                      Seni Karakter
                    </div>
                    <div className="text-small font-semibold text-[#0b1220] mt-0.5">
                      Takashi
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate?.("works")}
                  className="group text-left rounded-[18px] overflow-hidden border border-slate-900/[0.08] hover:border-[#0066cc]/35 transition-all cursor-pointer bg-white"
                >
                  <div className="h-44 overflow-hidden bg-slate-100">
                    <Image
                      src="/images/kurio/unmei.webp"
                      alt="Ilustrasi penuh Unmei"
                      width={380}
                      height={180}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5">
                    <div className="text-[11px] text-[#0066cc] font-semibold uppercase tracking-wide">
                      Ilustrasi Penuh
                    </div>
                    <div className="text-small font-semibold text-[#0b1220] mt-0.5">
                      Unmei
                    </div>
                  </div>
                </button>
              </div>
            </FantasyFrame>
          </div>
        </div>
      </div>

      <DecorativeDivider size="lg" className="mt-10" />

      <EventModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        category="Panduan Komisi"
        title="Ketentuan dan Alur Komisi"
        subtitle="Cleo Firman Ferdinand (Kurio) Studio"
        confirmText="Hubungi melalui WhatsApp"
        onConfirm={() => {
          window.open("https://wa.me/6285646458409", "_blank");
          setModalOpen(false);
        }}
      >
        <div className="space-y-4 text-small text-slate-600 leading-relaxed">
          <div className="p-4 rounded-[18px] bg-[#f8fbff] border border-slate-900/[0.08]">
            <h5 className="font-semibold text-[#0066cc] text-small mb-2">
              Tahapan Produksi
            </h5>
            <ol className="list-decimal list-inside space-y-1.5 text-small text-[#0b1220]">
              <li><strong>Arahan dan Konsep:</strong> Penyerahan referensi karakter, pose, dan suasana.</li>
              <li><strong>Sketsa Kasar:</strong> 1 sampai 2 opsi sketsa untuk validasi komposisi.</li>
              <li><strong>Garis dan Warna Dasar:</strong> Pengecekan palet warna sebelum penyelesaian akhir.</li>
              <li><strong>Penyelesaian Akhir:</strong> Penyerahan berkas resolusi tinggi (PNG, JPG, PSD).</li>
            </ol>
          </div>

          <div>
            <h5 className="font-semibold text-[#0b1220] text-small mb-1">
              Saluran Kontak Langsung
            </h5>
            <p>
              Hubungi langsung melalui <strong className="text-[#0b1220]">WhatsApp (+62 856-4645-8409)</strong> atau kirim pesan ke <strong className="text-[#0b1220]">Instagram @kurio_sannn</strong> untuk mengecek ketersediaan slot.
            </p>
          </div>
        </div>
      </EventModal>
    </div>
  );
}
