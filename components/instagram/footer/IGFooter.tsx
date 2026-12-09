"use client";

import { contact, socialMedia } from "@/data/data";
import { Mail, Phone, MapPin } from "lucide-react";

export default function IGFooter() {
  const igUrl =
    socialMedia.find((s) => s.href.includes("instagram"))?.href ||
    "https://www.instagram.com/calarayaproject";

  return (
    <footer
      className="w-full pt-8 pb-12 flex flex-col items-center gap-6 text-center select-none"
      role="contentinfo"
      aria-label="Footer Calaraya"
    >
      {/* Instagram Web Style Links */}
      {/* <nav
        className="flex items-center justify-center gap-x-5 gap-y-2 flex-wrap text-xs text-stone-500 dark:text-stone-400 font-medium"
        aria-label="Footer Links"
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
        >
          Beranda
        </button>
        <a
          href="#koleksi"
          className="hover:text-stone-800 dark:hover:text-stone-200"
        >
          Koleksi Tema
        </a>
        <a
          href="#portfolio"
          className="hover:text-stone-800 dark:hover:text-stone-200"
        >
          Portofolio Reels
        </a>
        <a
          href="#testimoni"
          className="hover:text-stone-800 dark:hover:text-stone-200"
        >
          Ulasan Klien
        </a>
        <a
          href="#harga-section"
          className="hover:text-stone-800 dark:hover:text-stone-200"
        >
          Paket Harga
        </a>
        <a
          href="#faq-section"
          className="hover:text-stone-800 dark:hover:text-stone-200"
        >
          Tanya Jawab
        </a>
        <a
          href={igUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-stone-800 dark:hover:text-stone-200"
        >
          Instagram
        </a>
      </nav> */}

      {/* Contact snippet */}
      <div className="flex items-center justify-center gap-4 text-xs text-stone-400 dark:text-stone-500 flex-wrap">
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3 text-[#0095F6]" />
          {contact.address}
        </span>
        {/* <span>·</span> */}
        {/* <a
          href={`mailto:${contact.email}`}
          className="flex items-center gap-1 hover:underline"
        >
          <Mail className="w-3 h-3" />
          {contact.email}
        </a>
        <span>·</span>
        <span className="flex items-center gap-1">
          <Phone className="w-3 h-3" />
          +{contact.phone}
        </span> */}
      </div>

      {/* Copyright */}
      <div className="text-[11px] font-semibold text-stone-400 dark:text-stone-600 tracking-wider uppercase">
        © 2025 CALARAYA PROJECT · CREATED WITH PASSION IN INDONESIA
      </div>
    </footer>
  );
}
