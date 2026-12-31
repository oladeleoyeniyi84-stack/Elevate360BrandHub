import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCountUp } from "@/hooks/useCountUp";
import { useTrackClick } from "@/hooks/useTrackClick";
import { trackRevenueEvent } from "@/lib/revenueAnalytics";
import { useTrackPageView } from "@/hooks/useTrackPageView";
import { SessionPresenceCard } from "@/components/concierge/SessionPresenceCard";
import { type ConciergeModeKey, SESSION_MODE_MAP } from "@/config/conciergeModes";
import { SESSION_DETAILS, DEFAULT_SESSION_DETAIL } from "@/config/sessionDetails";
import { Link } from "wouter";
import {
  ArrowRight,
  Smartphone,
  BookOpen,
  Instagram,
  Youtube,
  Palette,
  Music,
  ExternalLink,
  Menu,
  X,
  Handshake,
  Mic,
  TrendingUp,
  Zap,
  Calendar,
  Clock,
  CheckCircle2,
  Check,
  ShieldCheck,
  UserCheck,
  Lock,
  Sparkles,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactDialog } from "@/components/ContactDialog";
import { WhoWeHelpSection } from "@/components/WhoWeHelpSection";
import FlagshipWorkSection from "@/components/FlagshipWorkSection";
import { LatestFromElevate360 } from "@/components/LatestFromElevate360";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ShareButton } from "@/components/ShareButton";
import { FAQSection } from "@/components/FAQSection";
import { CommissionDialog } from "@/components/CommissionDialog";
import { useLanguage, LANGUAGES } from "@/contexts/LanguageContext";
import heroBg from "@/assets/images/hero-bg.png";
import appBondedlove from "@/assets/images/app-bondedlove.png";
import appHealthwise from "@/assets/images/app-healthwise.png";

const featuredBook =
  "https://m.media-amazon.com/images/I/41Ih48BpUEL._SY445_SX342_FMwebp_.jpg";
const bookTogether = "https://m.media-amazon.com/images/I/61XmcRNAyTL._SY466_.jpg";
const bookOneCleanMeal = "https://m.media-amazon.com/images/I/41zbjQDKkNL._SY466_.jpg";

const etsyShop = "https://www.etsy.com/shop/Elevate360Official";
const etsyFeaturedArt = [
  { title: "Moonlit Walk in the Woods", slug: "4420414707/moonlit-walk-in-the-woods", image: "moonlit-walk" },
  { title: "Enchanted Bird Art Print", slug: "4408226805/enchanted-bird-art-print-fantasy-peacock", image: "enchanted-bird" },
  { title: "Lion Wall Art", slug: "4406884573/lion-wall-art-animal-fine-art-print", image: "lion-wall-art" },
] as const;

const youtubeChannel = "https://www.youtube.com/@Elevate360Official";
const youtubeChannelTabs = [
  { label: "Videos", path: "/videos" },
  { label: "Shorts", path: "/shorts" },
  { label: "Playlists", path: "/playlists" },
] as const;

// Curated from the public channel. Keep thumbnails local so the homepage
// does not contact YouTube just to render this preview.
const youtubeFeaturedShorts = [
  { id: "uTTzsZrseUE", image: "short-practical-ai", title: "What AI Can Actually Do for Your Work" },
  { id: "rdy9xcyeVsI", image: "short-music-milestone", title: "10,000 Streams on Audiomack" },
  { id: "iexsLJwtEGc", image: "short-together", title: "Together: Let There Be Love" },
] as const;

const homepageMusic = {
  track: {
    title: "Growth Season",
    embed: "https://audiomack.com/embed/elevate360music/song/growth-season",
    url: "https://audiomack.com/elevate360music/song/growth-season",
    height: 252,
  },
  album: {
    title: "ELEVATE: A Mindset Manifesto",
    embed: "https://audiomack.com/embed/elevate360music/album/elevate-a-mindset-manifesto",
    url: "https://audiomack.com/elevate360music/album/elevate-a-mindset-manifesto",
    height: 400,
  },
} as const;

