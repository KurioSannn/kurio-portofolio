import Image from "next/image";

const TOOLS = [
  { name: "Godot", file: "godot-engine-default.svg", field: "Dunia interaktif" },
  { name: "React", file: "react-light.svg", field: "Antarmuka" },
  { name: "TypeScript", file: "typescript-default.svg", field: "Sistem yang andal" },
  { name: "Next.js", file: "next-js-default.svg", field: "Pengalaman web" },
  { name: "Three.js", file: "three-js-light.svg", field: "Eksplorasi 3D" },
  { name: "Tailwind CSS", file: "tailwind-css-default.svg", field: "Sistem visual" },
  { name: "Figma", file: "figma-default.svg", field: "Perancangan" },
  { name: "Blender", file: "blender-default.svg", field: "Bentuk dan ruang" },
];

export function TechStack({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`studio-tools ${compact ? "studio-tools-compact" : ""}`} aria-label="Perangkat dan teknologi">
      {TOOLS.map((tool) => (
        <li key={tool.name}>
          <Image src={`/images/tech/${tool.file}`} alt="" width={28} height={28} />
          <span><strong>{tool.name}</strong>{!compact && <small>{tool.field}</small>}</span>
        </li>
      ))}
    </ul>
  );
}
