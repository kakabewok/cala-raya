import { features, CONTACT_PERSON } from "./data";
import { StorySlide } from "@/types/instagram";

export const fiturStorySlides: StorySlide[] = [
  {
    id: "fitur-intro",
    title: "Kenapa Calaraya?",
    subtitle: "Solusi Undangan & Web Terbaik",
    description:
      "Kami menggabungkan estetika desain modern, teknologi cepat dan kemudahan kustomisasi untuk momen tak terlupakan.",
    badge: "Keunggulan",
    image:
      "https://res.cloudinary.com/dk16ng09n/image/upload/v1779555221/personal/web-porto/mono_lu00dd.png",
    actionLabel: "Konsultasi",
    actionUrl: `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
      "Halo Calaraya, aku mau konsultasi tentang pembuatan undangan/website."
    )}`,
  },
  ...features.map((f, i) => ({
    id: `fitur-${i}`,
    title: f.title,
    subtitle: `Keunggulan #${i + 1}`,
    description: f.description,
    badge: "Fitur Unggulan",
    actionLabel: "Tanya Fitur Ini",
    actionUrl: `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
      `Halo Calaraya, aku tertarik dengan fitur: ${f.title}. Boleh jelaskan lebih lanjut?`
    )}`,
  })),
];

export const hargaStorySlides: StorySlide[] = [
  {
    id: "harga-undangan",
    title: "Undangan Digital",
    subtitle: "Mulai 100k",
    description:
      "Undangan digital dengan masa aktif selamanya. Termasuk RSVP, navigasi maps, galeri foto, musik custom, countdown, dan amplop digital.",
    badge: "Paling Populer",
    image:
      "https://res.cloudinary.com/dk16ng09n/image/upload/v1772735950/personal/web-porto/Screenshot_2026-03-06_013639_kiummn.png",
    actionLabel: "Pesan Undangan",
    actionUrl: `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
      "Halo Calaraya, aku tertarik bikin Undangan Digital. Boleh dibantu prosesnya?"
    )}`,
  },
  {
    id: "harga-landing-page",
    title: "Landing Page",
    subtitle: "Mulai Rp 400rb",
    description:
      "Halaman website khusus yang dirancang untuk konversi tinggi, cepat dibuka di HP, dan dilengkapi analitik pengunjung.",
    badge: "Bisnis & Promosi",
    actionLabel: "Pesan Landing Page",
    actionUrl: `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
      "Halo Calaraya, aku tertarik paket pembuatan Landing Page. Boleh konsultasi lebih lanjut?"
    )}`,
  },
  {
    id: "harga-company-profile",
    title: "Company Profile",
    subtitle: "Mulai Rp 500rb",
    description:
      "Website profesional untuk membangun kredibilitas bisnis. Responsif di semua gadget, SEO friendly, dan mudah dikelola.",
    badge: "Kredibilitas",
    actionLabel: "Pesan Company Profile",
    actionUrl: `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
      "Halo admin, aku tpaket pembuatan Company Profile. Boleh konsultasi lebih lanjut?"
    )}`,
  },
  {
    id: "harga-toko-online",
    title: "Toko Online",
    subtitle: "Mulai Rp 1jt",
    description:
      "Platform e-commerce lengkap dengan katalog produk, integrasi payment gateway, manajemen stok, dan laporan penjualan otomatis.",
    badge: "Bisnis",
    actionLabel: "Konsultasi Toko Online",
    actionUrl: `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
      "Halo admin, aku tertarik paket pembuatan Toko Online. Boleh konsultasi lebih lanjut?"
    )}`,
  },
];
