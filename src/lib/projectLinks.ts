import { getProjectBySlug } from "@/data/projects";

interface ProjectDestination {
  href: string;
  label: string;
  external: boolean;
}

/** Keep company work internal and send public projects directly to their repository. */
export function getProjectDestination(slug: string): ProjectDestination {
  const internal = { href: `/works/${slug}`, label: "Lihat Detail", external: false };
  if (slug === "arcana-ptpn" || slug === "elibrary-lms") return internal;

  const links = getProjectBySlug(slug)?.externalLinks ?? [];
  const repository = links.find(({ url }) => url.startsWith("https://github.com/"));
  if (repository) return { href: repository.url, label: "Lihat di GitHub", external: true };

  const published = links.find(({ url, label }) =>
    url.startsWith("https://kuriosannn.itch.io/") ||
    label === "Demo Langsung" ||
    url.startsWith("https://www.instagram.com/")
  );
  if (published) {
    return {
      href: published.url,
      label: published.label === "Demo Langsung"
        ? "Buka Demo"
        : published.url.startsWith("https://www.instagram.com/")
          ? "Lihat di Instagram"
          : published.label,
      external: true,
    };
  }

  return internal;
}
