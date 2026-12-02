"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { House, User, Compass, SquaresFour, Images, EnvelopeSimple } from "@phosphor-icons/react";
import { PROJECTS_DATA } from "@/data/projects";
import type { SceneId } from "@/types/scene";

const DESTINATIONS = [
  { id: "home", title: "Beranda", description: "Kurio Studio, ide dan dunia interaktif", Icon: House },
  { id: "profile", title: "Profil", description: "Mengenal Cleo Firman Ferdinand", Icon: User },
  { id: "journey", title: "Perjalanan", description: "Pengalaman dan jejak kreatif", Icon: Compass },
  { id: "works", title: "Karya", description: "Gim, karakter, dan studi kasus", Icon: SquaresFour },
  { id: "gallery", title: "Galeri", description: "Koleksi ilustrasi dan eksplorasi visual", Icon: Images },
  { id: "contact", title: "Kontak", description: "Mulai percakapan dan kolaborasi", Icon: EnvelopeSimple },
] as const;

interface QuickTravelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (scene: SceneId) => void;
}

export function QuickTravel({ open, onOpenChange, onNavigate }: QuickTravelProps) {
  const router = useRouter();
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      if (!shortcut && (event.key !== "/" || typing || event.altKey || event.ctrlKey || event.metaKey)) return;
      if (!open && document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;
      event.preventDefault();
      onOpenChange(!open);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  return (
    <Command.Dialog open={open} onOpenChange={onOpenChange} label="Pencarian cepat Kurio" className="quick-palette" overlayClassName="quick-palette-overlay">
      <div className="quick-palette-heading"><span>Temukan sesuatu</span><span>Esc untuk tutup</span></div>
      <Command.Input autoFocus placeholder="Cari halaman atau karya..." aria-label="Cari halaman atau karya" />
      <Command.List data-lenis-prevent="">
        <Command.Empty>Belum ada hasil. Coba nama karya atau halaman lain.</Command.Empty>
        <Command.Group heading="Jelajahi studio">
          {DESTINATIONS.map(({ id, title, description, Icon }) => (
            <Command.Item key={id} value={title} keywords={[description]} onSelect={() => { onOpenChange(false); onNavigate(id); }}>
              <span className="palette-item-icon"><Icon size={19} aria-hidden="true" /></span>
              <span className="palette-item-copy"><strong>{title}</strong><small>{description}</small></span>
              <span className="palette-item-return"><kbd aria-hidden="true">↵</kbd></span>
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Karya pilihan">
          {PROJECTS_DATA.map((project) => (
            <Command.Item key={project.slug} value={project.title} keywords={[project.category]} onSelect={() => { onOpenChange(false); router.push(`/works/${project.slug}`); }}>
              <span className="palette-item-image"><Image src={project.coverImage} alt="" fill sizes="38px" className="object-cover" /></span>
              <span className="palette-item-copy"><strong>{project.title}</strong><small>{project.category}</small></span>
              <span className="palette-item-return"><kbd aria-hidden="true">↵</kbd></span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
      <div className="quick-palette-footer"><span>↑ ↓ Pilih</span><span>Enter untuk membuka</span><span>⌘ K / Ctrl K</span></div>
    </Command.Dialog>
  );
}
