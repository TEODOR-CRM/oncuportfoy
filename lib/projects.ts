export type ProjectAspect = "portrait" | "landscape" | "square";

export type Project = {
  id: string;
  title: string;
  location: string;
  year: string;
  area: string;
  imageUrl: string;
  aspect: ProjectAspect;
  width: number;
  height: number;
};

export const projects: Project[] = [
  {
    id: "polatli-konaklari",
    title: "Polatlı Konakları",
    location: "Ankara",
    year: "2024",
    area: "18.400",
    imageUrl: "/projects/polatli-konaklari.jpg",
    aspect: "portrait",
    width: 928,
    height: 1152,
  },
  {
    id: "kuyumcukent-ofis",
    title: "Kuyumcukent Ofis Bloğu",
    location: "İstanbul",
    year: "2023",
    area: "9.250",
    imageUrl: "/projects/kuyumcukent-ofis.jpg",
    aspect: "landscape",
    width: 1264,
    height: 848,
  },
  {
    id: "anadolu-lojistik",
    title: "Anadolu Lojistik Üssü",
    location: "Eskişehir",
    year: "2022",
    area: "42.700",
    imageUrl: "/projects/anadolu-lojistik.jpg",
    aspect: "portrait",
    width: 928,
    height: 1152,
  },
  {
    id: "hacibektas-restorasyonu",
    title: "Hacıbektaş Külliye Restorasyonu",
    location: "Nevşehir",
    year: "2021",
    area: "3.180",
    imageUrl: "/projects/hacibektas-restorasyonu.jpg",
    aspect: "square",
    width: 1024,
    height: 1024,
  },
  {
    id: "tepebasi-residences",
    title: "Tepebaşı Residences",
    location: "Eskişehir",
    year: "2023",
    area: "26.800",
    imageUrl: "/projects/tepebasi-residences.jpg",
    aspect: "portrait",
    width: 928,
    height: 1152,
  },
  {
    id: "manisa-osb-fabrikasi",
    title: "Manisa OSB Üretim Tesisi",
    location: "Manisa",
    year: "2020",
    area: "34.500",
    imageUrl: "/projects/manisa-osb-fabrikasi.jpg",
    aspect: "landscape",
    width: 1264,
    height: 848,
  },
  {
    id: "aytas-plaza",
    title: "Aytaş Plaza",
    location: "Bursa",
    year: "2024",
    area: "14.200",
    imageUrl: "/projects/aytas-plaza.jpg",
    aspect: "portrait",
    width: 928,
    height: 1152,
  },
  {
    id: "yenikent-konutlari",
    title: "Yenikent Konutları",
    location: "Ankara",
    year: "2019",
    area: "21.600",
    imageUrl: "/projects/yenikent-konutlari.jpg",
    aspect: "landscape",
    width: 1264,
    height: 848,
  },
];
