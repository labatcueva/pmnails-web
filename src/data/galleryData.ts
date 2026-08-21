import type { ImageMetadata } from "astro";
import foto1 from "../assets/galleryImage/1foto.webp";
import foto2 from "../assets/galleryImage/2foto.webp";
import foto3 from "../assets/galleryImage/3foto.webp";
import foto4 from "../assets/galleryImage/4foto.webp";
import foto5 from "../assets/galleryImage/5foto.webp";
import foto6 from "../assets/galleryImage/6foto.webp";
import foto7 from "../assets/galleryImage/7foto.webp";
import foto8 from "../assets/galleryImage/8foto.webp";
import foto9 from "../assets/galleryImage/9foto.webp";

export interface GalleryItem {
  image: ImageMetadata;
  alt: string;
}

export const galleryData: GalleryItem[] = [
  {
    image: foto1,
    alt: "Trabajo de uñas 1",
  },
  {
    image: foto2,
    alt: "Trabajo de uñas 2",
  },
  {
    image: foto3,
    alt: "Trabajo de uñas 3",
  },
  {
    image: foto4,
    alt: "Trabajo de uñas 4",
  },
  {
    image: foto5,
    alt: "Trabajo de uñas 5",
  },
  {
    image: foto6,
    alt: "Trabajo de uñas 6",
  },
  {
    image: foto7,
    alt: "Trabajo de uñas 7",
  },
  {
    image: foto8,
    alt: "Trabajo de uñas 8",
  },
  {
    image: foto9,
    alt: "Trabajo de uñas 9",
  },
];