function HomepageMusicPlayer() {
  const [selection, setSelection] = useState<keyof typeof homepageMusic>("track");
  const [loaded, setLoaded] = useState(false);
  const current = homepageMusic[selection];

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-violet-500/25 bg-card p-4 shadow-xl sm:p-5">
      <div className="flex items-center gap-4">
        <img
          src="/brand/elevate360-music.webp"
          alt="Elevate360Music logo"
          width={80}
          height={80}
          className="h-20 w-20 shrink-0 rounded-2xl object-cover"
        />
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-violet-300">ELEVATE360MUSIC</p>
          <h3 className="mt-1 break-words text-xl font-bold text-foreground">{current.title}</h3>
        </div>
      </div>

      <div className="my-4 flex flex-wrap items-center gap-2" role="group" aria-label="Choose music">
        {(["track", "album"] as const).map((choice) => (
          <button
            key={choice}
            type="button"
            aria-pressed={selection === choice}
            onClick={() => setSelection(choice)}
            className="rounded-full border border-violet-400/30 px-4 py-2 text-sm text-foreground aria-pressed:bg-violet-500/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            {choice === "track" ? "Growth Season" : "Full album"}
          </button>
        ))}
      </div>

      {loaded ? (
        <iframe
          key={selection}
          src={current.embed}
          title={`Audiomack player: ${current.title}`}
          width="100%"
          height={current.height}
          referrerPolicy="strict-origin-when-cross-origin"
          className="block w-full rounded-xl border-0"
          data-testid="iframe-audiomack-player"
        />
      ) : (
        <div>
          <Button type="button" onClick={() => setLoaded(true)} data-testid="load-homepage-music">
            <Music className="mr-2 h-4 w-4" aria-hidden="true" />
            Load Audiomack player
          </Button>
          <p className="mt-2 text-sm text-muted-foreground">
            Loads the Audiomack player on this page. Press Play in the player to listen.
          </p>
        </div>
      )}

      <a
        href={current.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 underline underline-offset-4"
      >
        Open {selection === "track" ? "track" : "album"} on Audiomack
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}

interface StatCardProps {
  target: number;
  suffix?: string;
  label: string;
  description: string;
  emoji: string;
  delay?: string;
}

function StatCard({ target, suffix = "", label, description, emoji, delay = "0ms" }: StatCardProps) {
  const { count, ref } = useCountUp({ target, duration: 1600 });
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{ transitionDelay: delay }}
      className="reveal-scale flex flex-col items-center text-center gap-2 p-6 rounded-2xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-white/15 transition-colors duration-300"
      data-testid={`stat-card-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <span className="text-3xl mb-1">{emoji}</span>
      <p className="text-4xl md:text-5xl font-heading font-extrabold text-primary tabular-nums leading-none">
        {count}{suffix}
      </p>
      <p className="text-sm font-semibold text-foreground">{label}</p>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

type ConsultationItem = {
  id: number;
  title: string;
  price: number;
  currency: string;
  duration: number;
  description: string;
  tag?: string | null;
};

function ConsultationGrid({
  consultations,
  onBook,
}: {
  consultations: ConsultationItem[];
  onBook: (c: ConsultationItem) => void;
}) {
  const [activeMode, setActiveMode] = useState<ConciergeModeKey>("default");
  const COLORS = ["#F4A62A", "#22c55e", "#38bdf8", "#a78bfa", "#fb923c", "#f472b6"];

  const handleCardEnter = (title: string) => {
    const mapped = SESSION_MODE_MAP[title] ?? "default";
    setActiveMode(mapped);
  };

  const handleCardSelect = (c: ConsultationItem) => {
    const mapped = SESSION_MODE_MAP[c.title] ?? "default";
    setActiveMode(mapped);
    window.dispatchEvent(
      new CustomEvent("e360:set-concierge-mode", { detail: { mode: mapped } })
    );
    onBook(c);
  };

  return (
    <div className="space-y-6 reveal">
      {/* Active session presence card */}
      {activeMode !== "default" && (
        <div className="max-w-lg mx-auto transition-all duration-300">
          <SessionPresenceCard mode={activeMode} />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {consultations.map((c, idx) => {
          const isFree = c.price === 0;
          const priceLabel = isFree ? "Free" : `$${(c.price / 100).toFixed(0)}`;
          const accent = COLORS[idx % COLORS.length];
          const isActive = SESSION_MODE_MAP[c.title] === activeMode;
          return (
            <div
              key={c.id}
              className="lux-card flex flex-col p-6 gap-4 hover:-translate-y-1 transition-all duration-200 cursor-pointer"
              data-testid={`card-consultation-${c.id}`}
              style={{
                borderTop: `2px solid ${accent}${isActive ? "80" : "30"}`,
                boxShadow: isActive ? `0 0 0 1px ${accent}30, 0 8px 24px rgba(0,0,0,0.25)` : undefined,
              }}
              onMouseEnter={() => handleCardEnter(c.title)}
              onFocus={() => handleCardEnter(c.title)}
            >
              {c.tag && (
                <span
                  className="self-start text-[11px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide"
                  style={{ background: `${accent}20`, color: accent }}
                >
                  {c.tag}
                </span>
              )}
              <h3 className="text-white font-heading font-bold text-lg leading-tight">{c.title}</h3>
              <p className="text-white/50 text-sm">{c.description}</p>
              {(() => {
                const detail = SESSION_DETAILS[c.title] ?? DEFAULT_SESSION_DETAIL;
                return (
                  <div className="flex flex-col gap-3 flex-1">
                    <ul className="space-y-1.5" data-testid={`list-outcomes-${c.id}`}>
                      {detail.outcomes.map((o, i) => (
                        <li key={i} className="flex items-start gap-2 text-[13px] text-white/70 leading-snug">
                          <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-white/35 leading-snug">
                      <span className="font-semibold uppercase tracking-wide" style={{ color: `${accent}cc` }}>Best for: </span>
                      {detail.bestFor}
                    </p>
                  </div>
                );
              })()}
              <div className="flex items-center gap-4 text-sm mt-auto">
                <span className="flex items-center gap-1.5 text-white/40">
                  <Clock className="w-3.5 h-3.5" />
                  {c.duration} min
                </span>
                <span className="ml-auto font-bold text-xl" style={{ color: accent }}>
                  {priceLabel}
                </span>
              </div>
              <button
                data-testid={`btn-book-${c.id}`}
                onClick={() => handleCardSelect(c)}
                className="btn-primary w-full mt-2 flex items-center justify-center gap-2 text-sm"
              >
                <Calendar className="w-4 h-4" /> Book This Session
              </button>
              <p className="text-[10.5px] text-center text-white/30 leading-snug" data-testid={`text-trust-${c.id}`}>
                {(SESSION_DETAILS[c.title] ?? DEFAULT_SESSION_DETAIL).trustNote}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commissionOpen, setCommissionOpen] = useState(false);

  // Phase 36 — Booking modal state
  const [bookingConsultation, setBookingConsultation] = useState<null | { id: number; title: string; price: number; currency: string; duration: number; description: string }>(null);
  const [bookingForm, setBookingForm] = useState({ name: "", email: "", preferredDate: "", message: "" });
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const bookingDialogRef = useRef<HTMLDivElement>(null);
  const bookingCloseRef = useRef<HTMLButtonElement>(null);
  const bookingReturnFocusRef = useRef<HTMLElement | null>(null);

  const trackClick = useTrackClick();
  const openEtsyShop = () => {
    trackClick("art", "Etsy Art Studio");
    trackRevenueEvent("affiliate_click", "marketplace_sale", { productName: "Etsy Art Studio" });
  };
  useTrackPageView("home");

  const { lang, setLang, t } = useLanguage();

  // Phase 37 — Stripe offers
  const { data: offers = [], isLoading: offersLoading } = useQuery<{
    productId: string; priceId: string; name: string; description: string | null;
    amount: number; currency: string;
    metadata: Record<string, string>;
  }[]>({
    queryKey: ["/api/offers"],
    queryFn: async () => {
      const res = await fetch("/api/offers");
      if (!res.ok) return [];
      return res.json();
    },
    staleTime: 60_000,
  });

  const { data: consultations = [], isLoading: consultationsLoading } = useQuery<{ id: number; title: string; price: number; currency: string; duration: number; description: string; tag?: string | null }[]>({
    queryKey: ["/api/consultations"],
    queryFn: async () => {
      const res = await fetch("/api/consultations");
      if (!res.ok) return [];
      return res.json();
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (payload: { consultationId: number; clientName: string; clientEmail: string; preferredDate?: string; message?: string }) => {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message ?? "Booking failed");
      }
      return res.json();
    },
    onSuccess: () => {
      setBookingSuccess(true);
      setBookingSubmitting(false);
      setBookingForm({ name: "", email: "", preferredDate: "", message: "" });
    },
    onError: (e: Error) => {
      setBookingError(e.message);
      setBookingSubmitting(false);
    },
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingConsultation) return;
    setBookingSubmitting(true);
    setBookingError("");
    bookingMutation.mutate({
      consultationId: bookingConsultation.id,
      clientName: bookingForm.name,
      clientEmail: bookingForm.email,
      preferredDate: bookingForm.preferredDate || undefined,
      message: bookingForm.message || undefined,
    });
  };

  useScrollReveal();

  // Concierge 2.0 — when the chat CTA routes here with a resolved consultation,
  // open its booking modal automatically once consultations have loaded.
  useEffect(() => {
    const preselect = () => {
      let raw: string | null = null;
      try {
        raw = sessionStorage.getItem("e360_preselect_consultation");
      } catch {}
      if (!raw) return;
      const id = parseInt(raw, 10);
      const match = consultations.find((c) => c.id === id);
      if (match) {
        setBookingConsultation(match);
        setBookingSuccess(false);
        setBookingError("");
        try {
          sessionStorage.removeItem("e360_preselect_consultation");
        } catch {}
      }
    };
    preselect();
    window.addEventListener("e360:preselect-consultation", preselect);
    return () => window.removeEventListener("e360:preselect-consultation", preselect);
  }, [consultations]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      if (window.scrollY > 80) setMobileMenuOpen(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile drawer open: lock background scroll and hide floating chrome/bottom nav (see index.css)
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.dataset.drawerOpen = "true";
    } else {
      delete document.body.dataset.drawerOpen;
    }
    return () => {
      delete document.body.dataset.drawerOpen;
    };
  }, [mobileMenuOpen]);

  // Keep the navigation drawer keyboard-operable and return visitors to its
  // trigger rather than leaving focus behind a closed layer.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const drawer = mobileMenuRef.current;
    const getFocusable = () => drawer
      ? Array.from(
          drawer.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => element.getClientRects().length > 0)
      : [];
    getFocusable()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }
      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mobileMenuButtonRef.current?.focus();
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!bookingConsultation) return;
    const dialog = bookingDialogRef.current;
    bookingCloseRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setBookingConsultation(null);
        setBookingSuccess(false);
        bookingReturnFocusRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [href]'
      ));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [bookingConsultation]);

  useEffect(() => {
    if (bookingConsultation) {
      document.body.dataset.dialogOpen = "true";
    } else {
      delete document.body.dataset.dialogOpen;
    }
    return () => {
      delete document.body.dataset.dialogOpen;
    };
  }, [bookingConsultation]);

  const closeBookingDialog = () => {
    setBookingConsultation(null);
    setBookingSuccess(false);
    bookingReturnFocusRef.current?.focus();
  };

  const openBookingDialog = (consultation: ConsultationItem) => {
    bookingReturnFocusRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    setBookingConsultation(consultation);
    setBookingSuccess(false);
    setBookingError("");
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-mobile-nav luxury-bg">
      <SEO
        title="Elevate360Official | Build Smarter. Grow Faster. Create Greater Impact."
        description="Elevate360Official empowers entrepreneurs, businesses, churches, nonprofits, healthcare providers, educators, and creators to grow through technology, artificial intelligence, education, and digital innovation."
        path="/"
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Oladele Oyeniyi",
            jobTitle: "Founder, Entrepreneur, Author, App Developer, Visual Artist, Music Producer",
            worksFor: { "@type": "Organization", name: "Elevate360Official" },
            url: "https://www.elevate360official.com/",
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Elevate360Official Digital Ecosystem",
            itemListElement: [
              { "@type": "SoftwareApplication", position: 1, name: "Bondedlove", applicationCategory: "LifestyleApplication" },
              { "@type": "SoftwareApplication", position: 2, name: "Healthwisesupport", applicationCategory: "HealthApplication" },
              { "@type": "Book", position: 4, name: "Healthwise: Stay Healthy" },
              { "@type": "Book", position: 5, name: "Together: Let There Be Love" },
              { "@type": "Book", position: 6, name: "One Clean Meal: A 7-Day Reset" },
            ],
          })}
        </script>
      </Helmet>
      {/* Navigation */}
      <nav
        data-testid="homepage-header"
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-gradient-to-b from-background/80 to-background/55 backdrop-blur-2xl border-white/10 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            : "bg-transparent border-white/5 py-4"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center h-16 md:h-20">
          <Link href="/" data-testid="link-nav-logo" className="flex items-center shrink-0">
            <img
              src="/brand/elevate360-header-logo-transparent.png"
              alt="Elevate360"
              className="h-20 w-[120px] md:h-24 md:w-36 object-contain"
            />
          </Link>

          <div className="hidden xl:flex items-center gap-3 whitespace-nowrap">
            <a href="#apps" data-testid="link-nav-apps" className="text-sm font-medium hover:text-primary transition-colors">
              {t("nav_apps")}
            </a>
            <a href="#books" data-testid="link-nav-books" className="text-sm font-medium hover:text-primary transition-colors">
              {t("nav_books")}
            </a>
            <Link href="/blog" data-testid="link-nav-blog" className="text-sm font-medium hover:text-primary transition-colors">
              {t("nav_blog")}
            </Link>
            <Link href="/work" data-testid="link-nav-work" className="text-sm font-medium hover:text-primary transition-colors">
              Work
            </Link>
            <Link href="/knowledge" data-testid="link-nav-knowledge" className="text-sm font-medium hover:text-primary transition-colors">
              Knowledge Center
            </Link>
            <Link href="/about-founder" data-testid="link-nav-founder" className="text-sm font-medium hover:text-primary transition-colors">
              Founder
            </Link>
            <Link href="/strategy-session" data-testid="link-nav-strategy" className="text-sm font-medium hover:text-primary transition-colors">
              Strategy Session
            </Link>
            <a href="#offers" data-testid="link-nav-offers"
              className="text-sm font-medium hover:text-primary transition-colors">
              Shop
            </a>
            <a href="/strategy-session" data-testid="link-nav-book"
              className="text-sm font-semibold px-4 py-1.5 rounded-full transition-all"
              style={{ background: "rgba(244,166,42,0.12)", color: "#F4A62A", border: "1px solid rgba(244,166,42,0.3)" }}>
              Book a Session
            </a>
            {/* Language switcher */}
            <div ref={langRef} className="relative" data-testid="lang-switcher">
              <button
                onClick={() => setLangOpen((o) => !o)}
                data-testid="button-lang-toggle"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-xs font-bold text-white/70 hover:text-white hover:border-white/30 transition-colors"
                aria-label="Select language"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                {LANGUAGES.find((l) => l.code === lang)?.native ?? "EN"}
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 transition-transform ${langOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-white/10 bg-background/95 backdrop-blur-2xl shadow-2xl overflow-hidden z-50">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      data-testid={`button-lang-${l.code}`}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-white/8 ${lang === l.code ? "text-primary font-semibold" : "text-white/70"}`}
                    >
                      <span>{l.label}</span>
                      <span className="text-xs font-bold opacity-50">{l.native}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <ContactDialog>
              <Button data-testid="button-get-in-touch" className="rounded-full px-4">
                {t("nav_contact")}
              </Button>
            </ContactDialog>
          </div>

          {/* Hamburger — mobile only */}
          <button
            ref={mobileMenuButtonRef}
            className="xl:hidden flex items-center justify-center w-10 h-10 rounded-full border border-white/15 hover:bg-white/8 transition-colors"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Backdrop: blocks interaction with page content while drawer is open */}
        {mobileMenuOpen && (
          <div
            aria-hidden="true"
            data-testid="mobile-drawer-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            className="xl:hidden fixed inset-0 z-[-1] bg-black/50 backdrop-blur-sm"
          />
        )}

        {/* Mobile drawer */}
        <div
          ref={mobileMenuRef}
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen}
          className={`xl:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? "max-h-[calc(100dvh-7rem)] border-t border-white/10 overflow-y-auto" : "max-h-0"
          }`}
        >
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1 bg-background/95 backdrop-blur-2xl">
            {[
              { href: "#apps", label: "Applications", icon: <Smartphone className="h-4 w-4" /> },
              { href: "#art-studio", label: "Art Studio", icon: <Palette className="h-4 w-4" /> },
              { href: "#music", label: "Music", icon: <Music className="h-4 w-4" /> },
              { href: "#books", label: "Publications", icon: <BookOpen className="h-4 w-4" /> },
              { href: "#offers", label: "Shop Offers", icon: <Zap className="h-4 w-4" /> },
              { href: "/strategy-session", label: "Book a Session", icon: <Calendar className="h-4 w-4" /> },
            ].map(({ href, label, icon }) => (
              <a
                key={href}
                href={href}
                data-testid={`link-mobile-nav-${label.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                <span className="text-primary">{icon}</span>
                {label}
              </a>
            ))}
            {[
              { href: "/work", label: "Work", icon: <Rocket className="h-4 w-4" /> },
              { href: "/knowledge", label: "Knowledge Center", icon: <BookOpen className="h-4 w-4" /> },
              { href: "/about-founder", label: "Founder", icon: <Sparkles className="h-4 w-4" /> },
              { href: "/strategy-session", label: "Strategy Session", icon: <Rocket className="h-4 w-4" /> },
            ].map(({ href, label, icon }) => (
              <Link
                key={href}
                href={href}
                data-testid={`link-mobile-nav-${label.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                <span className="text-primary">{icon}</span>
                {label}
              </Link>
            ))}
            {/* Mobile language picker */}
            <div className="pt-2 border-t border-white/10">
              <p className="px-4 pb-2 text-[10px] uppercase tracking-widest text-white/60 font-semibold">Language</p>
              <div className="grid grid-cols-4 gap-1">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setMobileMenuOpen(false); }}
                    data-testid={`button-mobile-lang-${l.code}`}
                    className={`py-2 rounded-lg text-xs font-bold transition-colors ${lang === l.code ? "bg-primary text-black" : "bg-white/5 text-white/60 hover:bg-white/10"}`}
                  >
                    {l.native}
                  </button>
                ))}
              </div>
            </div>
            <div className="pt-2 pb-1">
              <ContactDialog>
                <Button
                  data-testid="button-mobile-get-in-touch"
                  className="w-full rounded-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get in Touch
                </Button>
              </ContactDialog>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-28 sm:pt-36 md:pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Elevate360Official premium digital ecosystem hero background"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background"></div>
        </div>

        <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none flex justify-center opacity-[0.04] dark:opacity-[0.03]">
          <span className="text-[16rem] md:text-[28rem] lg:text-[40rem] font-heading font-black leading-none whitespace-nowrap text-primary select-none -tracking-[0.05em]">
            ELEVATE
          </span>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto text-center space-y-5 sm:space-y-6">
            <Link
              href="/strategy-session"
              data-testid="banner-revenue-strategy"
              className="group flex items-center justify-center gap-2 mx-auto max-w-2xl rounded-full px-4 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02]"
              style={{ background: "rgba(244,166,42,0.12)", color: "#F4A62A", border: "1px solid rgba(244,166,42,0.35)" }}
            >
              <span>🚀 AI Growth Strategy Session — Launch Offer $97</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              Innovating digital experiences
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
              Build Smarter. Grow Faster.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#ffe3a6] to-primary">
                Create Greater Impact.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 font-light mt-4">
              Founder-led websites, AI automation, and digital transformation for businesses and organizations ready to grow.
              Empowering lives through technology and words.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <ContactDialog>
                <button type="button" data-testid="button-home-request-estimate" className="btn-primary w-full sm:w-auto">
                  <Handshake className="h-5 w-5" aria-hidden="true" />
                  Request a Project Estimate
                </button>
              </ContactDialog>
              <Link href="/work" data-testid="button-home-selected-work" className="btn-secondary w-full sm:w-auto">
                Our Work <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/70">
              <a href="#apps" data-testid="button-explore-apps" className="hover:text-primary underline underline-offset-4">Explore Apps</a>
              <a href="#books" data-testid="button-view-publications" className="hover:text-primary underline underline-offset-4">View Publications</a>
            </div>
            <a
              href="#music"
              data-testid="button-home-music"
              className="mx-auto inline-flex max-w-full items-center gap-3 rounded-full border border-violet-400/30 bg-card/80 px-3 py-2 text-left text-sm font-semibold text-foreground hover:bg-violet-500/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            >
              <img src="/brand/elevate360-music.webp" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full object-cover" />
              <span>Listen to Elevate360Music</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Founder-led services: existing inquiry path, no new payment offers */}
      <section id="services" aria-labelledby="home-services-heading" className="py-14 sm:py-20 border-t border-white/10 bg-background scroll-mt-28" data-testid="home-service-pathways">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Work with Elevate360Official</p>
            <h2 id="home-services-heading" className="text-3xl md:text-4xl font-heading font-bold tracking-tight">Make your next digital investment count.</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">Choose the outcome that matters to your organization. We discuss your needs, scope, timeline and a tailored estimate before any commitment.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { Icon: TrendingUp, title: "Websites that work harder", description: "Modern responsive websites, clearer calls to action and practical customer inquiry journeys." },
              { Icon: Zap, title: "AI & workflow automation", description: "Reduce repetitive administration and make quote follow-up, intake and reporting more reliable." },
              { Icon: ShieldCheck, title: "Digital transformation", description: "Practical strategy, platform improvements and responsible technology implementation for growing teams." },
            ].map(({ Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-card p-6 flex flex-col gap-3">
                <Icon className="h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <ContactDialog>
              <button type="button" data-testid="button-service-estimate" className="btn-primary w-full sm:w-auto">Request a Project Estimate <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
            </ContactDialog>
            <a className="text-sm text-primary underline underline-offset-4 break-all" href="mailto:founder@elevate360official.com">founder@elevate360official.com</a>
          </div>
        </div>
      </section>

      {/* Sprint 70.1 — Who We Help (audience positioning) */}
      <WhoWeHelpSection />

      {/* Founder Authority Section */}
      <section className="py-20 border-t border-white/10" style={{ background: "hsl(220 50% 7%)" }} data-testid="section-founder-authority">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
            <div className="flex justify-center md:justify-start">
              <div className="w-44 md:w-52 overflow-hidden rounded-2xl border border-primary/30 bg-[#0d1a2e] shadow-xl">
                <img
                  src="/brand/elevate360-founder-portrait.webp"
                  alt="Oladele Oyeniyi — Founder of Elevate360Official"
                  width={800}
                  height={1200}
                  loading="lazy"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ background: "rgba(244,166,42,0.12)", color: "#F4A62A", border: "1px solid rgba(244,166,42,0.25)" }}>
                Meet the Founder
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3">Oladele Oyeniyi</h2>
              <p className="text-white/60 leading-relaxed max-w-2xl mb-6">
                Entrepreneur, app developer, author, visual artist, and music producer. The mind behind every
                Elevate360 product — building across technology, words, and art to{" "}
                <span style={{ color: "#F4A62A" }}>elevate the world, one product at a time.</span>
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link href="/about-founder" data-testid="button-home-about-founder"
                  className="btn-primary px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2">
                  About the Founder <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/strategy-session" data-testid="button-home-strategy-session"
                  className="px-6 py-2.5 rounded-full text-sm font-semibold border border-white/15 text-white/80 hover:bg-white/5 transition">
                  Book a Strategy Session
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-t border-white/8">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-center text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase mb-8">
            Elevate360 By The Numbers
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              target={2}
              label="Apps in Development"
              description="Purpose-built apps connecting, healing & inspiring"
              emoji="📱"
              delay="0ms"
            />
            <StatCard
              target={3}
              label="Books Published"
              description="Health, relationships & clean living on Amazon"
              emoji="📚"
              delay="100ms"
            />
            <StatCard
              target={1}
              label="Art Studio"
              description="Original digital art & prints on Etsy"
              emoji="🎨"
              delay="200ms"
            />
            <StatCard
              target={4}
              label="Music Genres"
              description="Afrobeat · Amapiano · R&B · Hip-Hop on Audiomack"
              emoji="🎵"
              delay="300ms"
            />
          </div>
        </div>
      </section>

      {/* YouTube Section */}
      <section id="youtube" className="py-20 border-t border-white/8" style={{ background: "hsl(220 50% 7%)" }}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10 reveal">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: "rgba(244,166,42,0.12)", color: "#F4A62A", border: "1px solid rgba(244,166,42,0.25)" }}>
              <Youtube className="h-3 w-3" />
              YouTube
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              {t("section_youtube")}
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">{t("section_youtube_sub")}</p>
          </div>
          <div className="max-w-3xl mx-auto reveal overflow-hidden rounded-3xl border border-white/10 bg-card shadow-2xl">
            <a
              href={youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the Elevate360 Official YouTube channel"
              data-testid="link-youtube-channel"
              className="group block rounded-t-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
            >
              <div className="bg-black">
                <img src="/brand/youtube/channel-banner.webp" alt="" width={1138} height={188}
                  loading="lazy" decoding="async" className="block h-auto w-full" />
              </div>
              <div className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-6">
                <img src="/brand/youtube/channel-avatar.webp" alt="" width={160} height={160}
                  loading="lazy" decoding="async" className="h-14 w-14 shrink-0 rounded-full object-cover sm:h-16 sm:w-16" />
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-heading font-bold leading-tight text-white sm:text-xl">Elevate360 Official</p>
                  <p className="mt-1 text-sm text-white/65">@Elevate360Official</p>
                </div>
                <span className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-red-700 px-4 text-sm font-semibold text-white transition group-hover:bg-red-600 sm:w-auto">
                  {t("cta_view_channel")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </a>
            <nav aria-label="Browse the YouTube channel" className="flex flex-wrap gap-x-5 px-4 border-y border-white/10 sm:px-6">
              {youtubeChannelTabs.map(({ label, path }) => (
                <a key={label} href={youtubeChannel + path} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-white/75 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  {label}
                </a>
              ))}
            </nav>
            <div className="px-4 py-4 sm:p-6">
              <h3 className="mb-3 text-sm font-semibold text-white">Featured Shorts</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {youtubeFeaturedShorts.map(({ id, image, title }) => (
                  <li key={id}>
                    <a href={`https://www.youtube.com/shorts/${id}`} target="_blank" rel="noopener noreferrer"
                      className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
                        <img src={`/brand/youtube/${image}.webp`} alt="" width={480} height={360} loading="lazy"
                          decoding="async" className="block aspect-[4/3] w-full object-cover" />
                        <span aria-hidden="true" className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/80 text-white transition group-hover:bg-red-700">
                          <Youtube className="h-4 w-4" />
                        </span>
                      </div>
                      <span className="mt-2 block text-sm font-medium leading-snug text-white/80 group-hover:text-white">{title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Updates / Innovation Vault: information only while apps are suspended */}
      <section id="apps" aria-labelledby="engineering-updates-heading" className="pt-16 pb-28 sm:py-20 bg-background border-t border-white/10 scroll-mt-28" data-testid="engineering-updates">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-5 reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Engineering Updates
            </span>
            <h2 id="engineering-updates-heading" className="text-3xl md:text-5xl font-heading font-bold tracking-tight">
              Inside the <span className="text-primary">Elevate360 Innovation Vault</span>
            </h2>
            <p className="text-lg font-medium text-foreground">
              Built with purpose. Refined with care. Released when ready.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Two digital experiences are undergoing private engineering, testing, and release-readiness reviews.
              They are not available for public use, and no launch dates have been announced.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch max-w-5xl mx-auto">
            {[
              {
                slug: "bonded-love",
                name: "Bonded Love",
                route: "/apps/bondedlove",
                image: appBondedlove,
                alt: "Bonded Love product preview",
                description: "A relationship-focused platform being developed for meaningful connections, with work underway on account safety and messaging reliability.",
              },
              {
                slug: "healthwise-support",
                name: "Healthwise Support",
                route: "/apps/healthwise",
                image: appHealthwise,
                alt: "Healthwise Support product preview",
                description: "A wellness-support experience in development, with attention to secure scheduling, privacy safeguards, and dependable service workflows.",
              },
            ].map((app, index) => (
              <article
                key={app.slug}
                data-testid={`innovation-vault-${app.slug}`}
                className={`relative overflow-hidden rounded-3xl border border-white/10 bg-card shadow-sm flex flex-col reveal reveal-delay-${index + 1}`}
              >
                <div className="relative h-52 sm:h-auto sm:aspect-[4/3] overflow-hidden lux-panel flex items-center justify-center p-5 sm:p-8">
                  <img src={app.image} alt={app.alt} loading="lazy" className="w-full h-full object-contain" />
                  <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/10 bg-background/85 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur-sm">
                    Development preview
                  </span>
                </div>
                <div className="p-6 sm:p-7 flex flex-1 flex-col gap-3 sm:gap-4">
                  <p className="inline-flex items-center self-start gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    In the Vault · Private Development
                  </p>
                  <h3 className="text-2xl font-bold font-heading">{app.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{app.description}</p>
                  <p className="text-xs text-muted-foreground" role="status">
                    Not available for public use
                  </p>
                  <a
                    href={app.route}
                    aria-label={`View ${app.name} project details`}
                    onClick={() => trackClick("app", app.name)}
                    className="btn-tertiary justify-center"
                  >
                    View project details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 mx-auto max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 px-6 py-7 text-center space-y-4" data-testid="innovation-vault-release-notice">
            <p className="font-heading text-lg font-semibold">
              We're not rushing the launch. We're building for reliability.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Both applications remain closed to public use. Each will be released only after its own
              engineering and operational readiness checks have passed. No launch date has been announced.
            </p>
            <a href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              Explore our work <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Art Studio Section */}
      <section id="art-studio" className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-amber-900/30 via-card to-card border border-amber-700/20 p-5 sm:p-8 md:p-12">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 lg:gap-12">
              <div className="w-full md:w-1/2 space-y-6 reveal-left">
                <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  <Palette className="h-4 w-4 mr-2" />
                  Now on Etsy
                </div>
                <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight">
                  Elevate360 <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                    Art Studio
                  </span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Shop storybook-inspired printable wall art, from expressive wildlife to quiet woodland scenes. Every featured piece is a digital download from Elevate360Art.
                </p>
                <ul className="space-y-3">
                  {[
                    "Printable wildlife and nature artwork",
                    "Shop digital downloads on Etsy",
                    "Ask about a custom art commission",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-foreground font-medium">
                      <div className="mr-3 h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">
                        ✓
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    href={etsyShop}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={openEtsyShop}
                    data-testid="link-etsy-shop"
                    className="btn-primary shadow-lg hover:shadow-xl"
                  >
                    <ExternalLink className="h-5 w-5" />
                    Visit Art Studio on Etsy
                  </a>
                  <button
                    onClick={() => setCommissionOpen(true)}
                    data-testid="button-open-commission"
                    className="btn-secondary"
                  >
                    <Palette className="h-5 w-5" />
                    Commission Custom Art
                  </button>
                </div>
              </div>

              <div className="w-full min-w-0 md:w-1/2 reveal-right">
                <div className="rounded-2xl border border-primary/25 bg-card shadow-xl">
                  <a href={etsyShop} target="_blank" rel="noopener noreferrer" aria-label="Open the Elevate360Official Etsy shop"
                    onClick={openEtsyShop} data-testid="link-etsy-storefront-preview"
                    className="group block overflow-hidden rounded-t-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <img src="/brand/etsy/shop-banner.webp" alt="" width={1280} height={320}
                      loading="lazy" decoding="async" className="block h-auto w-full bg-black" />
                    <div className="flex items-center gap-3 px-4 py-4">
                      <img src="/brand/etsy/shop-avatar.webp" alt="" width={144} height={144}
                        loading="lazy" decoding="async" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="break-words text-base font-bold leading-tight text-foreground">Elevate360Official</p>
                        <p className="mt-1 text-sm text-muted-foreground">Elevate360Art on Etsy</p>
                      </div>
                      <ExternalLink className="h-5 w-5 shrink-0 text-primary transition group-hover:brightness-125" aria-hidden="true" />
                    </div>
                  </a>
                  <div className="border-t border-white/10 px-4 py-4">
                    <h3 className="mb-3 text-sm font-semibold text-foreground">Featured digital prints</h3>
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3">
                      {etsyFeaturedArt.map(({ title, slug, image }) => (
                        <li key={slug}>
                          <a href={`https://www.etsy.com/listing/${slug}`} target="_blank" rel="noopener noreferrer"
                            onClick={() => trackClick("art", title)}
                            className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                            <img src={`/brand/etsy/${image}.webp`} alt="" width={480} height={480}
                              loading="lazy" decoding="async" className="block aspect-square w-full rounded-lg border border-white/10 bg-amber-950/10 object-cover transition group-hover:brightness-110" />
                            <span className="mt-2 block text-sm font-semibold leading-snug text-foreground">{title}</span>
                            <span className="mt-1 block text-xs text-muted-foreground">Digital download</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Music Section */}
      <section id="music" className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-violet-900/30 via-card to-card border border-violet-700/20 p-8 md:p-16">
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-violet-500/10 to-transparent rounded-full blur-3xl -translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-primary/8 to-transparent rounded-full blur-3xl translate-y-1/3 translate-x-1/3 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 lg:gap-20">
              <div className="w-full md:w-1/2 space-y-6 reveal-left">
                <div className="inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-300">
                  <Music className="h-4 w-4 mr-2" />
                  Now on Audiomack
                </div>
                <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight">
                  Elevate360 <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-[#ffe3a6] to-violet-400">
                    Music
                  </span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The sound of energy, elevation, and creative expression. Built under the Elevate360 brand, we release
                  vibe-rich music crafted for inspiration, momentum, and atmosphere. Press play and elevate your world.
                </p>
                <ul className="space-y-3">
                  {[
                    "Afrobeat, Amapiano & Highlife grooves",
                    "R&B, Neo-Soul & Chill vibes",
                    "Hip-Hop, Trap & Lo-Fi beats",
                    "Electronic, House & Dance energy",
                    "Original productions for every mood",
                    "New tracks released regularly",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-foreground font-medium">
                      <div className="mr-3 h-6 w-6 rounded-full bg-violet-500/10 flex items-center justify-center text-violet-300 text-sm">
                        ✓
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <a
                    href="https://audiomack.com/elevate360music"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick("music", "Audiomack")}
                    data-testid="link-audiomack"
                    className="btn-primary shadow-lg hover:shadow-xl"
                  >
                    <ExternalLink className="h-5 w-5" />
                    Listen on Audiomack
                  </a>
                </div>
              </div>

              <div className="w-full min-w-0 md:w-1/2">
                <HomepageMusicPlayer />
              </div>
            </div>
            <div className="relative z-10 mt-10 border-t border-violet-400/20 pt-8" data-testid="homepage-2027-music-releases">
              <div className="mb-6">
                <p className="text-xs font-bold tracking-widest uppercase text-violet-300 mb-2">2027 release calendar</p>
                <h3 className="text-2xl font-heading font-bold">Fresh sounds. New beginnings.</h3>
                <p className="mt-2 text-sm text-muted-foreground">Follow Elevate360Music on Audiomack for these scheduled releases and the existing catalog.</p>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {[
                  { title: "A Brighter Year (Happy New Year 2027)", image: "/brand/music/a-brighter-year-2027.jpg", date: "January 1, 2027", type: "Single · Afrobeats", description: "A celebration of fresh beginnings, hope and unity." },
                  { title: "SEVEN DAWNS | 2027", image: "/brand/music/seven-dawns-2027.jpg", date: "January 8, 2027", type: "Album · 8 tracks", description: "Seven genre-spanning tracks plus the Yoruba highlife bonus, Ìrètí Tuntun." },
                ].map((release) => (
                  <article key={release.title} className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-violet-400/20 bg-card/80 p-4">
                    <img src={release.image} alt={`${release.title} cover artwork`} width={160} height={160} loading="lazy" className="h-40 w-40 shrink-0 rounded-xl object-cover" />
                    <div className="min-w-0 flex flex-col gap-2">
                      <p className="text-xs text-violet-300 font-semibold">{release.type}</p>
                      <h4 className="font-heading text-lg font-bold break-words">{release.title}</h4>
                      <p className="text-sm text-muted-foreground">Release date: {release.date}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{release.description}</p>
                    </div>
                  </article>
                ))}
              </div>
              <a href="https://audiomack.com/elevate360music" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 underline underline-offset-4" data-testid="link-2027-release-artist" onClick={() => trackClick("music", "2027 releases")}>
                Follow Elevate360Music on Audiomack <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="books" className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-16 mb-16">
            <div className="w-full md:w-1/2 space-y-8 reveal-left">
              <div className="inline-flex items-center rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-sm font-medium text-orange-600 mb-2">
                Available on Amazon KDP
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight">
                Insights & Inspiration
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Explore Oladele Oyeniyi's books and recommended resources on Amazon. Shop published books, featured
                titles, and selected recommendations through the official Amazon storefront.
              </p>

              <ul className="space-y-4">
                {[
                  "Expertly researched content",
                  "Available in digital and physical formats",
                  "Actionable insights for personal growth",
                  "Shop paperback and Kindle editions on Amazon",
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-foreground font-medium">
                    <div className="mr-3 h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      ✓
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-col items-start gap-3">
                <a
                  href="https://a.co/d/0gRcYt8Q"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  onClick={() =>
                    trackRevenueEvent("affiliate_click", "book_sale", {
                      productName: "Amazon Influencer Storefront",
                      metadata: { source: "books_page", destination: "amazon_influencer_storefront" },
                    })
                  }
                  data-testid="link-amazon-storefront"
                  className="btn-primary min-h-[44px] inline-flex items-center"
                >
                  Shop My Books on Amazon
                </a>
                <a
                  href="https://www.amazon.com/shop/influencer-b46f99c6?ccs_id=22e1a1a9-5a73-4221-b161-07ba57018c1f"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  onClick={() =>
                    trackRevenueEvent("affiliate_click", "book_sale", {
                      productName: "Amazon Influencer Storefront",
                      metadata: { source: "books_page_author_link", destination: "amazon_influencer_storefront" },
                    })
                  }
                  data-testid="link-amazon-author-central"
                  className="inline-flex items-center min-h-[44px] text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
                >
                  View Author Profile on Amazon
                </a>
              </div>
            </div>

            <div className="w-full md:w-1/2 relative reveal-right">
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <img
                  src={featuredBook}
                  alt="Healthwise Stay Healthy book cover by Oladele Oyeniyi"
                  className="w-full h-auto rounded-xl shadow-xl transform translate-y-8 hover:-translate-y-2 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="space-y-4">
                  <img
                    src={bookTogether}
                    alt="Together Let There Be Love book cover by Oladele Oyeniyi"
                    className="w-full h-auto rounded-xl shadow-xl hover:-translate-y-2 transition-transform duration-500"
                    loading="lazy"
                  />
                  <img
                    src={bookOneCleanMeal}
                    alt="One Clean Meal A 7-Day Reset book cover by Oladele Oyeniyi"
                    className="w-full h-auto rounded-xl shadow-xl hover:-translate-y-2 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-tr from-[#F4A62A]/15 to-transparent rounded-[3rem] -rotate-6 scale-105 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Sprint 70.2 — Latest From Elevate360 (public feed: blog + offers + reviews) */}
      <LatestFromElevate360 />

      {/* Featured Book Section - Healthwise */}
      <section className="py-16 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="lux-card rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden reveal-scale">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 lg:gap-20">
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="relative group perspective-1000">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <img
                    src={featuredBook}
                    alt="Featured Elevate360Official publication by Oladele Oyeniyi"
                    className="relative w-64 md:w-72 h-auto rounded-md shadow-2xl transition-transform duration-700 group-hover:scale-[1.02] group-hover:-rotate-2"
                    loading="lazy"
                  />
                  <div className="absolute -top-4 -right-4">
                    <span className="badge-gold shadow-lg transform rotate-12 inline-block">Featured Release</span>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-2/3 space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="badge-gold">Featured Release</span>
                  <a
                    href="https://www.amazon.com/dp/B0GMBNPZC9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors"
                  >
                    View on Amazon
                  </a>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-widest text-primary uppercase mb-3">Health & Wellness</h3>
                  <h4 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight mb-4">
                    Healthwise: <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-500">
                      Stay Healthy
                    </span>
                  </h4>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Your body has been speaking to you for years. Are you finally ready to listen? Healthwise: A Practical
                  Guide to Understanding Your Body and Protecting Your Health walks you through how your body is
                  organized, why common symptoms appear, and how everyday choices quietly shape your long-term wellbeing.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <a
                    href="https://www.amazon.com/dp/B0GMBNPZC9"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick("book", "Healthwise: Stay Healthy")}
                    data-testid="link-buy-healthwise"
                    className="btn-primary"
                  >
                    Buy on Amazon
                  </a>
                  <a
                    href="https://www.amazon.com/dp/B0GMBNPZC9"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-preview-healthwise"
                    className="btn-secondary"
                  >
                    Preview on Amazon
                  </a>
                  <ShareButton
                    url="https://www.amazon.com/dp/B0GMBNPZC9"
                    title="Healthwise: Stay Healthy"
                    text="Check out 'Healthwise: Stay Healthy' on Amazon — a guide to understanding your body by Oladele Oyeniyi!"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Book Section - Together: Let There Be Love */}
      <section className="py-16 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="lux-card rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden reveal-scale reveal-delay-1">
            <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-to-br from-rose-400/5 to-transparent rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3"></div>

            <div className="relative z-10 flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-20">
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="relative group perspective-1000">
                  <div className="absolute -inset-4 bg-gradient-to-l from-rose-500/20 to-orange-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <img
                    src={bookTogether}
                    alt="Together Let There Be Love book cover by Oladele Oyeniyi"
                    className="relative w-64 md:w-72 h-auto rounded-md shadow-2xl transition-transform duration-700 group-hover:scale-[1.02] group-hover:rotate-2"
                    loading="lazy"
                  />
                  <div className="absolute -top-4 -left-4">
                    <span className="badge-gold shadow-lg transform -rotate-12 inline-block">Relationship Guide</span>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-2/3 space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="badge-gold">Relationship Guide</span>
                  <a
                    href="https://www.amazon.com/dp/B0G5DWG61V"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors"
                  >
                    View on Amazon
                  </a>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-widest text-rose-500 uppercase mb-3">
                    Relationships & Marriage
                  </h3>
                  <h4 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight mb-4">
                    Together: <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#ffe3a6] to-primary">
                      Let There Be Love
                    </span>
                  </h4>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Are you tired of feeling like roommates instead of soulmates? Together: Let There Be Love is a
                  practical, heart-centered relationship handbook for couples who are ready to build deeper connection,
                  healthier communication, and a love that actually lasts.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
                  <a
                    href="https://www.amazon.com/dp/B0G5DWG61V"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick("book", "Together: Let There Be Love")}
                    data-testid="link-buy-together"
                    className="btn-primary"
                  >
                    Buy on Amazon
                  </a>
                  <ShareButton
                    url="https://www.amazon.com/dp/B0G5DWG61V"
                    title="Together: Let There Be Love"
                    text="Check out 'Together: Let There Be Love' on Amazon — a relationship handbook for couples by Oladele Oyeniyi!"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Book Section - One Clean Meal */}
      <section className="py-16 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="lux-card rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden reveal-scale reveal-delay-2">
            <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-tl from-emerald-400/5 to-transparent rounded-full blur-3xl translate-y-1/3 translate-x-1/3"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 lg:gap-20">
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="relative group perspective-1000">
                  <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <img
                    src={bookOneCleanMeal}
                    alt="One Clean Meal A 7-Day Reset book cover by Oladele Oyeniyi"
                    className="relative w-64 md:w-72 h-auto rounded-md shadow-2xl transition-transform duration-700 group-hover:scale-[1.02] group-hover:-rotate-2"
                    loading="lazy"
                  />
                  <div className="absolute -bottom-4 -right-4">
                    <span className="badge-gold shadow-lg transform rotate-6 inline-block">New Release</span>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-2/3 space-y-6">
                <div>
                  <h3 className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">
                    Diet & Weight Loss
                  </h3>
                  <h4 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight mb-4">
                    One Clean Meal: <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9bd7c5] via-[#ffe3a6] to-[#9bd7c5]">
                      A 7-Day Reset
                    </span>
                  </h4>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Simple daily habits for better health & energy. Kickstart your wellness journey with actionable,
                  easy-to-follow steps to improve your diet without the overwhelm. Perfect for busy adults looking to
                  reset their health through manageable, one-meal-at-a-time changes.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
                  <a
                    href="https://www.amazon.com/dp/B0FSDTPVJC"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick("book", "One Clean Meal")}
                    data-testid="link-buy-onecleanmeal"
                    className="btn-primary"
                  >
                    Buy on Amazon
                  </a>
                  <ShareButton
                    url="https://www.amazon.com/dp/B0FSDTPVJC"
                    title="One Clean Meal: A 7-Day Reset"
                    text="Check out 'One Clean Meal: A 7-Day Reset' on Amazon — simple habits for better health by Oladele Oyeniyi!"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Comparison Table */}
      <section className="py-20 border-t border-white/8" style={{ background: "hsl(220 50% 7%)" }}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 reveal">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: "rgba(244,166,42,0.12)", color: "#F4A62A", border: "1px solid rgba(244,166,42,0.25)" }}>
              Overview
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">{t("section_compare")}</h2>
            <p className="text-white/50 max-w-xl mx-auto">{t("section_compare_sub")}</p>
          </div>
          <div className="overflow-x-auto reveal">
            <table className="w-full text-sm" data-testid="table-product-comparison">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-white/40 font-medium w-40">Feature</th>
                  {[
                    { name: "Bondedlove", emoji: "💑", color: "#F4A62A" },
                    { name: "Healthwisesupport", emoji: "🩺", color: "#22c55e" },
                    { name: "KDP Books", emoji: "📚", color: "#a78bfa" },
                    { name: "Etsy Art", emoji: "🎨", color: "#fb923c" },
                    { name: "Music", emoji: "🎵", color: "#f472b6" },
                  ].map(p => (
                    <th key={p.name} className="py-4 px-4 text-center font-semibold" style={{ color: p.color }}>
                      <div className="text-xl mb-1">{p.emoji}</div>
                      <div className="text-xs">{p.name}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Free to use", vals: ["Not available", "Not available", "See listing", "—", "Free stream"] },
                  { feature: "Platform", vals: ["In development", "In development", "Amazon", "Etsy", "Audiomack"] },
                  { feature: "Category", vals: ["Dating", "Health", "Books", "Digital art", "Music"] },
                  { feature: "In-app purchase", vals: ["Not enabled", "Not enabled", "Purchase", "Purchase", "—"] },
                  { feature: "Language", vals: ["In development", "In development", "English", "English", "Various"] },
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-white/5 ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                    <td className="py-3 px-4 text-white/50 font-medium">{row.feature}</td>
                    {row.vals.map((v, j) => (
                      <td key={j} className="py-3 px-4 text-center text-white/75">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Meet the Creator Section */}
      <section className="py-24 border-t border-white/10 relative overflow-hidden">
        {/* ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* eyebrow */}
          <div className="text-center mb-14 reveal">
            <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">The Founder</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight">Meet Oladele Oyeniyi</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center max-w-5xl mx-auto">

            {/* Left — avatar + identity card */}
            <div className="flex flex-col items-center md:items-start gap-7 reveal-left">
              {/* Avatar */}
              <div className="relative">
                <div className="w-44 md:w-52 rounded-[2.5rem] overflow-hidden border-2 border-primary/40 shadow-[0_0_60px_rgba(244,166,42,0.2)] ring-4 ring-primary/10">
                  <img
                    src="/brand/elevate360-founder-portrait.webp"
                    alt="Oladele Oyeniyi — Elevate360Official"
                    width={800}
                    height={1200}
                    className="w-full h-auto object-contain"
                    loading="lazy"
                  />
                </div>
                {/* verified badge */}
                <div className="absolute -bottom-3 -right-3 bg-primary text-[#070b13] text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  ✦ Founder & Creator
                </div>
              </div>

              {/* Role chips */}
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {["Entrepreneur", "Author", "App Developer", "Visual Artist", "Music Producer"].map((role) => (
                  <span key={role} className="badge-gold text-xs px-3 py-1">{role}</span>
                ))}
              </div>

              {/* Social row */}
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/officialelevate360/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-creator-instagram"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@Elevate360Official"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-creator-youtube"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://www.etsy.com/shop/Elevate360Official"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-creator-etsy"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                  aria-label="Etsy"
                >
                  <Palette className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right — story + timeline */}
            <div className="space-y-8 reveal-right">
              <div className="space-y-4">
                <p className="text-lg md:text-xl text-foreground/90 leading-relaxed">
                  Oladele Oyeniyi is the creative force behind <span className="text-primary font-semibold">Elevate360Official</span> — a multi-disciplinary brand built on a single belief: that technology, words, and art can genuinely improve people's lives.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  From building mobile apps that strengthen relationships and support wellness, to writing books that guide readers toward healthier bodies and stronger bonds — and crafting visual art that speaks where words can't — every Elevate360 product is designed with intention, not just ambition.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  "Elevate the world, one product at a time." That's not a slogan — it's the operating principle behind everything we build.
                </p>
              </div>

              {/* Milestone timeline */}
              <div className="space-y-0 border-l-2 border-primary/30 pl-5">
                {[
                  { year: "2023", event: "Founded Elevate360Official and launched the first mobile app, Bondedlove." },
                  { year: "2024", event: "Published first Amazon KDP book. Opened the Elevate360 Art Studio on Etsy." },
                  { year: "2025", event: "Expanded wellness app development. Published 2 additional books. Launched Audiomack music channel." },
                  { year: "2026", event: "Scaling the brand globally — growing across apps, books, and music." },
                ].map(({ year, event }) => (
                  <div key={year} className="relative pb-7 last:pb-0">
                    <div className="absolute -left-[1.65rem] top-1 w-4 h-4 rounded-full bg-primary/30 border-2 border-primary flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </div>
                    <p className="text-xs font-bold text-primary tracking-widest uppercase mb-1">{year}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{event}</p>
                  </div>
                ))}
              </div>

              {/* Mini stat row */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                {[
                  { n: "2", label: "Apps in Development" },
                  { n: "3", label: "Books Published" },
                  { n: "1", label: "Founder" },
                ].map(({ n, label }) => (
                  <div key={label} className="lux-card rounded-2xl p-4 text-center">
                    <p className="text-2xl font-heading font-extrabold text-primary">{n}</p>
                    <p className="text-xs text-muted-foreground mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {(() => {
        const faqs = [
          {
            q: "What is Elevate360Official?",
            a: "Elevate360Official is a multi-disciplinary digital brand founded by Oladele Oyeniyi. It spans mobile apps, Amazon KDP books, original music on Audiomack, and a visual art studio on Etsy — all built around the mission of empowering lives through technology, creativity, and words.",
          },
          {
            q: "Who is behind the brand?",
            a: "The brand is founded and led by Oladele Oyeniyi — an entrepreneur, author, app developer, visual artist, and music producer. Every product under Elevate360 is personally crafted with intention and purpose.",
          },
          {
            q: "Are the mobile apps free to use?",
            a: "Neither app is currently available for public use. Visit each project page for confirmed availability and pricing when announced.",
          },
          {
            q: "What platforms are the apps available on?",
            a: "Both applications remain in private development. No public download links or release dates have been announced.",
          },
          {
            q: "Where can I buy Elevate360 books?",
            a: "All books are available on Amazon in both paperback and Kindle formats. Visit the Publications section above or search for the titles on Amazon — Healthwise: Stay Healthy, Together: Let There Be Love, and One Clean Meal.",
          },
          {
            q: "Are the books available as ebooks?",
            a: "Yes. All three titles are available as Kindle ebooks on Amazon, making them instantly accessible on any device. Paperback editions are also available for those who prefer a physical copy.",
          },
          {
            q: "Can I commission custom artwork?",
            a: "Absolutely! The Elevate360 Art Studio accepts commissions for custom digital art and prints. Visit the Etsy shop at elevate360official.com/links or use the contact form on this site to discuss your project.",
          },
          {
            q: "What art formats are available?",
            a: "Digital downloads and print-on-demand physical prints are both available through the Etsy shop. Custom sizes and formats can be arranged — reach out via the contact form to discuss your needs.",
          },
          {
            q: "Where can I listen to Elevate360 music?",
            a: "Elevate360 music is available on Audiomack under the name Elevate360Music. Use the player in the Music section above to listen here, or search 'elevate360music' on Audiomack.",
          },
          {
            q: "How do I stay updated on new releases?",
            a: "Subscribe to the Elevate360 newsletter using the form at the bottom of this page. You'll be the first to know about new app features, book launches, music drops, and exclusive content.",
          },
        ];

        return (
          <FAQSection faqs={faqs} />
        );
      })()}

      {/* ── Offers / Buy Now (loading skeleton) ── */}
      {offersLoading && offers.length === 0 && (
        <section className="py-20 border-t border-white/8" style={{ background: "hsl(220 50% 8%)" }} aria-busy="true" data-testid="skeleton-offers">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <div className="h-6 w-32 mx-auto rounded-full bg-white/5 animate-pulse mb-4" />
              <div className="h-9 w-72 mx-auto rounded bg-white/5 animate-pulse" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className="lux-card p-6 h-64 animate-pulse">
                  <div className="h-10 w-10 rounded bg-white/5 mb-4" />
                  <div className="h-5 w-3/4 rounded bg-white/5 mb-3" />
                  <div className="h-3 w-full rounded bg-white/5 mb-2" />
                  <div className="h-3 w-2/3 rounded bg-white/5" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Offers / Buy Now ── */}
      {offers.length > 0 && (
        <section id="offers" className="py-20 border-t border-white/8" style={{ background: "hsl(220 50% 8%)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 reveal">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ background: "rgba(244,166,42,0.12)", color: "#F4A62A", border: "1px solid rgba(244,166,42,0.25)" }}>
                Digital Offers
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Instant Access Products</h2>
              <p className="text-white/50 max-w-xl mx-auto">Pick an offer, pay securely via Stripe, and we'll deliver within the promised timeframe — no waiting, no gatekeeping.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
              {offers.map((offer) => {
                const icon = offer.metadata?.icon ?? "✨";
                const isHighlight = offer.metadata?.highlight === "true";
                const deliveryDays = offer.metadata?.deliveryDays;
                const priceLabel = `$${(offer.amount / 100).toFixed(0)}`;

                return (
                  <div key={offer.priceId}
                    className="lux-card flex flex-col p-6 gap-4 hover:-translate-y-1 transition-transform duration-200 relative"
                    data-testid={`card-offer-${offer.productId}`}
                    style={isHighlight ? { borderColor: "rgba(244,166,42,0.4)" } : {}}>
                    {isHighlight && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap"
                        style={{ background: "#F4A62A", color: "#0d1a2e" }}>
                        Most Popular
                      </span>
                    )}
                    <div className="text-4xl">{icon}</div>
                    <div>
                      <h3 className="text-white font-heading font-bold text-lg leading-tight">{offer.name}</h3>
                      {deliveryDays && (
                        <p className="text-[11px] text-white/30 mt-0.5 uppercase tracking-wide">Delivered in {deliveryDays} day{deliveryDays !== "1" ? "s" : ""}</p>
                      )}
                    </div>
                    <p className="text-white/50 text-sm flex-1">{offer.description}</p>
                    <div className="flex items-end justify-between mt-auto pt-2">
                      <span className="text-2xl font-bold" style={{ color: "#F4A62A" }}>{priceLabel}</span>
                      <span className="text-white/30 text-xs">USD · one-time</span>
                    </div>
                    <Link
                      href="/pricing"
                      data-testid={`btn-buy-${offer.productId}`}
                      className="btn-primary w-full mt-1 flex items-center justify-center gap-2 text-sm"
                    >
                      Buy Now →
                    </Link>
                  </div>
                );
              })}
            </div>
            <p className="text-center text-white/25 text-xs mt-8">Secure payments powered by Stripe · All transactions encrypted</p>
          </div>
        </section>
      )}

      {/* ── Book a Session (loading skeleton) ── */}
      {consultationsLoading && consultations.length === 0 && (
        <section className="py-20 border-t border-white/8" style={{ background: "hsl(220 50% 7%)" }} aria-busy="true" data-testid="skeleton-consultations">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <div className="h-6 w-28 mx-auto rounded-full bg-white/5 animate-pulse mb-4" />
              <div className="h-9 w-80 mx-auto rounded bg-white/5 animate-pulse" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className="lux-card p-6 h-64 animate-pulse">
                  <div className="h-4 w-20 rounded-full bg-white/5 mb-4" />
                  <div className="h-5 w-3/4 rounded bg-white/5 mb-3" />
                  <div className="h-3 w-full rounded bg-white/5 mb-2" />
                  <div className="h-3 w-1/2 rounded bg-white/5" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Book a Session ── */}
      {consultations.length > 0 && (
        <section id="book-session" className="py-20 border-t border-white/8" style={{ background: "hsl(220 50% 7%)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 reveal">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ background: "rgba(244,166,42,0.12)", color: "#F4A62A", border: "1px solid rgba(244,166,42,0.25)" }}>
                Book a Session
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Work 1-on-1 With Oladele</h2>
              <p className="text-white/50 max-w-xl mx-auto">Strategy, creativity, and execution — tailored to your goals. Choose a session type below and secure your spot.</p>
            </div>

            <ConsultationGrid
              consultations={consultations}
              onBook={openBookingDialog}
            />
          </div>
        </section>
      )}

      {/* Booking Modal */}
      {bookingConsultation && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) closeBookingDialog(); }}
        >
          <div
            ref={bookingDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-dialog-title"
            className="lux-card w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 id="booking-dialog-title" className="font-heading font-bold text-white text-xl">{bookingConsultation.title}</h3>
                <p className="text-white/40 text-sm mt-1 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />{bookingConsultation.duration} min
                  &nbsp;·&nbsp;
                  <span style={{ color: "#F4A62A" }}>
                    {bookingConsultation.price === 0 ? "Free" : `$${(bookingConsultation.price / 100).toFixed(0)}`}
                  </span>
                </p>
              </div>
              <button ref={bookingCloseRef} type="button" data-testid="btn-close-booking-modal"
                onClick={closeBookingDialog}
                aria-label="Close booking dialog"
                className="min-w-11 min-h-11 text-white/40 hover:text-white transition-colors p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingSuccess ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-14 h-14 mx-auto mb-4" style={{ color: "#22c55e" }} />
                <h4 className="text-white font-heading font-bold text-lg mb-2">Booking Request Sent!</h4>
                <p className="text-white/50 text-sm">We'll confirm your session within 24 hours. Check your email for a confirmation.</p>
                <button data-testid="btn-booking-done"
                  onClick={closeBookingDialog}
                  className="btn-primary mt-6 px-8">Done</button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
                <div>
                  <label htmlFor="booking-name" className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-1">Your Name *</label>
                  <input id="booking-name" data-testid="input-booking-name"
                    required value={bookingForm.name}
                    onChange={(e) => setBookingForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#F4A62A]/50" />
                </div>
                <div>
                  <label htmlFor="booking-email" className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-1">Email Address *</label>
                  <input id="booking-email" data-testid="input-booking-email"
                    type="email" required value={bookingForm.email}
                    onChange={(e) => setBookingForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#F4A62A]/50" />
                </div>
                <div>
                  <label htmlFor="booking-date" className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-1">Preferred Date/Time</label>
                  <input id="booking-date" data-testid="input-booking-date"
                    type="text" value={bookingForm.preferredDate}
                    onChange={(e) => setBookingForm(f => ({ ...f, preferredDate: e.target.value }))}
                    placeholder="e.g. Weekdays after 3pm EST"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#F4A62A]/50" />
                </div>
                <div>
                  <label htmlFor="booking-message" className="block text-white/60 text-xs font-semibold uppercase tracking-wide mb-1">Tell Us Your Goal</label>
                  <textarea id="booking-message" data-testid="input-booking-message"
                    rows={3} value={bookingForm.message}
                    onChange={(e) => setBookingForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="What would you like to accomplish in this session?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#F4A62A]/50 resize-none" />
                </div>
                {bookingError && <p role="alert" className="text-red-400 text-sm">{bookingError}</p>}
                <button data-testid="btn-submit-booking"
                  type="submit" disabled={bookingSubmitting}
                  className="btn-primary w-full mt-1 flex items-center justify-center gap-2">
                  {bookingSubmitting ? "Sending…" : <><Calendar className="w-4 h-4" /> Confirm Booking</>}
                </button>
                <p className="text-white/30 text-xs text-center">We'll email you within 24 hours to confirm the session.</p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ── Trust & Security band ── */}
      <section id="trust" className="py-16 border-t border-white/8" style={{ background: "hsl(220 50% 6%)" }} data-testid="section-trust">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: "rgba(244,166,42,0.12)", color: "#F4A62A", border: "1px solid rgba(244,166,42,0.25)" }}>
              Why Elevate360
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-tight text-white">
              Premium, secure, and founder-led
            </h2>
            <p className="text-white/50 text-base mt-3">
              Every session and purchase is handled with the same care we put into our products.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: ShieldCheck, title: "Secure checkout", body: "Payments processed by Stripe with bank-grade encryption. We never store your card details." },
              { icon: UserCheck, title: "Founder-led", body: "You work directly with the Elevate360 founder — no hand-offs, no junior account managers." },
              { icon: Lock, title: "Privacy first", body: "Your information stays private. We never sell your data and only contact you about your request." },
              { icon: Sparkles, title: "AI-augmented", body: "Sessions are sharpened by the Elevate360 AI ecosystem for faster, deeper, more actionable insight." },
            ].map((item, i) => (
              <div
                key={i}
                className="lux-card p-6 flex flex-col gap-3 reveal"
                data-testid={`card-trust-${i}`}
                style={{ borderTop: "2px solid rgba(244,166,42,0.25)" }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(244,166,42,0.12)" }}>
                  <item.icon className="w-5 h-5" style={{ color: "#F4A62A" }} />
                </div>
                <h3 className="text-white font-heading font-bold text-base leading-tight">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work With Me Section */}
      <section id="collaborate" className="py-20 border-t border-white/8" style={{ background: "linear-gradient(180deg, hsl(220 50% 8%) 0%, hsl(220 50% 6%) 100%)" }}>
        <div className="container mx-auto px-4 md:px-6">

          {/* Heading */}
          <div className="text-center mb-14 reveal">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: "rgba(244,166,42,0.12)", color: "#F4A62A", border: "1px solid rgba(244,166,42,0.25)" }}>
              <Zap className="h-3 w-3" />
              Collaborate
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight text-white mb-4">
              Let's Build Something<br className="hidden md:block" />{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">Together</span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Elevate360Official is open to meaningful partnerships across apps, music, books, and art.
              Whether you're a brand, creator, or organisation — let's create real impact.
            </p>
          </div>

          {/* Collaboration cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
            {[
              {
                Icon: Handshake,
                color: "#F4A62A",
                bg: "rgba(244,166,42,0.08)",
                title: "Brand Partnerships",
                desc: "Reach an engaged global audience of wellness seekers, couples, creators, and book lovers across our apps, publications, and social channels.",
              },
              {
                Icon: Music,
                color: "#a78bfa",
                bg: "rgba(167,139,250,0.08)",
                title: "Music Features & Licensing",
                desc: "Collaborate on original tracks, license existing music for your projects, or co-create with Elevate360Music on upcoming releases.",
              },
              {
                Icon: Smartphone,
                color: "#38bdf8",
                bg: "rgba(56,189,248,0.08)",
                title: "App Development Consulting",
                desc: "Leverage hands-on experience building BondedLove and Healthwise Support to get strategic guidance on your own digital product.",
              },
              {
                Icon: Mic,
                color: "#22c55e",
                bg: "rgba(34,197,94,0.08)",
                title: "Media & Speaking",
                desc: "Book Oladele Oyeniyi for podcast interviews, blog features, panel discussions, or keynote talks on entrepreneurship, tech, and creative business.",
              },
            ].map(({ Icon, color, bg, title, desc }) => (
              <div
                key={title}
                className="lux-card reveal group hover:-translate-y-1 transition-transform duration-300"
                data-testid={`card-collaborate-${title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: bg, border: `1px solid ${color}30` }}
                  >
                    <Icon className="h-6 w-6" style={{ color }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-heading mb-2">{title}</h3>
                    <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA strip */}
          <div className="text-center reveal">
            <p className="text-white/50 text-sm mb-5">
              All enquiries welcome — response within 48 hours.
            </p>
            <ContactDialog>
              <button
                data-testid="button-collaboration-cta"
                className="btn-primary text-base px-8 py-3 shadow-lg shadow-primary/20 hover:shadow-primary/40"
              >
                <Handshake className="h-5 w-5" />
                Start a Conversation
              </button>
            </ContactDialog>
          </div>

        </div>
      </section>

      {/* Phase 72.6 — Flagship work & collaborations showcase */}
      <FlagshipWorkSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-[#070b13] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-6 text-white reveal">
            Ready to Elevate Your Experience?
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10">
            Subscribe to stay updated on new apps, book releases, and exclusive content from Elevate360.
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#070b13] border-t border-white/8 pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">

          {/* Main grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">

            {/* Brand column */}
            <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
              <img
                src="/brand/elevate360-header-logo-transparent.png"
                alt="Elevate360Official"
                className="h-28 w-[168px] max-w-full object-contain object-left"
              />
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[220px]">
                Empowering lives through technology, creativity, and words. By Oladele Oyeniyi.
              </p>
              <Link
                href="/links"
                data-testid="link-footer-linkinbio"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-[#ffb84d] transition-colors"
              >
                🔗 All Links · elevate360official.com/links
              </Link>
              {/* Social icons */}
              <div className="flex items-center gap-3 pt-1">
                {[
                  { href: "https://www.instagram.com/officialelevate360/", Icon: Instagram, label: "Instagram", testid: "link-instagram" },
                  { href: "https://www.youtube.com/@Elevate360Official", Icon: Youtube, label: "YouTube", testid: "link-youtube" },
                  { href: "https://audiomack.com/elevate360music", Icon: Music, label: "Audiomack", testid: "link-audiomack-footer" },
                  { href: "https://www.etsy.com/shop/Elevate360Official", Icon: Palette, label: "Etsy", testid: "link-etsy" },
                ].map(({ href, Icon, label, testid }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    data-testid={testid}
                    className="w-9 h-9 rounded-full border border-white/12 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Explore column */}
            <div className="flex flex-col gap-3">
              <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase mb-1">Explore</p>
              {[
                { href: "#apps", label: "Applications" },
                { href: "#art-studio", label: "Art Studio" },
                { href: "#music", label: "Music" },
                { href: "#books", label: "Publications" },
              ].map(({ href, label }) => (
                <a key={label} href={href} data-testid={`link-footer-${label.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors">{label}</a>
              ))}
              <Link href="/work" data-testid="link-footer-work"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors">Work</Link>
              <ContactDialog>
                <button data-testid="button-footer-contact"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left cursor-pointer">
                  Get in Touch
                </button>
              </ContactDialog>
            </div>

            {/* Apps column */}
            <div className="flex flex-col gap-3">
              <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase mb-1">Our Apps</p>
              {[
                { href: "/apps/bondedlove", label: "Bondedlove" },
                { href: "/apps/healthwise", label: "Healthwisesupport" },
              ].map(({ href, label }) => (
                <Link key={label} href={href}
                  data-testid={`link-footer-app-${label.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group">
                  {label}
                </Link>
              ))}
            </div>

            {/* Books column */}
            <div className="flex flex-col gap-3">
              <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase mb-1">Books</p>
              {[
                { href: "https://www.amazon.com/dp/B0GMBNPZC9", label: "Healthwise: Stay Healthy" },
                { href: "https://www.amazon.com/dp/B0G5DWG61V", label: "Together: Let There Be Love" },
                { href: "https://www.amazon.com/dp/B0FSDTPVJC", label: "One Clean Meal" },
                { href: "https://www.amazon.com/stores/Oladele-Oyeniyi/author/B0GCMSCWPV", label: "Author Central →" },
              ].map(({ href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  data-testid={`link-footer-book-${label.toLowerCase().replace(/[\s:]+/g, "-")}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group">
                  {label}
                  <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-60 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs text-muted-foreground/60">
              © {new Date().getFullYear()} Elevate360Official · Oladele Oyeniyi · All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/40 italic">
              Elevate the world, one product at a time.
            </p>
          </div>
        </div>
      </footer>

      <CommissionDialog open={commissionOpen} onClose={() => setCommissionOpen(false)} />
    </div>
  );
}
