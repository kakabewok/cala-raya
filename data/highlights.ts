import { HighlightItem } from "@/types/instagram";
import { fiturStorySlides, hargaStorySlides } from "./story-slides";

export const highlightsData: HighlightItem[] = [
  {
    id: "hl-fitur",
    title: "Fitur",
    iconName: "Sparkles",
    coverImage:
      "https://res.cloudinary.com/dk16ng09n/image/upload/v1779555221/personal/web-porto/mono_lu00dd.png",
    actionType: "story",
    target: "fitur",
    storySlides: fiturStorySlides,
  },
  {
    id: "hl-koleksi",
    title: "Koleksi",
    iconName: "Grid",
    coverImage:
      "https://res.cloudinary.com/dk16ng09n/image/upload/v1772735950/personal/web-porto/Screenshot_2026-03-06_013639_kiummn.png",
    actionType: "tab",
    target: "grid",
  },
  {
    id: "hl-portfolio",
    title: "Karya",
    iconName: "Film",
    coverImage:
      "https://res.cloudinary.com/dk16ng09n/image/upload/v1766314852/personal/web-porto/sasa_ridho_xqorpc.png",
    actionType: "tab",
    target: "reels",
  },
  {
    id: "hl-testimoni",
    title: "Ulasan",
    iconName: "MessageCircleHeart",
    coverImage:
      "https://res.cloudinary.com/dk16ng09n/image/upload/v1766417109/personal/web-porto/testimonials/1.agnal_fix_sjdsgs.png",
    actionType: "tab",
    target: "tagged",
  },
  {
    id: "hl-harga",
    title: "Harga",
    iconName: "BadgePercent",
    coverImage:
      "https://res.cloudinary.com/dk16ng09n/image/upload/v1765992923/personal/web-porto/floral_lund0v.png",
    actionType: "story",
    target: "harga",
    storySlides: hargaStorySlides,
  },
  {
    id: "hl-faq",
    title: "Tanya Jawab",
    iconName: "HelpCircle",
    coverImage:
      "https://res.cloudinary.com/dk16ng09n/image/upload/v1776399437/personal/web-porto/marooncustom_jxuweq.png",
    actionType: "scroll",
    target: "faq-section",
  },
];
