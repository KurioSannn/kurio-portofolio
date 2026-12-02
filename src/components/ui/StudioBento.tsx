"use client";

import Image from "next/image";
import { Code, GameController, PaintBrush, MapPin, Sparkle } from "@phosphor-icons/react";
import { TechStack } from "./TechStack";
import type { SceneId } from "@/types/scene";

export function StudioBento({ onNavigate }: { onNavigate?: (scene: SceneId) => void }) {
  return (
    <section id="studio-bento" className="studio-bento" aria-label="Di balik Kurio Studio">
      <article className="studio-bento-focus ios-glass">
        <div className="studio-eyebrow"><Sparkle size={16} aria-hidden="true" /> Di balik layar</div>
        <h2>Satu rasa ingin tahu.<br /><span>Banyak cara berkarya.</span></h2>
        <p>Merangkai kode, gambar, dan cerita menjadi pengalaman yang terasa hidup.</p>
        <div className="studio-disciplines">
          <span><GameController size={20} aria-hidden="true" /> Pengembangan gim</span>
          <span><PaintBrush size={20} aria-hidden="true" /> Ilustrasi karakter</span>
          <span><Code size={20} aria-hidden="true" /> Web interaktif</span>
        </div>
      </article>
      <article className="studio-bento-person ios-glass">
        <div className="studio-person-avatar">
          <Image src="/images/kurio/PORTO.webp" alt="Cleo Firman Ferdinand" fill sizes="90px" className="object-contain" />
        </div>
        <div className="studio-eyebrow">Kreator independen</div>
        <h3>Cleo Firman<br />Ferdinand.</h3>
        <p><MapPin size={15} aria-hidden="true" /> Berkarya dari Indonesia</p>
        <button type="button" className="studio-text-button" onClick={() => onNavigate?.("profile")}>Mengenal Kurio</button>
      </article>
      <article className="studio-bento-tools ios-glass">
        <div className="studio-section-heading">
          <div><span className="studio-eyebrow">Perangkat kreatif</span><h3>Ide bertemu teknologi.</h3></div>
          <p>Dari sketsa pertama hingga interaksi terakhir.</p>
        </div>
        <TechStack />
      </article>
    </section>
  );
}
