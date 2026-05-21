import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "../../components/sections/reveal";
import designImage from "../../assets/design.webp";
import kurioImage from "../../assets/kurioSannn.webp";
import nusatalesImage from "../../assets/nusatales.webp";
import donyardImage from "../../assets/donyard.webp";
import myupnImage from "../../assets/myupn.webp";
import grinbudsImage from "../../assets/grinbuds.webp";

type ProjectItem = {
  title: string;
  description: string;
  image: string;
  href: string;
  tag: string;
  isComingSoon?: boolean;
};

const projects: ProjectItem[] = [
  {
    title: "NusaTales",
    description:
      "Platform digital untuk mendukung animator dan kreator lokal Indonesia melalui storytelling, animasi, budaya Nusantara, gamifikasi, reels, peta interaktif, dan eksplorasi monetisasi kreator.",
    image: nusatalesImage,
    href: "https://nusatales.isslab.web.id/",
    tag: "UI/UX Platform",
  },
  {
    title: "Donyar",
    description:
      "Website project digital dengan tampilan modern dan pengalaman pengguna yang ringan untuk diakses.",
    image: donyardImage,
    href: "https://donyar.vercel.app/",
    tag: "Website",
  },
  {
    title: "MyUPN Survey",
    description:
      "Website survey untuk kebutuhan pengumpulan data dan pengalaman pengisian form yang lebih rapi.",
    image: myupnImage,
    href: "https://myupn-survey.vercel.app/",
    tag: "Survey Web",
  },
  {
    title: "GrinBuds",
    description:
      "Platform edukatif untuk anak-anak disleksia dengan pendekatan visual yang lebih ramah dan mudah dipahami.",
    image: grinbudsImage,
    href: "https://grinbuds2.vercel.app/",
    tag: "Education",
  },
  {
    title: "Rumah Aditya",
    description:
      "Website rumah untuk Om Aditya yang menampilkan informasi properti secara sederhana dan jelas.",
    image: kurioImage,
    href: "https://rumah-aditya.vercel.app/",
    tag: "Property Web",
  },
  {
    title: "Coming Soon",
    description:
      "Project baru sedang disiapkan. Nantikan update berikutnya di portfolio ini.",
    image: designImage,
    href: "#projects",
    tag: "Next Project",
    isComingSoon: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-light py-28">
      <Reveal>
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="mb-2 text-sm font-medium text-dark/30">
                [ Project ]
              </h3>
              <h2 className="text-3xl font-bold text-dark md:text-6xl">
                My Project
              </h2>
            </div>
            <p className="max-w-xl text-dark/70">
              Klik projek untuk langsung menuju halaman projectnya.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.a
                key={project.title}
                href={project.href}
                target={!project.isComingSoon && project.href.startsWith("http") ? "_blank" : undefined}
                rel={!project.isComingSoon && project.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="gradient-border group block h-full overflow-hidden rounded-2xl shadow-xl shadow-orange-900/10 transition hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-900/20"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[1.35rem] bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/75 via-dark/10 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      {project.tag}
                    </span>
                    {project.isComingSoon && (
                      <div className="absolute inset-0 flex items-center justify-center bg-dark/45 backdrop-blur-[2px]">
                        <span className="rounded-full bg-gradient-to-r from-primary to-pink-400 px-5 py-2 text-sm font-bold uppercase tracking-wide text-white shadow-xl">
                          Coming Soon
                        </span>
                      </div>
                    )}
                    <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-primary shadow-lg transition group-hover:bg-primary group-hover:text-white">
                      <ExternalLink size={18} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-bold text-dark">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-dark/65">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
