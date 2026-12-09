"use client";

import Image from "next/image";
import { BadgeCheck, Send, MessageCircle } from "lucide-react";
import { faqs, CONTACT_PERSON } from "@/data/data";

export default function ChatFaq() {
  const waUrl = `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
    "Halo Calaraya, aku mau tanya lebih lanjut seputar pembuatan undangan / website."
  )}`;

  return (
    <section
      id="faq-section"
      className="w-full bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/80 dark:border-stone-800 shadow-sm overflow-hidden my-6"
      aria-label="Tanya Jawab FAQ"
    >
      {/* DM Chat Header */}
      <div className="flex items-center justify-between p-3.5 sm:p-4 border-b border-stone-200/80 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-950/50">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-full overflow-hidden ring-1 ring-[#0095F6]">
            <Image
              src="https://res.cloudinary.com/dk16ng09n/image/upload/v1766687461/personal/web-porto/ChatGPT_Image_Dec_26_2025_01_29_22_AM_os33rl.webp"
              alt="Calaraya Logo"
              fill
              sizes="36px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-xs sm:text-sm text-stone-900 dark:text-stone-100">
                calarayaproject
              </span>
              <BadgeCheck className="w-3.5 h-3.5 text-[#0095F6] fill-[#0095F6]" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                FAQ
              </span>
            </div>
          </div>
        </div>

        {/* WhatsApp Deep link button */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
          title="Buka obrolan WhatsApp"
        >
          <Send className="w-3.5 h-3.5 -rotate-12" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>

      {/* Messages Thread Container — All FAQs displayed directly */}
      <div className="p-4 sm:p-6 flex flex-col gap-4 bg-stone-50/40 dark:bg-stone-950/30">
        {/* Intro message */}
        <div className="flex justify-start">
          <div className="max-w-[85%] sm:max-w-[72%] px-4 py-2.5 rounded-2xl rounded-bl-xs text-xs sm:text-sm leading-relaxed bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-200/60 dark:border-stone-700/60 shadow-xs">
            Halo! Berikut jawaban dari pertanyaan yang paling sering ditanyakan seputar undangan digital &amp; website Calaraya 👋
          </div>
        </div>

        {/* All FAQ Q&A pairs */}
        {faqs.map((faq, i) => (
          <div key={i} className="flex flex-col gap-2">
            {/* User Question Bubble */}
            <div className="flex justify-end">
              <div className="max-w-[85%] sm:max-w-[72%] px-4 py-2.5 rounded-2xl rounded-br-xs text-xs sm:text-sm leading-relaxed bg-[#0095F6] text-white font-medium shadow-xs">
                {faq.q}
              </div>
            </div>

            {/* Calaraya Answer Bubble */}
            <div className="flex items-end gap-2 justify-start">
              <div className="relative w-6 h-6 rounded-full overflow-hidden shrink-0 hidden sm:block ring-1 ring-stone-200 dark:ring-stone-700">
                <Image
                  src="https://res.cloudinary.com/dk16ng09n/image/upload/v1766687461/personal/web-porto/ChatGPT_Image_Dec_26_2025_01_29_22_AM_os33rl.webp"
                  alt="Calaraya"
                  fill
                  sizes="24px"
                  className="object-cover"
                />
              </div>
              <div className="max-w-[88%] sm:max-w-[72%] px-4 py-2.5 rounded-2xl rounded-bl-xs text-xs sm:text-sm leading-relaxed bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-200/60 dark:border-stone-700/60 shadow-xs">
                {faq.a}
              </div>
            </div>
          </div>
        ))}

        {/* Closing WhatsApp Prompt Bubble */}
        {/* <div className="flex justify-start mt-2">
          <div className="max-w-[88%] sm:max-w-[75%] bg-[#0095F6]/10 dark:bg-[#0095F6]/15 border border-[#0095F6]/30 text-stone-800 dark:text-stone-200 p-3.5 rounded-2xl rounded-bl-xs text-xs flex flex-col gap-2">
            <div className="flex items-center gap-1.5 font-semibold text-[#0095F6]">
              <MessageCircle className="w-4 h-4" />
              <span>Butuh konsultasi kustom lainnya?</span>
            </div>
            <p className="text-[11px] sm:text-xs text-stone-600 dark:text-stone-300">
              Tim kami siap menjawab pertanyaanmu secara langsung dan ramah via WhatsApp.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#0095F6] hover:underline"
            >
              <span>Tanya langsung di WhatsApp sekarang →</span>
            </a>
          </div>
        </div> */}
      </div>

      {/* DM-style Footer Action Bar */}
      <div className="p-3 sm:p-4 border-t border-stone-200/80 dark:border-stone-800 bg-white dark:bg-stone-900">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-full border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/70 hover:border-[#0095F6] transition-colors text-xs sm:text-sm text-stone-500 dark:text-stone-400"
        >
          <span>Punya pertanyaan lain? Chat kami via WhatsApp...</span>
          <span className="font-semibold text-[#0095F6] flex items-center gap-1 shrink-0 ml-2">

            <Send className="w-3.5 h-3.5 -rotate-12" />
          </span>
        </a>
      </div>
    </section>
  );
}
