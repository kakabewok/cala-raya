export interface StorySlide {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  icon?: string;
  badge?: string;
  actionLabel?: string;
  actionUrl?: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  iconName: string;
  coverImage?: string;
  actionType: "story" | "scroll" | "tab";
  target: string; // story id, anchor id, or tab id
  storySlides?: StorySlide[];
}

export interface ThemePost {
  id: string;
  slug: string;
  name: string;
  type: string;
  category: string;
  price: string;
  image: string;
  previewUrl: string;
  features: string[];
  isFeatured?: boolean;
}

export interface PortfolioReel {
  id: string;
  title: string;
  description: string;
  product: "Undangan Digital" | "Website";
  type: string;
  image: string;
  url: string;
}

export interface TestimonialComment {
  id: string;
  handle: string;
  name: string;
  rating: number;
  product: string;
  type: string;
  comment: string;
  reviewImage: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  category: string;
  price: string;
  priceSub?: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
  waMessage: string;
}
