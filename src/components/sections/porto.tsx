import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Images, X } from "lucide-react";
import { galeriData } from "../../data/galeri";
import type { GaleriItem, CategoryType, DesignSubcategory } from "../../data/galeri";

export default function PortfolioMarquee() {
  const artworks = galeriData;

  const looped = useMemo(() => [...artworks, ...artworks], [artworks]);

  const [activeItem, setActiveItem] = useState<GaleriItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | "all">("all");
  const [selectedSubcategory, setSelectedSubcategory] = useState<DesignSubcategory | "all">("all");

  // Filtered artworks for Modal Grid View
  const filteredArtworks = useMemo(() => {
    return artworks.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (
        selectedCategory === "design" &&
        selectedSubcategory !== "all" &&
        item.subcategory !== selectedSubcategory
      ) {
        return false;
      }
      return true;
    });
  }, [artworks, selectedCategory, selectedSubcategory]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveItem(null);
        setShowAll(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section className="py-8 bg-light overflow-hidden relative" id="portfolio">
      {/* HEADER */}
      <div className="max-w-6xl mx-auto px-6 mb-16 text-center">
        <h3 className="text-sm font-medium text-dark/25 mb-2">
          [ Portofolio ]
        </h3>
        <h2 className="text-3xl text-dark md:text-6xl font-bold">
          Showcase Portfolio
        </h2>
        <p className="text-dark/70 mt-3">
          Selected artworks & recent projects
        </p>
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary via-pink-400 to-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-400/30 transition hover:scale-105 cursor-pointer"
          aria-label="Lihat semua portfolio"
        >
          <Images size={18} />
          Lihat Semua
        </button>
      </div>

      {/* FADE LEFT */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-light to-transparent z-20 pointer-events-none" />

      {/* FADE RIGHT */}
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-light to-transparent z-20 pointer-events-none" />

      {/* MARQUEE */}
      <div className="flex gap-6 overflow-visible">
        <div className="marquee flex gap-10 w-max">
          {looped.map((item, i) => (
            <motion.div
              key={i}
              onClick={() => setActiveItem(item)}
              whileHover={{
                y: -12,
                scale: 1.05,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="
                relative
                w-[260px] h-[360px]
                rounded-2xl
                flex-shrink-0
                cursor-pointer
                shadow-lg
                shadow-dark/20
              "
            >
              {/* GRADIENT BORDER */}
              <div
                className="
                absolute inset-0
                rounded-2xl
                p-[2px]
                bg-gradient-to-r
                from-orange-400
                via-pink-400
                to-orange-400
                bg-[length:200%_200%]
                animate-borderFlow
                transition-all duration-500
                group-hover:shadow-2xl
              "
              >
                <div className="w-full h-full rounded-2xl overflow-hidden bg-white">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="group relative w-full h-full object-cover transition duration-700 hover:scale-105 group-hover:brightness-110 group-hover:contrast-105"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FULLSCREEN PREVIEW */}
      <AnimatePresence>
        {activeItem !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-[60] p-4"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[90vh] max-w-[95vw] md:max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[70vh] md:max-h-[75vh] w-full object-contain mx-auto"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-16 text-white flex flex-col justify-end">
                <h3 className="text-xl md:text-2xl font-bold tracking-tight">{activeItem.title}</h3>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/25 border border-primary/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-200 backdrop-blur-md">
                    {activeItem.category}
                  </span>
                  {activeItem.subcategory && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-200 backdrop-blur-md">
                      {activeItem.subcategory}
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/25 text-white hover:bg-white hover:text-dark backdrop-blur-md transition shadow-md cursor-pointer"
                aria-label="Tutup preview"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ALL PORTFOLIO MODAL */}
      <AnimatePresence>
        {showAll && (
          <motion.div
            className="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAll(false)}
          >
            <motion.div
              className="relative mx-auto my-8 max-w-6xl rounded-3xl border border-white/30 bg-light p-5 shadow-2xl md:p-8"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-medium text-dark/40">
                    [ All Portfolio ]
                  </h3>
                  <h2 className="text-2xl font-bold text-dark md:text-4xl">
                    Semua Artwork
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAll(false)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-dark/10 bg-white text-dark shadow-md transition hover:bg-primary hover:text-white cursor-pointer"
                  aria-label="Tutup portfolio"
                >
                  <X size={20} />
                </button>
              </div>

              {/* CATEGORY TABS */}
              <div className="mb-6 flex flex-wrap gap-2 border-b border-dark/10 pb-4">
                {(["all", "ilustrasi", "design", "uiux"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedSubcategory("all");
                    }}
                    className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-gradient-to-r from-primary via-pink-500 to-orange-500 text-white shadow-md shadow-orange-500/20"
                        : "bg-white text-dark/70 hover:bg-dark/5 hover:text-dark border border-dark/10"
                    }`}
                  >
                    {cat === "all"
                      ? "Semua"
                      : cat === "ilustrasi"
                      ? "Ilustrasi"
                      : cat === "design"
                      ? "Design"
                      : "UI/UX Design"}
                  </button>
                ))}
              </div>

              {/* SUBCATEGORY TABS (ONLY SHOW FOR DESIGN) */}
              <AnimatePresence>
                {selectedCategory === "design" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, marginBottom: 0 }}
                    animate={{ height: "auto", opacity: 1, marginBottom: 24 }}
                    exit={{ height: 0, opacity: 0, marginBottom: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-wrap gap-2 bg-dark/5 p-2 rounded-2xl border border-dark/5">
                      {(["all", "logo", "feed", "produk", "grafik"] as const).map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => setSelectedSubcategory(sub)}
                          className={`rounded-xl px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                            selectedSubcategory === sub
                              ? "bg-white text-primary shadow-sm"
                              : "text-dark/60 hover:text-dark hover:bg-white/50"
                          }`}
                        >
                          {sub === "all"
                            ? "Semua Design"
                            : sub === "logo"
                            ? "Logo"
                            : sub === "feed"
                            ? "Design Feed"
                            : sub === "produk"
                            ? "Design Produk"
                            : "Design Grafik"}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* GRID ITEMS */}
              <motion.div 
                layout 
                className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 min-h-[300px]"
              >
                <AnimatePresence mode="popLayout">
                  {filteredArtworks.length > 0 ? (
                    filteredArtworks.map((item) => (
                      <motion.button
                        layout
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveItem(item);
                        }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.25 }}
                        className="group relative aspect-[3/4] overflow-hidden rounded-2xl p-[2px] bg-gradient-to-r from-orange-400 via-pink-400 to-orange-400 text-left shadow-lg shadow-dark/10 cursor-pointer"
                      >
                        <span className="block h-full overflow-hidden rounded-[0.9rem] bg-white">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        </span>
                        <span className="absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 flex flex-col justify-end opacity-0 transition duration-300 group-hover:opacity-100">
                          <span className="text-sm font-semibold text-white">
                            {item.title}
                          </span>
                          <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-pink-300">
                            {item.category} {item.subcategory ? ` • ${item.subcategory}` : ""}
                          </span>
                        </span>
                      </motion.button>
                    ))
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="col-span-full flex flex-col items-center justify-center py-16 text-center text-dark/45"
                    >
                      <Images size={48} className="mb-4 text-dark/20 animate-pulse" />
                      <p className="text-lg font-medium">Belum ada artwork</p>
                      <p className="text-sm text-dark/40 mt-1">Kami akan segera menambahkan karya di kategori ini.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
