"use client";

import { useEffect } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { PROJECTS_DATA } from "@/data/projects";
import type { SceneId } from "@/types/scene";

const DESTINATIONS: { id: SceneId; title: string; description: string; keywords: string[] }[] = [
  { id: "home", title: "Peta Dunia", description: "Kembali menjelajah", keywords: ["home", "map", "world"] },
  { id: "profile", title: "Profil Kurio", description: "Rumah Kurio", keywords: ["profile", "about", "rumah"] },
  { id: "journey", title: "Pengalaman", description: "Balai Jejak", keywords: ["journey", "experience", "karier"] },
  { id: "works", title: "Karya dan Proyek", description: "Arsip Karya", keywords: ["works", "project", "game"] },
  { id: "gallery", title: "Galeri Ilustrasi", description: "Paviliun Galeri", keywords: ["gallery", "art", "gambar"] },
  { id: "contact", title: "Kontak", description: "Observatorium Pesan", keywords: ["contact", "hubungi", "email"] },
];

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
      const typing = target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      if (!shortcut && (event.key !== "/" || typing || event.altKey || event.ctrlKey || event.metaKey)) return;
      if (!open && document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      event.preventDefault();
      onOpenChange(!open);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const navigate = (scene: SceneId) => {
    onOpenChange(false);
    onNavigate(scene);
  };

  return (
    <Command.Dialog open={open} onOpenChange={onOpenChange} label="Cari isi portofolio"
      className="quick-palette" overlayClassName="quick-palette-overlay">
      <div className="quick-palette-heading">JALUR CEPAT <span>ESC UNTUK TUTUP</span></div>
      <Command.Input autoFocus placeholder="Cari tempat atau karya..." aria-label="Cari tempat atau karya" />
      <Command.List>
        <Command.Empty>Tidak ada hasil. Coba cari nama area atau karya.</Command.Empty>
        <Command.Group heading="Jelajahi dunia">
          {DESTINATIONS.map((item) => (
            <Command.Item key={item.id} value={`${item.title} ${item.description}`} keywords={item.keywords}
              onSelect={() => navigate(item.id)}>
              <span><strong>{item.title}</strong><small>{item.description}</small></span><span aria-hidden="true">↗</span>
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Proyek">
          {PROJECTS_DATA.map((project) => (
            <Command.Item key={project.slug} value={project.title} keywords={[project.category, project.categoryTag]}
              onSelect={() => { onOpenChange(false); router.push(`/works/${project.slug}`); }}>
              <span><strong>{project.title}</strong><small>{project.category}</small></span><span aria-hidden="true">↗</span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
      <div className="quick-palette-footer">↑ ↓ pilih <span>ENTER buka</span><span>Ctrl/⌘ K atau /</span></div>
    </Command.Dialog>
  );
}
