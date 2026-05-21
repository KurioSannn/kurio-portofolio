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
    image: "/images/gambar/gambar1.webp",
    category: "ilustrasi",
  },
  {
    id: "2",
    title: "Desain Poster Astarya",
    image: "/images/gambar/gambar2.webp",
    category: "design",
    subcategory: "grafik",
  },
  {
    id: "3",
    title: "Artwork Ilustrasi 3",
    image: "/images/gambar/gambar3.webp",
    category: "ilustrasi",
  },
  {
    id: "4",
    title: "Artwork Ilustrasi 4",
    image: "/images/gambar/gambar4.webp",
    category: "ilustrasi",
  },
  {
    id: "5",
    title: "Artwork Ilustrasi 5",
    image: "/images/gambar/gambar5.webp",
    category: "ilustrasi",
  },
  {
    id: "6",
    title: "Artwork Ilustrasi 6",
    image: "/images/gambar/gambar6.webp",
    category: "ilustrasi",
  },
  {
    id: "7",
    title: "Artwork Ilustrasi 7",
    image: "/images/gambar/gambar7.webp",
    category: "ilustrasi",
  },
  {
    id: "8",
    title: "Artwork Ilustrasi 8",
    image: "/images/gambar/gambar8.webp",
    category: "ilustrasi",
  },
  {
    id: "9",
    title: "Desain Produk Packaging",
    image: "/images/gambar/gambar9.webp",
    category: "design",
    subcategory: "logo",
  },
  {
    id: "10",
    title: "Artwork Ilustrasi 10",
    image: "/images/gambar/gambar10.webp",
    category: "ilustrasi",
  },
  {
    id: "11",
    title: "Artwork Ilustrasi 11",
    image: "/images/gambar/gambar11.webp",
    category: "ilustrasi",
  },
  {
    id: "12",
    title: "Desain Visual 12",
    image: "/images/gambar/gambar12.webp",
    category: "design",
    subcategory: "feed",
  },
  {
    id: "13",
    title: "Desain Visual 13",
    image: "/images/gambar/gambar13.webp",
    category: "design",
    subcategory: "feed",
  },
  {
    id: "14",
    title: "NusaTales Asset 1",
    image: "/images/gambar/gambar14.webp",
    category: "design",
    subcategory: "grafik",
  },
  {
    id: "15",
    title: "NusaTales Asset 2",
    image: "/images/gambar/gambar15.webp",
    category: "design",
    subcategory: "produk",
  },
  {
    id: "16",
    title: "Lanyard Robotics",
    image: "/images/gambar/gambar16.webp",
    category: "design",
    subcategory: "produk",
  },
  {
    id: "17",
    title: "Founder NusaTales",
    image: "/images/gambar/gambar17.webp",
    category: "design",
    subcategory: "grafik",
  },
  {
    id: "18",
    title: "Feed 1",
    image: "/images/gambar/gambar18.webp",
    category: "design",
    subcategory: "feed",
  },
  {
    id: "19",
    title: "LakuLokal",
    image: "/images/gambar/gambar19.webp",
    category: "design",
    subcategory: "logo",
  },
  {
    id: "20",
    title: "Artwork Baju",
    image: "/images/gambar/gambar20.webp",
    category: "design",
    subcategory: "produk",
  },
  {
    id: "21",
    title: "Artwork Jumat Agung",
    image: "/images/gambar/gambar21.webp",
    category: "design",
    subcategory: "grafik",
  },
  {
    id: "22",
    title: "Pitch Deck Design",
    image: "/images/gambar/gambar22.webp",
    category: "design",
    subcategory: "grafik",
  },
  {
    id: "23",
    title: "Artwork Ilustrasi 23",
    image: "/images/gambar/gambar23.webp",
    category: "ilustrasi",
  },
  {
    id: "24",
    title: "Artwork Ilustrasi 24",
    image: "/images/gambar/gambar24.webp",
    category: "ilustrasi",
  },
  {
    id: "25",
    title: "Artwork Ilustrasi 25",
    image: "/images/gambar/gambar25.webp",
    category: "ilustrasi",
  },
  {
    id: "26",
    title: "Artwork Ilustrasi 26",
    image: "/images/gambar/gambar26.webp",
    category: "ilustrasi",
  },
  {
    id: "27",
    title: "Artwork Ilustrasi 27",
    image: "/images/gambar/gambar27.webp",
    category: "ilustrasi",
  },
  {
    id: "28",
    title: "NusaTales",
    image: "/images/gambar/gambar28.webp",
    category: "uiux",
  },
  {
    id: "29",
    title: "LakuLokal",
    image: "/images/gambar/gambar29.webp",
    category: "uiux",
  },
  {
    id: "30",
    title: "PACUL",
    image: "/images/gambar/gambar30.webp",
    category: "uiux",
  }
];
