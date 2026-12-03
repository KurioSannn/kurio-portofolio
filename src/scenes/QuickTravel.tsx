"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import {
  House,
  User,
  Compass,
  SquaresFour,
  Images,
  EnvelopeSimple,
  Sparkle,
  SlidersHorizontal,
} from "@phosphor-icons/react";
import { PROJECTS_DATA } from "@/data/projects";
import { getProjectDestination } from "@/lib/projectLinks";
import { useExperienceStore, useHydratedStore } from "@/stores";
import { THEME_OPTIONS } from "@/components/ui/ThemeSwitcher";
import { DEFAULT_THEME, THEME_MODES, type SceneId } from "@/types/scene";

const DESTINATIONS = [
  { id: "home", title: "Beranda", description: "Kurio Studio, ide dan dunia interaktif", Icon: House },
  { id: "profile", title: "Profil", description: "Mengenal Cleo Firman Ferdinand", Icon: User },
  { id: "journey", title: "Perjalanan", description: "Pengalaman dan jejak kreatif", Icon: Compass },
  { id: "works", title: "Karya", description: `${PROJECTS_DATA.length} Karya, dari gim hingga studi kasus`, Icon: SquaresFour },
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
  const theme = useHydratedStore((s) => s.theme, DEFAULT_THEME);
  const setTheme = useExperienceStore((s) => s.setTheme);
  const openAssistant = useExperienceStore((s) => s.openAssistant);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const setReducedMotion = useExperienceStore((s) => s.setReducedMotion);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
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
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label="Pencarian cepat Kurio"
      className="quick-palette"
      overlayClassName="quick-palette-overlay"
    >
      <div className="quick-palette-heading">
        <span>Temukan sesuatu</span>
        <span>Esc untuk tutup</span>
      </div>
      <Command.Input autoFocus placeholder="Cari halaman, karya, atau tema..." aria-label="Cari halaman, karya, atau tema" />
      <Command.List data-lenis-prevent="">
        <Command.Empty>Belum ada hasil. Coba nama karya atau halaman lain.</Command.Empty>

        <Command.Group heading="Tema" className="palette-theme-group">
          {THEME_MODES.map((mode) => {
            const { label, Icon } = THEME_OPTIONS[mode];
            const active = theme === mode;
            return (
              <Command.Item
                key={mode}
                value={label}
                keywords={["tema", "theme", mode, ...(mode === "kosmik" ? ["gelap", "dark"] : ["light", "terang"])]}
                data-theme-option={mode}
                aria-current={active ? "true" : undefined}
                aria-label={label}
                title={label}
                onSelect={() => {
                  setTheme(mode);
                  onOpenChange(false);
                }}
              >
                <Icon size={19} weight={active ? "fill" : "bold"} aria-hidden="true" />
              </Command.Item>
            );
          })}
        </Command.Group>

        <Command.Group heading="Aksi cepat">
          <Command.Item
            value="Tanya Asisten Kurio"
            keywords={["asisten", "kurio", "tanya", "maskot", "bantuan"]}
            onSelect={() => {
              onOpenChange(false);
              openAssistant();
            }}
          >
            <span className="palette-item-icon">
              <Sparkle size={19} aria-hidden="true" />
            </span>
            <span className="palette-item-copy">
              <strong>Tanya Asisten Kurio</strong>
              <small>Buka dialog interaktif tentang karya dan stack teknologi</small>
            </span>
            <span className="palette-item-return">
              <kbd aria-hidden="true">↵</kbd>
            </span>
          </Command.Item>

          <Command.Item
            value={reducedMotion ? "Aktifkan Animasi Penuh" : "Aktifkan Gerak Minimal"}
            keywords={["motion", "animasi", "gerak", "minimal", "reduced", "penuh"]}
            onSelect={() => {
              setReducedMotion(!reducedMotion);
              onOpenChange(false);
            }}
          >
            <span className="palette-item-icon">
              <SlidersHorizontal size={19} aria-hidden="true" />
            </span>
            <span className="palette-item-copy">
              <strong>{reducedMotion ? "Aktifkan Animasi Penuh" : "Aktifkan Gerak Minimal"}</strong>
              <small>
                {reducedMotion
                  ? "Kembalikan animasi orbit 3D dan transisi panggung penuh"
                  : "Kurangi gerak animasi demi kenyamanan dan fokus baca"}
              </small>
            </span>
            <span className="palette-item-return">
              <kbd aria-hidden="true">↵</kbd>
            </span>
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Jelajahi studio">
          {DESTINATIONS.map(({ id, title, description, Icon }) => (
            <Command.Item
              key={id}
              value={title}
              keywords={[description]}
              onSelect={() => {
                onOpenChange(false);
                onNavigate(id);
              }}
            >
              <span className="palette-item-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="palette-item-copy">
                <strong>{title}</strong>
                <small>{description}</small>
              </span>
              <span className="palette-item-return">
                <kbd aria-hidden="true">↵</kbd>
              </span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading={`${PROJECTS_DATA.length} Karya`}>
          {PROJECTS_DATA.map((project) => (
            <Command.Item
              key={project.slug}
              value={project.title}
              keywords={[project.slug, project.category, project.subtitle, ...project.technologies]}
              onSelect={() => {
                onOpenChange(false);
                const destination = getProjectDestination(project.slug);
                if (destination.external) window.location.assign(destination.href);
                else router.push(destination.href);
              }}
            >
              <span className="palette-item-image">
                <Image
                  src={project.coverImage}
                  alt=""
                  fill
                  unoptimized={project.coverImage.endsWith(".svg")}
                  sizes="38px"
                  className="object-cover"
                />
              </span>
              <span className="palette-item-copy">
                <strong>{project.title}</strong>
                <small>{project.category}</small>
              </span>
              <span className="palette-item-return">
                <kbd aria-hidden="true">↵</kbd>
              </span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
      <div className="quick-palette-footer">
        <span>↑ ↓ Pilih</span>
        <span>Enter untuk membuka</span>
        <span>⌘ K / Ctrl K</span>
      </div>
    </Command.Dialog>
  );
}
