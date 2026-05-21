export type CategoryType = "design" | "ilustrasi" | "uiux";
export type DesignSubcategory = "logo" | "feed" | "produk" | "grafik";

export type GaleriItem = {
  id: string;
  title: string;
  image: string;
  category: CategoryType;
  subcategory?: DesignSubcategory;
  description?: string;
};

export const galeriData: GaleriItem[] = [
  {
    id: "1",
    title: "Artwork Ilustrasi 1",
    image: "/images/gambar/gambar1.png",
    category: "ilustrasi",
  },
  {
    id: "2",
    title: "Artwork Ilustrasi 2",
    image: "/images/gambar/gambar2.png",
    category: "ilustrasi",
  },
  {
    id: "3",
    title: "Artwork Ilustrasi 3",
    image: "/images/gambar/gambar3.png",
    category: "ilustrasi",
  },
  {
    id: "4",
    title: "Artwork Ilustrasi 4",
    image: "/images/gambar/gambar4.png",
    category: "ilustrasi",
  },
  {
    id: "5",
    title: "Artwork Ilustrasi 5",
    image: "/images/gambar/gambar5.png",
    category: "ilustrasi",
  },
  {
    id: "6",
    title: "Artwork Ilustrasi 6",
    image: "/images/gambar/gambar6.png",
    category: "ilustrasi",
  },
  {
    id: "7",
    title: "Desain Logo Kreatif",
    image: "/images/gambar/gambar7.jpg",
    category: "design",
    subcategory: "logo",
  },
  {
    id: "8",
    title: "Desain Feed Instagram",
    image: "/images/gambar/gambar8.png",
    category: "design",
    subcategory: "feed",
  },
  {
    id: "9",
    title: "Desain Produk Packaging",
    image: "/images/gambar/gambar9.png",
    category: "design",
    subcategory: "produk",
  },
  {
    id: "10",
    title: "Desain Grafik Media",
    image: "/images/gambar/gambar10.png",
    category: "design",
    subcategory: "grafik",
  },
  {
    id: "11",
    title: "UI/UX Mobile App Design",
    image: "/images/gambar/gambar11.png",
    category: "uiux",
  },
];
