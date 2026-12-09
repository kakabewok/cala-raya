"use client";

import { useState, useEffect } from "react";
import AppShell from "@/components/instagram/layout/AppShell";
import ProfileHeader from "@/components/instagram/profile/ProfileHeader";
import HighlightsRow from "@/components/instagram/profile/HighlightsRow";
import ProfileTabs from "@/components/instagram/profile/ProfileTabs";
import PostGrid from "@/components/instagram/content/PostGrid";
import PostModal from "@/components/instagram/content/PostModal";
import ReelsFeed from "@/components/instagram/content/ReelsFeed";
import CommentThread from "@/components/instagram/content/CommentThread";
import CarouselPost from "@/components/instagram/content/CarouselPost";
import ChatFaq from "@/components/instagram/content/ChatFaq";
import ClosingCard from "@/components/instagram/footer/ClosingCard";
import IGFooter from "@/components/instagram/footer/IGFooter";
import StoryViewer from "@/components/instagram/shared/StoryViewer";
import { fiturStorySlides, hargaStorySlides } from "@/data/story-slides";
import { allThemes, faqs, portfolios, reviews, contact } from "@/data/data";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"grid" | "reels" | "tagged">("grid");
  const [selectedThemeIndex, setSelectedThemeIndex] = useState<number | null>(null);
  const [activeStory, setActiveStory] = useState<"fitur" | "harga" | null>(null);

  // Check initial hash for deep links (e.g. #tema-netflix or #reels or #testimoni)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.startsWith("#tema-")) {
        const slug = hash.replace("#tema-", "");
        const foundIndex = allThemes.findIndex(
          (t) => t.name.toLowerCase().replace(/\s+/g, "-") === slug
        );
        if (foundIndex !== -1) {
          setSelectedThemeIndex(foundIndex);
        }
      } else if (hash === "#portfolio" || hash === "#reels") {
        setActiveTab("reels");
      } else if (hash === "#testimoni" || hash === "#ulasan") {
        setActiveTab("tagged");
      } else if (hash === "#koleksi") {
        setActiveTab("grid");
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleOpenStory = (storyType: "fitur" | "harga") => {
    setActiveStory(storyType);
  };

  const handleCloseStory = () => {
    setActiveStory(null);
  };

  const handleSectionScroll = (sectionId: string) => {
    if (sectionId === "koleksi") {
      setActiveTab("grid");
      document.getElementById("tabs-section")?.scrollIntoView({ behavior: "smooth" });
    } else if (sectionId === "portfolio") {
      setActiveTab("reels");
      document.getElementById("tabs-section")?.scrollIntoView({ behavior: "smooth" });
    } else if (sectionId === "testimoni") {
      setActiveTab("tagged");
      document.getElementById("tabs-section")?.scrollIntoView({ behavior: "smooth" });
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AppShell
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onHeartClick={() => handleSectionScroll("testimoni")}
      onSectionClick={handleSectionScroll}
    >
      {/* 1. Profile Header (Hero) */}
      <ProfileHeader
        onStoryClick={() => handleOpenStory("fitur")}
        onTabChange={setActiveTab}
      />

      {/* 2. Story Highlights Row */}
      <HighlightsRow
        onOpenStory={handleOpenStory}
        onTabChange={setActiveTab}
      />

      {/* 3. Sticky Profile Tabs */}
      <ProfileTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* 4. Tab Panels */}
      <div className="w-full min-h-[300px]">
        {/* Panel 1: Koleksi Grid */}
        {activeTab === "grid" && (
          <div
            id="grid-panel"
            role="tabpanel"
            aria-labelledby="grid-tab"
            className="animate-in fade-in duration-200"
          >
            <div className="px-1 py-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                Koleksi Tema Undangan ({allThemes.length})
              </span>
              <span className="text-[11px] text-[#0095F6] font-medium">
                Mulai Rp 100.000 / nett
              </span>
            </div>
            <PostGrid onSelectTheme={setSelectedThemeIndex} />
          </div>
        )}

        {/* Panel 2: Reels Portfolio Feed */}
        {activeTab === "reels" && (
          <div
            id="reels-panel"
            role="tabpanel"
            aria-labelledby="reels-tab"
            className="animate-in fade-in duration-200"
          >
            <ReelsFeed />
          </div>
        )}

        {/* Panel 3: Tagged / Comment Thread Testimonials */}
        {activeTab === "tagged" && (
          <div
            id="tagged-panel"
            role="tabpanel"
            aria-labelledby="tagged-tab"
            className="animate-in fade-in duration-200"
          >
            <CommentThread />
          </div>
        )}
      </div>

      {/* 5. Pricing Carousel Post (Paket & Layanan) */}
      {/* <CarouselPost /> */}

      {/* 6. Instagram DM Style FAQ Chat */}
      <ChatFaq />

      {/* 7. Suggested Profile Closing CTA */}
      {/* <ClosingCard /> */}

      {/* 8. Instagram Web Footer */}
      <IGFooter />

      {/* Overlays: Post Detail Modal */}
      <PostModal
        selectedIndex={selectedThemeIndex}
        onClose={() => setSelectedThemeIndex(null)}
        onNavigate={setSelectedThemeIndex}
      />

      {/* Overlays: Reusable Full-Screen Story Viewer */}
      <StoryViewer
        isOpen={activeStory !== null}
        onClose={handleCloseStory}
        storyTitle={activeStory === "fitur" ? "Fitur Calaraya" : "Daftar Harga Calaraya"}
        slides={activeStory === "harga" ? hargaStorySlides : fiturStorySlides}
      />

      {/* Semantic Hidden Content for Search Engines & Screen Readers */}
      <div className="sr-only" aria-hidden="true">
        <h1>Calaraya - Jasa Undangan Digital &amp; Pembuatan Website</h1>
        <p>
          Calaraya adalah penyedia jasa undangan digital pernikahan premium mulai Rp 100.000 dengan pengerjaan 1 hari kerja, serta layanan pembuatan website seperti landing page, company profile, dan toko online. Berlokasi di Tangerang Selatan &amp; Bogor.
        </p>
        <h2>Koleksi Tema Undangan</h2>
        <ul>
          {allThemes.map((t) => (
            <li key={t.name}>
              <h3>{t.name} - {t.price}</h3>
              <p>Fitur: {t.features.join(", ")}</p>
              <a href={t.previewUrl}>Preview {t.name}</a>
            </li>
          ))}
        </ul>
        <h2>Portofolio Klien</h2>
        <ul>
          {portfolios.map((p, i) => (
            <li key={i}>
              <span>{p.title} - {p.type} ({p.product})</span>
              <a href={p.url}>Kunjungi {p.title}</a>
            </li>
          ))}
        </ul>
        <h2>Ulasan Klien</h2>
        <ul>
          {reviews.map((r, i) => (
            <li key={i}>
              <span>{r.name} - {r.product} ({r.type})</span>
              <p>{r.comment}</p>
            </li>
          ))}
        </ul>
        <h2>Pertanyaan yang Sering Diajukan (FAQ)</h2>
        <dl>
          {faqs.map((f, i) => (
            <div key={i}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
        <h2>Kontak Calaraya</h2>
        <p>Email: {contact.email}</p>
        <p>Lokasi: {contact.address}</p>
      </div>
    </AppShell>
  );
}
