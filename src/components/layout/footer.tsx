import { Mail, Phone, Instagram, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "../../components/sections/reveal";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-dark text-light overflow-hidden" id="contact">
      {/* Premium Border Top Gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Subtle Background Glows */}
      <div className="absolute w-[300px] h-[300px] bg-primary/10 rounded-full blur-3xl -bottom-32 -left-32 pointer-events-none" />
      <div className="absolute w-[300px] h-[300px] bg-orange-500/10 rounded-full blur-3xl -bottom-32 -right-32 pointer-events-none" />

      <Reveal>
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pb-16 border-b border-white/10">
            {/* COLUMN 1: BRANDING & SOCIALS */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white via-orange-100 to-pink-200 bg-clip-text text-transparent">
                  Cleo Firman Ferdinand
                </h3>
                <p className="text-sm font-medium text-light/50 mt-1.5 uppercase tracking-wider">
                  Illustrator & Graphic Designer
                </p>
              </div>
              <p className="text-sm text-light/70 max-w-sm leading-relaxed">
                Menghidupkan ide karakter dan desain visual kamu dengan kualitas karya premium, bersih, dan pengerjaan profesional.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <motion.a
                  href="https://www.instagram.com/kurio_sannn?igsh=bjh5c2Z0NGV0bzRs"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/5 border border-white/10 hover:bg-gradient-to-tr hover:from-primary hover:to-orange-500 hover:border-transparent text-light hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </motion.a>
                <motion.a
                  href="mailto:cleopasker@gmail.com"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.955 }}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/5 border border-white/10 hover:bg-gradient-to-tr hover:from-primary hover:to-orange-500 hover:border-transparent text-light hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer"
                  aria-label="Email"
                >
                  <Mail size={18} />
                </motion.a>
                <motion.a
                  href="https://wa.me/6285646458409"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/5 border border-white/10 hover:bg-gradient-to-tr hover:from-primary hover:to-orange-500 hover:border-transparent text-light hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer"
                  aria-label="WhatsApp"
                >
                  <Phone size={18} />
                </motion.a>
              </div>
            </div>

            {/* COLUMN 2: QUICK NAVIGATION */}
            <div className="space-y-6 md:pl-10">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                  [ Navigation ]
                </h4>
              </div>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-3">
                <li>
                  <a
                    href="#hero"
                    className="text-sm text-light/75 hover:text-primary transition duration-300 flex items-center gap-1.5"
                  >
                    <span className="h-1 w-1 rounded-full bg-white/20" /> Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-sm text-light/75 hover:text-primary transition duration-300 flex items-center gap-1.5"
                  >
                    <span className="h-1 w-1 rounded-full bg-white/20" /> About
                  </a>
                </li>
                <li>
                  <a
                    href="#commission"
                    className="text-sm text-light/75 hover:text-primary transition duration-300 flex items-center gap-1.5"
                  >
                    <span className="h-1 w-1 rounded-full bg-white/20" /> Commission
                  </a>
                </li>
                <li>
                  <a
                    href="#portfolio"
                    className="text-sm text-light/75 hover:text-primary transition duration-300 flex items-center gap-1.5"
                  >
                    <span className="h-1 w-1 rounded-full bg-white/20" /> Portfolio
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="text-sm text-light/75 hover:text-primary transition duration-300 flex items-center gap-1.5"
                  >
                    <span className="h-1 w-1 rounded-full bg-white/20" /> Project
                  </a>
                </li>
              </ul>
            </div>

            {/* COLUMN 3: CONTACT & INTERACTION */}
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                  [ Get In Touch ]
                </h4>
              </div>
              <p className="text-sm text-light/70 leading-relaxed">
                Hubungi saya kapan saja untuk berdiskusi tentang tipe commission, ketersediaan slot, atau kerja sama khusus visual branding.
              </p>
              <div className="space-y-3.5 pt-1">
                <a
                  href="mailto:cleopasker@gmail.com"
                  className="flex items-center gap-3 text-sm text-light/85 hover:text-primary transition group duration-300"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/30 transition-all duration-300">
                    <Mail size={16} className="text-light group-hover:text-primary transition duration-300" />
                  </span>
                  cleopasker@gmail.com
                </a>
                <a
                  href="https://wa.me/6285646458409"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-light/85 hover:text-primary transition group duration-300"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/30 transition-all duration-300">
                    <Phone size={16} className="text-light group-hover:text-primary transition duration-300" />
                  </span>
                  +62 856-4645-8409
                </a>
              </div>
            </div>
          </div>

          {/* FOOTER BOTTOM */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-xs text-light/40 text-center sm:text-left">
              © {currentYear} Cleo Firman Ferdinand (Kurio). All rights reserved.
            </p>

            {/* Premium Scroll To Top Button */}
            <motion.button
              type="button"
              onClick={handleScrollToTop}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-light/75 hover:bg-white hover:text-dark hover:border-white transition-all duration-300 shadow-md cursor-pointer"
              aria-label="Kembali ke atas"
            >
              Back to Top
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition duration-300" />
            </motion.button>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
