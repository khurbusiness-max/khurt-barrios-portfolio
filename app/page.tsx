"use client";

import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence, useScroll, useSpring, useInView, useMotionValue, useMotionValueEvent, useTransform, animate } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  Clock,
  ShieldCheck,
  Building2,
  Clapperboard,
  Film,
  Globe,
  Instagram,
  Mail,
  Menu,
  Moon,
  Sun,
  MessageCircle,
  MonitorSmartphone,
  PenTool,
  Quote,
  Play,
  Send,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    title: "AI UGC Ad Editing",
    icon: Sparkles,
    copy: "AI-powered UGC ads for TikTok, Reels & paid social — hooks, captions, and pacing engineered to convert viewers into buyers.",
    badge: "Most Popular",
    tags: ["TikTok & Reels", "Meta Ads", "Hook testing", "AI avatars"],
  },
  {
    title: "High-Retention Editing",
    icon: Clapperboard,
    copy: "Hook-first edits with sharp pacing, clean captions, and story-driven structure that keeps viewers watching until the end.",
    badge: null,
    tags: ["Shorts", "Captions", "Pacing"],
  },
  {
    title: "Real Estate Cinematics",
    icon: Building2,
    copy: "Cinematic property walkthroughs, luxury listing edits, and high-converting real estate social content for premium brands.",
    badge: null,
    tags: ["Walkthroughs", "Listings", "Reels"],
  },
  {
    title: "Web Development",
    icon: Globe,
    copy: "Clean, fast, conversion-focused websites and landing pages built with Next.js, React, and modern stacks.",
    badge: null,
    tags: ["Next.js", "Landing pages", "SEO"],
  },
  {
    title: "Graphic Design & Creatives",
    icon: PenTool,
    copy: "Thumbnails, posters, ad creatives, carousels, and brand visuals that stop the scroll and sell your product.",
    badge: null,
    tags: ["Thumbnails", "Ad creatives", "Carousels"],
  },
  {
    title: "App Development",
    icon: MonitorSmartphone,
    copy: "Custom mobile and web app builds — from MVPs to full-featured products with clean UI and solid code.",
    badge: null,
    tags: ["MVPs", "Mobile UI", "Web apps"],
  },
];

interface PortfolioFeature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  copy: string;
}

interface PortfolioSlide {
  eyebrow: string;
  titleWhite: string;
  titleGold: string;
  description: string;
  features: PortfolioFeature[];
  link: string;
  results?: { value: string; label: string }[];
}

const portfolioSlides: PortfolioSlide[] = [
  {
    eyebrow: "UGC Content",
    titleWhite: "UGC CONTENT",
    titleGold: "EDITING",
    description:
      "Authentic, high-retention UGC content built for TikTok, Reels, and social media that connects, engages, and converts.",
    features: [
      { icon: Target, title: "STRONG HOOKS", copy: "Attention-grabbing openings that stop the scroll cold." },
      { icon: Film, title: "ENGAGING CAPTIONS", copy: "Text overlays that keep viewers watching until the end." },
      { icon: Zap, title: "SMOOTH PACING", copy: "Fast cuts, seamless transitions, and story-driven edits." },
      { icon: TrendingUp, title: "BUILT FOR ENGAGEMENT", copy: "Optimized for retention, saves, shares, and conversions." },
    ],
    link: "https://drive.google.com/drive/folders/1t5FciMj3t47mY6ec8YJgThfJoEZ8BgXq?usp=sharing",
  },
  {
    eyebrow: "AI Videos",
    titleWhite: "AI UGC",
    titleGold: "VIDEOS",
    description:
      "AI-powered video ads built for scale. Using cutting-edge tools to create cinematic, conversion-focused content at speed.",
    features: [
      { icon: Sparkles, title: "AI-GENERATED", copy: "Cutting-edge AI tools for product showcases and brand stories." },
      { icon: Zap, title: "SCALE FAST", copy: "Multiple ad variations and formats produced at speed." },
      { icon: Target, title: "CONVERSION FOCUSED", copy: "Each clip engineered for click-through and buyer action." },
      { icon: TrendingUp, title: "VIRAL POTENTIAL", copy: "Engineered with trending hooks and platform algorithms in mind." },
    ],
    link: "https://drive.google.com/drive/folders/1CxYmWGwOLtFf0mRTJLWnq6olq-jIkMLG?usp=sharing",
  },
  {
    eyebrow: "Real Estate",
    titleWhite: "REAL ESTATE",
    titleGold: "CINEMATICS",
    description:
      "Luxury property videos and real estate marketing content that sell the dream before buyers even step through the door.",
    features: [
      { icon: Building2, title: "CINEMATIC QUALITY", copy: "Smooth transitions and premium pacing for luxury listings." },
      { icon: Film, title: "SOCIAL REELS", copy: "Short-form property content built for Instagram and TikTok." },
      { icon: Target, title: "DRIVE INQUIRIES", copy: "Compelling visuals that push viewers to contact and book viewings." },
      { icon: Zap, title: "FAST TURNAROUND", copy: "Quick delivery without ever compromising on premium quality." },
    ],
    link: "https://drive.google.com/drive/folders/1KxwM4Q2_v0kTe_395385LHUItXy0e66z?usp=sharing",
  },
  {
    eyebrow: "Web & Apps",
    titleWhite: "WEB &",
    titleGold: "APP BUILDS",
    description:
      "Clean, fast, conversion-focused websites and mobile apps. From landing pages to full product builds with modern tech.",
    features: [
      { icon: Globe, title: "MODERN STACK", copy: "Built with Next.js, React, and cutting-edge web technologies." },
      { icon: MonitorSmartphone, title: "FULLY RESPONSIVE", copy: "Pixel-perfect across desktop, tablet, and mobile devices." },
      { icon: Zap, title: "FAST PERFORMANCE", copy: "Optimized for Core Web Vitals and lightning-fast load times." },
      { icon: Target, title: "CONVERSION READY", copy: "Designed to turn every visitor into a lead or paying customer." },
    ],
    link: "#contact",
  },
];

// Slugs that have an uploaded, watermarked video in /public/videos
const videoSlugs = new Set<string>([
  "2d-animation-1", "2d-animation-2", "2d-animation-3", "ai-podcast-1", "ai-podcast-2",
  "ai-podcast-3", "ai-podcast-4", "ai-singing-1", "ai-singing-2", "ai-singing-3",
  "ai-ugc-1", "ai-ugc-2", "ai-ugc-3", "ai-ugc-4", "claymation-1",
  "claymation-2", "claymation-3", "skeleton-1", "skeleton-2", "skeleton-3",
  "talking-object-1", "talking-object-2", "vsl-1", "vsl-2", "vsl-3",
  "zack-d-films-1", "zack-d-films-2",
]);

const aiStyles = [
  { id: "ai-ugc", title: "AI UGC", count: 4 },
  { id: "talking-object", title: "Talking Object", count: 3 },
  { id: "vsl", title: "VSLs", count: 3 },
  { id: "2d-animation", title: "2D Animation", count: 3 },
  { id: "skeleton", title: "Skeleton", count: 3 },
  { id: "zack-d-films", title: "Zack D Films", count: 2 },
  { id: "ai-podcast", title: "AI Podcast", count: 4 },
  { id: "ai-singing", title: "AI Singing", count: 3 },
  { id: "claymation", title: "Claymation", count: 3 },
];

const brands = [
  { name: "SMDC", role: "Real Estate", logo: "/images/logos/smdc.png" },
  { name: "ABCLOTHING", role: "TikTok Ads", logo: "/images/logos/abclothing.png" },
  { name: "Organic Shirt", role: "TikTok Ads", logo: "/images/logos/organic-shirt.png" },
  { name: "MX Studio", role: "Video Editor", logo: "/images/logos/mx-studio.png" },
  { name: "Luxa Brush", role: "Video Editor", logo: "/images/logos/luxa-brush.png" },
  { name: "WRLD KICKS", role: "UGC & Filming", logo: "/images/logos/wrld-kicks.png" },
  { name: "TLC Trading", role: "Video Editor", logo: "/images/logos/tlc-trading.png" },
  { name: "Tigrox", role: "UGC AI Ads", logo: "/images/logos/tigrox.png" },
  { name: "Khursha", role: "AI Skincare", logo: "/images/logos/khursha.png" },
  { name: "ADSCrafters", role: "Owner / Creative Lead", logo: "/images/logos/adscrafters.png" },
  { name: "More Businesses", role: "Graphic Design", logo: "/images/logos/more-business.png" },
];

const stats = [
  { value: "4+", label: "Years Experience", icon: BriefcaseBusiness },
  { value: "50+", label: "Clients Served", icon: Users },
  { value: "300+", label: "Projects Completed", icon: BarChart3 },
  { value: "100M+", label: "Views Generated", icon: TrendingUp },
];

const testimonials = [
  {
    quote: "Khurt delivered exceptional work. The edits were clean, engaging, and exactly what we needed.",
    client: "SMDC Marketing Team",
    role: "Real Estate",
    logo: "/images/logos/smdc.png",
  },
  {
    quote: "The TikTok ad creatives were clean, on-brand, and easy to use for our campaigns. Great work and smooth communication.",
    client: "ABCLOTHING Lifestyle",
    role: "TikTok Ads",
    logo: "/images/logos/abclothing.png",
  },
  {
    quote: "Khurt created engaging content that helped our products look more professional and ready for social media promotion.",
    client: "Organic Shirt",
    role: "TikTok Ads",
    logo: "/images/logos/organic-shirt.png",
  },
  {
    quote: "Creative, reliable, and professional. He understands the vision and brings it to life with polished editing.",
    client: "MX Studio",
    role: "Video Editor",
    logo: "/images/logos/mx-studio.png",
  },
  {
    quote: "The product visuals and edits were clean, premium, and well-suited for beauty and lifestyle marketing.",
    client: "Skintech Luxa Brush",
    role: "Video Editor",
    logo: "/images/logos/luxa-brush.png",
  },
  {
    quote: "Great communication and fast turnaround. Our UGC ads performed really well.",
    client: "WRLD KICKS",
    role: "UGC & Filming",
    logo: "/images/logos/wrld-kicks.png",
  },
  {
    quote: "High-quality work and very easy to work with. Highly recommended for anyone looking for a reliable video editor.",
    client: "TLC Trading",
    role: "Video Editor",
    logo: "/images/logos/tlc-trading.png",
  },
  {
    quote: "Khurt helped create clean and engaging AI-powered UGC ads for our product campaign. Polished, creative, and built for attention.",
    client: "Tigrox",
    role: "UGC AI Ads",
    logo: "/images/logos/tigrox.png",
  },
  {
    quote: "Great product visuals and ad creatives. Khurt understood the beauty brand direction and delivered clean, premium-looking graphics.",
    client: "Khursha",
    role: "AI Skincare Graphics",
    logo: "/images/logos/khursha.png",
  },
  {
    quote: "ADSCrafters helps creators and businesses produce impactful short-form content with strong visuals and conversion-focused editing.",
    client: "ADSCrafters",
    role: "Owner / Creative Lead",
    logo: "/images/logos/adscrafters.png",
  },
  {
    quote: "Khurt created professional graphics and ad creatives that helped improve our online presence and made our brand look polished.",
    client: "More Businesses",
    role: "Graphic Design",
    logo: "/images/logos/more-business.png",
  },
];

// ─── ANIMATION VARIANTS ────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(12px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const premiumEase = [0.22, 1, 0.36, 1] as const;

// ─── REUSABLE COMPONENTS ───────────────────────────────────────────────────────

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: prefersReducedMotion ? 0 : 1.4, ease: premiumEase, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
      {children}
      <span className="gold-line" />
    </div>
  );
}

function Heading({
  white,
  gold,
  center = false,
  compact = false,
}: {
  white: string;
  gold: string;
  center?: boolean;
  compact?: boolean;
}) {
  return (
    <motion.h2
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className={`display-title uppercase ${compact ? "text-6xl md:text-7xl xl:text-[7.5rem]" : "text-6xl md:text-8xl xl:text-9xl"} ${center ? "text-center" : ""}`}
    >
      {[
        { text: white, cls: "metal-text" },
        { text: gold, cls: "gold-fill-text gold-sheen" },
      ].map((line, i) => (
        <span key={line.text} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`${line.cls} block`}
            variants={{
              hidden: { y: "105%", rotate: 2 },
              show: { y: 0, rotate: 0, transition: { duration: 1.5, ease: premiumEase, delay: 0.15 + i * 0.18 } },
            }}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || !match) return;
    const controls = animate(0, target, {
      duration: 3,
      ease: premiumEase,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target]);

  return (
    <span ref={ref}>
      {match ? display : ""}
      {suffix}
    </span>
  );
}

function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = () =>
      setT(new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" }).format(new Date()));
    fmt();
    const id = window.setInterval(fmt, 30000);
    return () => window.clearInterval(id);
  }, []);
  if (!t) return null;
  return (
    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300/60">
      · {t} PH time
    </span>
  );
}

// Slim "trusted by" strip of real client logos, right under the hero.
function TrustedBy() {
  const list = brands.filter((b) => b.name !== "More Businesses" && b.name !== "ADSCrafters");
  const row = [...list, ...list];
  return (
    <div className="relative border-y border-white/[0.06] bg-white/[0.015] py-5">
      <div className="mx-auto flex max-w-[1400px] items-center gap-6 px-5 md:px-8 xl:px-12">
        <p className="hidden shrink-0 text-[10px] font-bold uppercase tracking-[0.28em] text-white/40 md:block">
          Trusted by <span className="text-gold">50+</span> brands
        </p>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track-slow flex w-max items-center gap-10">
            {row.map((b, i) => (
              <span key={i} className="group flex items-center gap-3 whitespace-nowrap opacity-60 transition duration-500 hover:opacity-100">
                <span className="relative h-8 w-8 overflow-hidden rounded-full bg-white ring-1 ring-white/10">
                  <Image src={b.logo} alt="" fill sizes="32px" className="object-contain p-[3px]" />
                </span>
                <span className="text-xs font-black uppercase tracking-[0.18em] text-white/70 group-hover:text-white">{b.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="marquee-track flex w-max items-center gap-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="display-title text-3xl uppercase text-white/80 md:text-4xl">{item}</span>
            <Sparkles className="h-5 w-5 text-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}

function StyleCard({
  slug,
  label,
  hasVideo,
  onOpen,
}: {
  slug: string;
  label: string;
  hasVideo: boolean;
  onOpen: (slug: string, label: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovering, setHovering] = useState(false);
  const tilt = useTilt(7);

  const startPreview = () => {
    setHovering(true);
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };
  const stopPreview = () => {
    setHovering(false);
    videoRef.current?.pause();
  };

  return (
    <motion.button
      type="button"
      onClick={() => hasVideo && onOpen(slug, label)}
      onMouseEnter={hasVideo ? startPreview : undefined}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={() => {
        tilt.onMouseLeave();
        if (hasVideo) stopPreview();
      }}
      style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 900 }}
      data-cursor={hasVideo ? "Play" : undefined}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.8, ease: premiumEase }}
      className="card-glow group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#0d0d0d] text-left"
      aria-label={hasVideo ? `Play ${label}` : label}
    >
      <Image
        src={hasVideo ? `/videos/${slug}.jpg` : `/images/ai-styles/${slug}.webp`}
        alt={label}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 22vw"
        className="object-cover transition duration-[1400ms] ease-out group-hover:scale-105"
      />
      {hasVideo && (
        <video
          ref={videoRef}
          src={`/videos/${slug}.mp4`}
          muted
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${hovering ? "opacity-100" : "opacity-0"}`}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/20" />
      <span
        className={`absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-black/40 backdrop-blur-md transition duration-700 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold ${hovering ? "opacity-0" : "opacity-100"}`}
      >
        <span className="absolute inset-0 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full border border-gold/50" />
        <Play className="h-5 w-5 translate-x-0.5 fill-white text-white group-hover:fill-black group-hover:text-black" />
      </span>
      <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-1 text-[8px] font-black uppercase tracking-[0.12em] sm:text-[10px] sm:tracking-[0.2em]">
        <span className="truncate text-gold/50">Khurt Barrios</span>
        <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-white/40">Sample</span>
      </span>
    </motion.button>
  );
}

function VideoLightbox({
  video,
  onClose,
}: {
  video: { slug: string; label: string } | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
          data-keep-dark
          className="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ duration: 0.8, ease: premiumEase }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[380px]"
          >
            <button
              onClick={onClose}
              aria-label="Close video"
              className="absolute -top-12 right-0 grid h-10 w-10 place-items-center rounded-full border border-gold/60 text-gold transition hover:bg-gold hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="overflow-hidden rounded-2xl border border-gold/40 shadow-gold">
              <video
                src={`/videos/${video.slug}.mp4`}
                poster={`/videos/${video.slug}.jpg`}
                autoPlay
                controls
                playsInline
                controlsList="nodownload"
                onContextMenu={(e) => e.preventDefault()}
                className="aspect-[9/16] max-h-[80vh] w-full bg-black object-contain"
              />
            </div>
            <p className="mt-4 text-center text-xs font-black uppercase tracking-[0.25em] text-gold">
              {video.label}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const projectTypes = [
  { label: "AI UGC Ads", icon: Sparkles },
  { label: "Video Editing", icon: Clapperboard },
  { label: "Real Estate", icon: Building2 },
  { label: "Website", icon: Globe },
  { label: "App", icon: MonitorSmartphone },
  { label: "Graphics", icon: PenTool },
];
const budgets = ["$300–500", "$500–1K", "$1K–2.5K", "$2.5K–5K", "$5K+", "Let's talk"];
const timelines = ["ASAP", "1–2 weeks", "This month", "Flexible"];

function FloatingField({
  label,
  type = "text",
  value,
  onChange,
  textarea = false,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  const base =
    "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-white outline-none transition duration-500 placeholder-transparent hover:border-white/20 focus:border-gold/70 focus:bg-gold/[0.04] focus:shadow-[0_0_0_4px_rgba(255,196,0,0.08)]";
  return (
    <label className="relative block">
      {textarea ? (
        <textarea
          required
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={label}
          className={`${base} min-h-32 resize-none pb-3 pt-7`}
        />
      ) : (
        <input
          required
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={label}
          className={`${base} h-[60px] pb-2 pt-6`}
        />
      )}
      <span
        className={`pointer-events-none absolute left-4 text-sm text-white/45 transition-all duration-500 peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em] peer-[:not(:placeholder-shown)]:text-gold/80 ${
          textarea ? "top-4" : "top-1/2 -translate-y-1/2"
        }`}
      >
        {label}
      </span>
    </label>
  );
}

function ChoiceGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/50">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const selected = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={`relative rounded-full border px-4 py-2 text-xs font-bold transition duration-500 ${
                selected
                  ? "border-gold bg-gold text-black shadow-[0_0_24px_rgba(255,196,0,0.35)]"
                  : "border-white/12 bg-white/[0.03] text-white/70 hover:border-gold/50 hover:text-white"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });
  const [sent, setSent] = useState<false | "inbox" | "mail">(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const set = (key: keyof typeof form) => (v: string) => {
    setError("");
    setForm((f) => ({ ...f, [key]: v }));
  };

  const filled = Object.values(form).filter((v) => v.trim()).length;
  const progress = Math.round((filled / Object.keys(form).length) * 100);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    if (!form.projectType || !form.budget || !form.timeline) {
      setError("Pick a project type, budget and timeline so I can reply with a tailored plan.");
      return;
    }
    const honeypot = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    if (honeypot) return;
    const subjectText = `New ${form.projectType} project — ${form.name}`;
    const bodyText = `Name: ${form.name}\nEmail: ${form.email}\nProject: ${form.projectType}\nBudget: ${form.budget}\nTimeline: ${form.timeline}\n\n${form.message}`;
    const openMail = () => {
      setSent("mail");
      window.setTimeout(() => {
        window.location.href = `mailto:khurbusiness@gmail.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
      }, 900);
    };

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) return openMail();

    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: subjectText,
          from_name: "KB Media Website",
          replyto: form.email,
          name: form.name,
          email: form.email,
          project_type: form.projectType,
          budget: form.budget,
          timeline: form.timeline,
          message: form.message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) setSent("inbox");
      else openMail();
    } catch {
      openMail();
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="spin-border relative overflow-hidden rounded-3xl p-5 shadow-[0_40px_120px_-40px_rgba(255,196,0,0.35)] md:p-9">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 bg-[radial-gradient(closest-side,rgba(255,196,0,0.135),transparent)] scale-[1.7]" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">Project Brief</p>
          <h3 className="display-title mt-2 text-4xl uppercase md:text-5xl">
            <span className="metal-text">Start Your </span>
            <span className="gold-fill-text">Project</span>
          </h3>
        </div>
        <div className="relative grid h-16 w-16 shrink-0 place-items-center">
          <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
            <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
            <motion.circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke="#ffc400"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="100.5"
              animate={{ strokeDashoffset: 100.5 - (100.5 * progress) / 100 }}
              transition={{ duration: 1, ease: premiumEase }}
            />
          </svg>
          <span className="text-xs font-black text-white">{progress}%</span>
        </div>
      </div>

      <form onSubmit={submit} className="relative mt-8 grid gap-6">
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <div className="grid gap-4 sm:grid-cols-2">
          <FloatingField label="Your name" value={form.name} onChange={set("name")} />
          <FloatingField label="Email address" type="email" value={form.email} onChange={set("email")} />
        </div>

        <div>
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/50">What do you need?</p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {projectTypes.map(({ label, icon: Icon }) => {
              const selected = form.projectType === label;
              return (
                <motion.button
                  key={label}
                  type="button"
                  onClick={() => set("projectType")(label)}
                  whileTap={{ scale: 0.97 }}
                  className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-3.5 text-left transition duration-500 ${
                    selected
                      ? "border-gold bg-gold/[0.12] shadow-[0_0_30px_rgba(255,196,0,0.18)]"
                      : "border-white/10 bg-white/[0.02] hover:border-gold/40 hover:bg-white/[0.04]"
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition duration-500 ${
                      selected ? "bg-gold text-black" : "bg-white/5 text-gold group-hover:bg-gold/15"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className={`text-xs font-bold ${selected ? "text-white" : "text-white/70"}`}>{label}</span>
                  <AnimatePresence>
                    {selected && (
                      <motion.span
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: premiumEase }}
                        className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-gold"
                      >
                        <Check className="h-2.5 w-2.5 text-black" strokeWidth={4} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <ChoiceGroup label="Budget" options={budgets} value={form.budget} onChange={set("budget")} />
          <ChoiceGroup label="Timeline" options={timelines} value={form.timeline} onChange={set("timeline")} />
        </div>

        <FloatingField label="Tell me about your project, goals and audience" value={form.message} onChange={set("message")} textarea />

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm font-semibold text-gold"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Magnetic strength={0.25}>
          <motion.button
            type="submit"
            disabled={sending}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.6, ease: premiumEase }}
            className="btn-shine group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#ffd84d] via-gold to-[#e0a800] px-8 py-4 text-sm font-black uppercase tracking-wider text-black shadow-[0_10px_40px_-8px_rgba(255,196,0,0.6)]"
          >
            {sending ? "Sending…" : "Send Project Brief"}
            <span className="grid h-7 w-7 place-items-center rounded-full bg-black/90 text-gold transition duration-700 group-hover:translate-x-1 group-hover:rotate-[-35deg]">
              <ArrowRight className={`h-3.5 w-3.5 ${sending ? "animate-pulse" : ""}`} />
            </span>
          </motion.button>
          </Magnetic>
          <p className="flex items-center gap-2 text-xs text-white/45">
            <ShieldCheck className="h-4 w-4 text-gold/80" />
            No spam. Reply within 24 hours.
          </p>
        </div>
      </form>

      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-10 grid place-items-center rounded-3xl bg-[#070707]/95 p-8 text-center backdrop-blur-xl"
          >
            <div>
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: premiumEase }}
                className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-gold/50 bg-gold/10 shadow-gold"
              >
                <svg viewBox="0 0 24 24" className="h-12 w-12">
                  <motion.path
                    d="M5 12.5l4.5 4.5L19 7.5"
                    fill="none"
                    stroke="#ffc400"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: premiumEase, delay: 0.4 }}
                  />
                </svg>
              </motion.div>
              <h4 className="display-title mt-6 text-4xl uppercase">
                <span className="metal-text">Brief </span>
                <span className="gold-fill-text">{sent === "inbox" ? "Sent!" : "Ready!"}</span>
              </h4>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-white/60">
                {sent === "inbox"
                  ? "Got it — your project brief is in my inbox. I'll reply with a tailored plan within 24 hours."
                  : "Your email app is opening with everything filled in — just hit send and I'll get back to you within 24 hours."}
              </p>
              <button
                onClick={() => {
                  setSent(false);
                  setForm({ name: "", email: "", projectType: "", budget: "", timeline: "", message: "" });
                }}
                className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-gold underline-offset-4 hover:underline"
              >
                Start another brief
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LazyVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "200px 0px" });
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView) {
      if (!v.src) v.src = src;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView, src]);
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" className={className} />;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.3l5.73-1.5a11.3 11.3 0 0 0 5.72 1.46h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02"/>
    </svg>
  );
}

function FloatingContact({ hidden }: { hidden: boolean }) {
  const { scrollY } = useScroll();
  const [past, setPast] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setPast(y > 600));
  const show = past && !hidden;
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ duration: 0.8, ease: premiumEase }}
          className="fixed bottom-5 right-5 z-[45] flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0b0b]/80 p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl md:bottom-7 md:right-7"
        >
          <a
            href="https://wa.me/639690135745?text=Hi%20Khurt!%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20talk%20about%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            data-cursor="Chat"
            className="relative grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white transition duration-500 hover:scale-105"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.6s]" />
            <WhatsAppIcon className="relative h-6 w-6" />
          </a>
          <a
            href="#contact"
            className="btn-shine inline-flex h-12 items-center gap-2 rounded-full bg-gold px-4 text-[11px] md:px-5 md:text-xs font-black uppercase tracking-wider text-black transition duration-500 hover:shadow-gold-soft"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const tilt = useTilt(4);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    tilt.onMouseMove(e);
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={tilt.onMouseLeave}
      style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 1200 }}
      className={`spotlight card-glow relative overflow-hidden bg-white/[0.025] ${className}`}
    >
      {children}
    </motion.div>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div className="card-glow flex w-[340px] shrink-0 flex-col rounded-2xl bg-white/[0.03] p-6 transition duration-700 hover:bg-white/[0.05] md:w-[380px]">
      <div className="flex text-gold">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-7 text-white/75">&ldquo;{t.quote}&rdquo;</p>
      <div className="mt-5 flex items-center gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1.5">
          <Image src={t.logo} alt={`${t.client} logo`} width={40} height={40} className="h-full w-full object-contain" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-white">{t.client}</p>
          <p className="text-xs text-gold/80">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

function TestimonialRow({ items, reverse = false }: { items: typeof testimonials; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className={`flex w-max gap-5 ${reverse ? "marquee-track-reverse" : "marquee-track-slow"} group-hover:[animation-play-state:paused]`}>
        {row.map((t, i) => (
          <TestimonialCard key={`${t.client}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

function FeaturedTestimonial() {
  const featured = testimonials.slice(0, 5);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % featured.length), 7000);
    return () => window.clearInterval(id);
  }, [paused, featured.length]);
  const t = featured[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="spin-border relative mx-auto max-w-4xl overflow-hidden rounded-3xl px-6 py-10 text-center md:px-14 md:py-14"
    >
      <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full border border-gold/30 bg-gold/10 shadow-[0_0_30px_rgba(255,196,0,0.25)]">
        <Quote className="h-6 w-6 fill-gold text-gold" />
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
          transition={{ duration: 1, ease: premiumEase }}
          className="relative"
        >
          <p className="text-xl font-medium leading-9 text-white md:text-2xl md:leading-[2.6rem]">
            &ldquo;{t.quote}&rdquo;
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-white p-2 shadow-gold-soft">
              <Image src={t.logo} alt={`${t.client} logo`} width={56} height={56} className="h-full w-full object-contain" />
            </div>
            <div className="text-left">
              <p className="font-black text-gold">{t.client}</p>
              <p className="text-sm text-white/50">{t.role}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="relative mt-8 flex justify-center gap-2">
        {featured.map((f, i) => (
          <button
            key={f.client}
            onClick={() => setIndex(i)}
            aria-label={`Show testimonial from ${f.client}`}
            className="relative h-1.5 overflow-hidden rounded-full bg-white/15 transition-all duration-700"
            style={{ width: i === index ? 40 : 12 }}
          >
            {i === index && (
              <motion.span
                key={`${index}-${paused}`}
                className="absolute inset-y-0 left-0 rounded-full bg-gold"
                initial={{ width: paused ? "100%" : "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: paused ? 0 : 7, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function ScrollWord({
  word,
  gold,
  progress,
  range,
}: {
  word: string;
  gold: boolean;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={`mr-[0.28em] inline-block ${gold ? "font-semibold text-gold" : "text-white"}`}>
      {word}
    </motion.span>
  );
}

// Words light up from dim to white (or gold for *marked* phrases) as you scroll
function ScrollRevealText({ paragraphs }: { paragraphs: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const parsed = paragraphs.map((p) => {
    let inGold = false;
    return p.split(" ").map((raw) => {
      const startsGold = raw.startsWith("*");
      if (startsGold) inGold = true;
      const gold = inGold;
      if (raw.endsWith("*") || raw.endsWith("*,") || raw.endsWith("*.")) inGold = false;
      return { word: raw.replace(/\*/g, ""), gold };
    });
  });
  const total = parsed.reduce((n, p) => n + p.length, 0);
  let i = 0;
  return (
    <div ref={ref} className="space-y-6 text-lg leading-9 md:text-xl md:leading-10">
      {parsed.map((words, pi) => (
        <p key={pi}>
          {words.map((w) => {
            const start = i / total;
            const end = start + 1 / total;
            i += 1;
            return <ScrollWord key={i} word={w.word} gold={w.gold} progress={scrollYProgress} range={[start, end]} />;
          })}
        </p>
      ))}
    </div>
  );
}

const RIBBON_PATH = "M20 0 C 34 90, 6 160, 20 250 S 34 410, 20 500 S 6 660, 20 750 S 34 910, 20 1000";

function SideRibbon({ active }: { active: string }) {
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 40, damping: 22, mass: 0.8 });
  const ribbonOpacity = useTransform(scrollY, [0, 250], [0, 1]);
  const pathRef = useRef<SVGPathElement>(null);
  const [head, setHead] = useState({ x: 50, y: 0 });
  const [nodes, setNodes] = useState<{ id: string; label: string; at: number; x: number }[]>([]);
  // On wide screens the label stays visible. On laptops it pops in when the section changes
  // (or on hover), then tucks away so it never sits on top of content.
  const [wide, setWide] = useState(false);
  const [peek, setPeek] = useState(true);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1800px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    setPeek(true);
    const t = setTimeout(() => setPeek(false), 2400);
    return () => clearTimeout(t);
  }, [active]);
  const showLabel = wide || peek || hover;

  const pointAt = useCallback((t: number) => {
    const path = pathRef.current;
    if (!path) return { x: 50, y: t * 100 };
    const len = path.getTotalLength();
    const pt = path.getPointAtLength(len * Math.min(Math.max(t, 0), 1));
    return { x: (pt.x / 40) * 100, y: pt.y / 10 };
  }, []);

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      setNodes(
        navItems.map((item) => {
          const el = document.getElementById(item.href.slice(1));
          const at = el ? Math.min(Math.max((el.offsetTop - 80) / max, 0), 1) : 0;
          return { id: item.href.slice(1), label: item.label, at, x: pointAt(at).x };
        })
      );
    };
    measure();
    const t = window.setTimeout(measure, 1500);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [pointAt]);

  useEffect(() => progress.on("change", (v) => setHead(pointAt(v))), [progress, pointAt]);

  return (
    <motion.nav
      aria-label="Section progress"
      style={{ opacity: ribbonOpacity }}
      className="pointer-events-none fixed left-3 top-1/2 z-40 hidden h-[72vh] w-10 -translate-y-1/2 lg:block xl:left-5"
    >
      <svg viewBox="0 0 40 1000" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="ribbon-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9c7600" />
            <stop offset="50%" stopColor="#ffc400" />
            <stop offset="100%" stopColor="#fff3b0" />
          </linearGradient>
          <filter id="ribbon-glow" x="-200%" y="-10%" width="500%" height="120%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path ref={pathRef} d={RIBBON_PATH} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <motion.path
          d={RIBBON_PATH}
          fill="none"
          stroke="url(#ribbon-gold)"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          filter="url(#ribbon-glow)"
          style={{ pathLength: progress }}
        />
      </svg>

      {nodes.map((node, i) => {
        const isActive = active === node.id;
        const passed = progress.get() >= node.at - 0.001;
        return (
          <a
            key={node.id}
            href={`#${node.id}`}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className="pointer-events-auto group absolute flex -translate-x-1/2 -translate-y-1/2 items-center"
            style={{ left: `${node.x}%`, top: `${node.at * 100}%` }}
            aria-label={node.label}
          >
            <motion.span
              animate={{
                scale: isActive ? 1 : 0.55,
                backgroundColor: isActive || passed ? "#ffc400" : "rgba(255,255,255,0.25)",
                boxShadow: isActive ? "0 0 0 5px rgba(255,196,0,0.15), 0 0 22px rgba(255,196,0,0.8)" : "0 0 0 0 rgba(0,0,0,0)",
              }}
              transition={{ duration: 0.9, ease: premiumEase }}
              className="block h-3 w-3 rounded-full"
            />
            <AnimatePresence>
              {isActive && showLabel && (
                <motion.span
                  initial={{ opacity: 0, x: -10, filter: "blur(6px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: -10, filter: "blur(6px)" }}
                  transition={{ duration: 0.9, ease: premiumEase }}
                  className="absolute left-6 flex items-center gap-2 whitespace-nowrap rounded-full border border-gold/30 bg-black/70 px-3 py-1.5 backdrop-blur-md"
                >
                  <span className="text-[10px] font-black text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-px w-3 bg-gold/50" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">{node.label}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </a>
        );
      })}

      {/* Glowing comet head that rides the ribbon */}
      <span
        className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_3px_rgba(255,196,0,0.9),0_0_30px_8px_rgba(255,196,0,0.4)]"
        style={{ left: `${head.x}%`, top: `${head.y}%` }}
      />
    </motion.nav>
  );
}

function MobileRibbon() {
  const { scrollYProgress, scrollY } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 40, damping: 22 });
  const opacity = useTransform(scrollY, [0, 200], [0, 1]);
  return (
    <motion.div style={{ opacity }} className="pointer-events-none fixed bottom-0 left-1 top-0 z-40 w-[2px] lg:hidden">
      <div className="absolute inset-0 bg-white/5" />
      <motion.div style={{ scaleY }} className="absolute inset-0 origin-top bg-gradient-to-b from-gold/30 via-gold to-[#fff3b0] shadow-[0_0_10px_rgba(255,196,0,0.7)]" />
    </motion.div>
  );
}

// ─── PREMIUM INTERACTION LAYER ─────────────────────────────────────────────────

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

function scrollToSection(id: string, immediate = false) {
  const el = id === "home" || id === "" ? null : document.getElementById(id);
  const target = el ? el : 0;
  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: el ? -80 : 0, duration: 1.8, immediate });
  } else {
    const top = el ? el.getBoundingClientRect().top + window.scrollY - 80 : 0;
    window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
  }
}

function cleanUrl() {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}

function ThemeToggle({ className = "" }: { className?: string }) {
  const [light, setLight] = useState(false);
  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
  }, []);
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !light;
    const apply = () => {
      if (next) document.documentElement.dataset.theme = "light";
      else delete document.documentElement.dataset.theme;
      try {
        localStorage.setItem("kb-theme", next ? "light" : "dark");
      } catch {}
      setLight(next);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    const x = e.clientX;
    const y = e.clientY;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const vt = doc.startViewTransition(apply);
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 900, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      className={`relative grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-gold/60 text-gold transition duration-500 ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={light ? "sun" : "moon"}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.5, ease: premiumEase }}
        >
          {light ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduced
      ? null
      : new Lenis({
          duration: 1.35,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          autoRaf: true,
        });
    if (lenis) window.__lenis = lenis;

    // In-page links scroll smoothly without adding "#section" to the address bar.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      e.preventDefault();
      scrollToSection(a.getAttribute("href")!.slice(1));
      cleanUrl();
    };
    document.addEventListener("click", onClick);

    // Old shared links (e.g. /#contact) still land on the right section, then the URL is cleaned.
    const initial = window.location.hash.slice(1);
    let t: ReturnType<typeof setTimeout> | undefined;
    if (initial) {
      cleanUrl();
      t = setTimeout(() => scrollToSection(decodeURIComponent(initial)), 400);
    }

    return () => {
      document.removeEventListener("click", onClick);
      if (t) clearTimeout(t);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);
}

// Sweeping gold light trails for the intro (viewBox 1600x900, sliced to cover the screen)
const LIGHT_TRAILS = [
  { d: "M -120 140 C 320 -80 180 720 880 640 S 1520 300 1760 1000", delay: 0.25, dur: 1.9, w: 3 },
  { d: "M 1720 -60 C 1300 280 1520 620 900 720 S 180 900 -160 560", delay: 0.55, dur: 2.0, w: 2.4 },
  { d: "M -140 560 C 300 300 720 940 1120 520 S 1520 80 1760 180", delay: 0.85, dur: 1.8, w: 3.2 },
  { d: "M 380 -120 C 330 300 620 520 820 470 S 1420 700 1300 1020", delay: 1.05, dur: 1.7, w: 2 },
  { d: "M 1760 700 C 1220 460 920 200 520 300 S -20 520 -120 940", delay: 1.3, dur: 1.7, w: 2.6 },
  { d: "M -100 820 C 400 640 600 120 1000 160 S 1500 420 1740 300", delay: 1.55, dur: 1.5, w: 1.8 },
];

// Intro timeline (seconds)
const INTRO = { pop: 0.35, load: 1.2, loadDur: 2.1, beam: 3.35, flash: 3.8, end: 4.2 };

function Intro({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);

  // decide + lock scrolling
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("kb-intro") === "1";
    } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setShow(false);
      onDone();
      return;
    }
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const go = window.setTimeout(() => setStarted(true), 150);
    return () => {
      window.clearTimeout(go);
      document.documentElement.style.overflow = "";
    };
  }, [onDone]);

  // run the timeline once started
  useEffect(() => {
    if (!started) return;
    const controls = animate(0, 100, {
      duration: INTRO.loadDur,
      delay: INTRO.load,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
    });
    const t = window.setTimeout(() => {
      try {
        sessionStorage.setItem("kb-intro", "1");
      } catch {}
      setShow(false);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      onDone();
    }, INTRO.end * 1000);
    return () => {
      controls.stop();
      window.clearTimeout(t);
    };
  }, [started, onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          data-keep-dark
          className="fixed inset-0 z-[100] overflow-hidden bg-[#050505]"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,5,5,0.75)_100%)]" />

          {started && (
            <>
              {/* 2 — KB. pops in the middle at the moment of touch */}
              <div className="absolute inset-0 grid place-items-center">
                <motion.span
                  className="absolute h-40 w-40 rounded-full border-2 border-[#fff3c4]"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 6], opacity: [0.9, 0] }}
                  transition={{ duration: 1.3, delay: INTRO.pop, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.span
                  className="absolute h-[70vmin] w-[70vmin] bg-[radial-gradient(closest-side,rgba(255,196,0,0.270),transparent)] scale-[1.7]"
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: [0, 1, 0.6], scale: [0.4, 1.1, 1] }}
                  transition={{ duration: 1.6, delay: INTRO.pop, ease: premiumEase }}
                />
                <div className="relative text-center">
                  <motion.p
                    initial={{ scale: 0.3, opacity: 0, filter: "blur(18px)" }}
                    animate={{ scale: [0.3, 1.12, 1], opacity: [0, 1, 1], filter: ["blur(18px)", "blur(0px)", "blur(0px)"] }}
                    transition={{ duration: 1.1, delay: INTRO.pop, times: [0, 0.55, 1], ease: [0.16, 1, 0.3, 1] }}
                    className="display-title text-[8rem] leading-none text-white drop-shadow-[0_0_40px_rgba(255,196,0,0.6)] md:text-[12rem]"
                  >
                    KB<span className="gold-fill-text">.</span>
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, letterSpacing: "0.2em", y: 10 }}
                    animate={{ opacity: 1, letterSpacing: "0.6em", y: 0 }}
                    transition={{ duration: 1.4, ease: premiumEase, delay: INTRO.pop + 0.45 }}
                    className="mt-2 text-[11px] font-bold uppercase text-gold md:text-xs"
                  >
                    Khurt Barrios · Media
                  </motion.p>
                  {/* 3 — loading */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: INTRO.load }}
                  >
                    <div className="mx-auto mt-10 h-px w-56 overflow-hidden bg-white/10">
                      <div
                        className="h-full bg-gradient-to-r from-gold/40 via-gold to-[#fff3b0] shadow-[0_0_12px_rgba(255,196,0,0.9)]"
                        style={{ width: `${count}%` }}
                      />
                    </div>
                    <p className="mt-4 font-mono text-xs tabular-nums text-white/50">{String(count).padStart(3, "0")}</p>
                  </motion.div>
                </div>
              </div>

              {/* gold light trails while loading */}
              <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
                <defs>
                  <filter id="trail-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="9" />
                  </filter>
                  <linearGradient id="trail-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ffb300" />
                    <stop offset="50%" stopColor="#ffe27a" />
                    <stop offset="100%" stopColor="#ffc400" />
                  </linearGradient>
                </defs>
                {LIGHT_TRAILS.map((t, i) => {
                  const d0 = INTRO.load + t.delay * 0.8;
                  const dur = t.dur * 0.85;
                  return (
                    <g key={i}>
                      <motion.path d={t.d} pathLength={1} fill="none" stroke="url(#trail-grad)" strokeWidth={t.w * 0.45} strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 0.7, 0.32] }}
                        transition={{ duration: dur, delay: d0, ease: [0.45, 0, 0.2, 1] }} />
                      <motion.path d={t.d} pathLength={1} fill="none" stroke="#ffc400" strokeWidth={t.w * 8} strokeLinecap="round" strokeDasharray="0.34 1.6" filter="url(#trail-glow)"
                        initial={{ strokeDashoffset: 0.34, opacity: 0 }} animate={{ strokeDashoffset: -1.1, opacity: [0, 0.9, 0.9, 0] }}
                        transition={{ duration: dur, delay: d0, ease: [0.45, 0, 0.2, 1] }} />
                      <motion.path d={t.d} pathLength={1} fill="none" stroke="#fff8d6" strokeWidth={t.w * 1.4} strokeLinecap="round" strokeDasharray="0.3 1.6"
                        initial={{ strokeDashoffset: 0.3, opacity: 0 }} animate={{ strokeDashoffset: -1.08, opacity: [0, 1, 1, 0] }}
                        transition={{ duration: dur, delay: d0, ease: [0.45, 0, 0.2, 1] }} />
                    </g>
                  );
                })}
              </svg>

              {/* beam sweep */}
              <motion.div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[34vmin] w-[220vmax] rounded-[50%] [background:radial-gradient(ellipse_at_center,#ffffff_0%,#fff3b0_14%,#ffc400_34%,rgba(255,196,0,0.35)_55%,transparent_72%)] blur-[18px]"
                style={{ rotate: -28, x: "-50%", y: "-50%" }}
                initial={{ opacity: 0, scaleY: 0.15, scaleX: 0.3, translateX: "-70%" }}
                animate={{ opacity: [0, 1, 1], scaleY: [0.15, 0.6, 3.5], scaleX: [0.3, 1, 1.4], translateX: ["-70%", "0%", "10%"] }}
                transition={{ duration: 0.75, delay: INTRO.beam, times: [0, 0.55, 1], ease: [0.7, 0, 0.3, 1] }}
              />
              {/* flash into the site */}
              <motion.div
                className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_55%_45%,#fffbe6_0%,#ffe27a_40%,#ffc400_100%)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1] }}
                transition={{ duration: 0.35, delay: INTRO.flash, ease: "easeIn" }}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 160, damping: 22, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 160, damping: 22, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      setHovering(!!el);
      setLabel(el?.dataset.cursor ?? "");
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = label ? 84 : hovering ? 52 : 34;

  return (
    <>
      <motion.div
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[120] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-gold"
      />
      <motion.div
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size, scale: pressed ? 0.85 : 1 }}
        transition={{ duration: 0.5, ease: premiumEase }}
        className={`pointer-events-none fixed left-0 top-0 z-[119] grid place-items-center rounded-full border transition-colors duration-500 ${
          label ? "border-gold bg-gold text-black" : hovering ? "border-gold/80 bg-gold/10" : "border-white/40"
        }`}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.35 }}
              className="text-[10px] font-black uppercase tracking-[0.18em]"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 120, damping: 14, mass: 0.4 });
  const y = useSpring(0, { stiffness: 120, damping: 14, mass: 0.4 });
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x, y }} className="inline-flex">
      {children}
    </motion.div>
  );
}

function useTilt(max = 8) {
  const rx = useSpring(0, { stiffness: 90, damping: 16 });
  const ry = useSpring(0, { stiffness: 90, damping: 16 });
  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const onMouseLeave = () => {
    rx.set(0);
    ry.set(0);
  };
  return { rotateX: rx, rotateY: ry, onMouseMove, onMouseLeave };
}

// Moves its children at a different speed than the scroll for a layered, 3D feel
function Parallax({
  children,
  speed = 0.2,
  className = "",
}: {
  children?: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 160, speed * -160]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

function SmartHeader({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    setHidden(v > 400 && v > prev + 2);
    if (v < prev - 2) setHidden(false);
  });
  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.8, ease: premiumEase }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-700 ${
        scrolled ? "bg-[#050505]/75 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      {children}
    </motion.header>
  );
}

function KineticBand({
  white,
  gold,
  outline,
  cta,
  href,
  cursor,
  compact = false,
}: {
  white: string;
  gold: string;
  outline: string;
  cta: string;
  href: string;
  cursor: string;
  compact?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["8%", "-28%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-30%", "6%"]);
  const scale = useTransform(scrollYProgress, [0.15, 0.5], [0.7, 1]);
  const glow = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);
  return (
    <section ref={ref} className={`relative overflow-hidden ${compact ? "py-16 md:py-28" : "py-32 md:py-44"}`}>
      <motion.div
        style={{ opacity: glow }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[140px] w-[300px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(255,196,0,0.135),transparent)] scale-[1.7] md:h-[520px] md:w-[900px]"
      />
      <motion.p style={{ x: x1 }} className="display-title whitespace-nowrap text-[18vw] uppercase leading-[0.85] text-white">
        {white} <span className="gold-fill-text gold-sheen">{gold}</span>
      </motion.p>
      <motion.p
        style={{ x: x2 }}
        className="display-title whitespace-nowrap text-[18vw] uppercase leading-[0.85] text-transparent [-webkit-text-stroke:1px_rgba(255,196,0,0.45)]"
      >
        {outline}
      </motion.p>
      <motion.div style={{ scale }} className="absolute inset-0 grid place-items-center">
        <Magnetic strength={0.4}>
          <a
            href={href}
            data-cursor={cursor}
            className="btn-shine group grid h-24 w-24 place-items-center rounded-full bg-gold text-center text-black shadow-[0_0_60px_rgba(255,196,0,0.45)] sm:h-36 sm:w-36 md:h-52 md:w-52"
          >
            <span>
              <ArrowUpRight className="mx-auto mb-1 h-5 w-5 transition duration-700 group-hover:rotate-45 md:mb-2 md:h-8 md:w-8" />
              <span className="block px-2 text-[9px] font-black uppercase leading-tight tracking-[0.15em] sm:text-xs md:text-sm md:tracking-[0.2em]">{cta}</span>
            </span>
          </a>
        </Magnetic>
      </motion.div>
    </section>
  );
}

// Letters that lift and glow as the cursor passes (desktop) / wave periodically (touch).
function InteractiveLetters({ text, cls }: { text: string; cls: string }) {
  const outer = useRef<(HTMLSpanElement | null)[]>([]);
  const inner = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let mx = -9999;
    let my = -9999;
    const tick = () => {
      raf = 0;
      outer.current.forEach((o, i) => {
        const el = inner.current[i];
        if (!o || !el) return;
        const r = o.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const f = Math.max(0, 1 - Math.hypot(mx - cx, my - cy) / 280);
        const e = f * f * (3 - 2 * f);
        el.style.transform = `translateY(${-e * 0.07}em) scale(${1 + e * 0.05}) rotate(${((cx - mx) / r.width) * e * 2.5}deg)`;
        el.style.filter = e > 0.02 ? `drop-shadow(0 0 ${e * 26}px rgba(255,196,0,${e * 0.75}))` : "none";
      });
    };
    const onMove = (ev: PointerEvent) => {
      mx = ev.clientX;
      my = ev.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      mx = my = -9999;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      {text.split("").map((ch, i) => (
        <span key={i} ref={(el) => { outer.current[i] = el; }} className="inline-block">
          <span
            ref={(el) => { inner.current[i] = el; }}
            style={{ animationDelay: `${i * 0.07}s` }}
            className={`${cls} letter-wave inline-block origin-bottom transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
          >
            {ch}
          </span>
        </span>
      ))}
    </>
  );
}

// Gold sparkle burst wherever the visitor clicks/taps in the hero.
function useSparkBursts() {
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setBursts((b) => [...b.slice(-4), { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1400);
  };
  const layer = (
    <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      {bursts.map((b) => (
        <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
          <motion.span
            initial={{ scale: 0, opacity: 0.9 }}
            animate={{ scale: 3.2, opacity: 0 }}
            transition={{ duration: 0.9, ease: premiumEase }}
            className="absolute -left-6 -top-6 h-12 w-12 rounded-full border-2 border-white/80 shadow-[0_0_24px_rgba(255,196,0,0.9)]"
          />
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2 + (b.id % 1);
            const d = 60 + ((i * 37) % 70);
            const star = i % 3 === 0;
            return (
              <motion.span
                key={i}
                initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
                animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d + 18, scale: star ? 1 : 0.7, opacity: 0, rotate: 180 }}
                transition={{ duration: 1.1 + (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -left-1.5 -top-1.5"
              >
                {star ? (
                  <Sparkles className="h-6 w-6 fill-[#fff6c8] text-white drop-shadow-[0_0_10px_rgba(255,196,0,1)]" />
                ) : (
                  <span
                    className={`block rounded-full shadow-[0_0_14px_4px_rgba(255,196,0,0.85)] ${
                      i % 2 ? "h-2.5 w-2.5 bg-white" : "h-3 w-3 bg-[#ffd84d]"
                    }`}
                  />
                )}
              </motion.span>
            );
          })}
        </div>
      ))}
    </div>
  );
  return { onPointerDown, layer };
}

// Ambient background video per section. It stays pinned to the screen while the
// section scrolls, is softly visible, and the cursor "flashlight" brightens it.
function SectionVideo({ src, base = 0.28 }: { src: string; base?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  // play only while on screen
  useEffect(() => {
    const el = wrap.current;
    const v = vid.current;
    if (!el || !v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!v.src) v.src = `/bg/${src}.mp4`;
          if (!reduced) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src, wrap]);

  // flashlight follows the cursor (desktop only, and only while this section is on screen).
  // Touch devices get a CSS-only drifting glow, so no JS runs per frame there.
  useEffect(() => {
    const el = pin.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let x = -9999;
    let y = -9999;
    let live = false;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--fx", `${x - r.left}px`);
      el.style.setProperty("--fy", `${y - r.top}px`);
    };
    const queue = () => {
      if (live && !raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      queue();
    };
    const io = new IntersectionObserver(([entry]) => {
      live = entry.isIntersecting;
      queue();
    });
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", queue);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" className="section-video pointer-events-none absolute inset-0">
      <div ref={pin} style={{ ["--base" as string]: base }} className="section-video-pin sticky top-0 h-[100svh] w-full overflow-hidden">
        <video
          ref={vid}
          poster={`/bg/${src}.jpg`}
          muted
          loop
          playsInline
          preload="none"
          className="section-video-media absolute inset-0 h-full w-full object-cover"
        />
        <div className="section-video-glow absolute inset-0" />
      </div>
    </div>
  );
}

// ─── MAIN PAGE ─────────────────────────────────────────────────────────────────

export default function Home() {
  useSmoothScroll();
  const [active, setActive] = useState("home");
  const [introDone, setIntroDone] = useState(false);
  const finishIntro = useCallback(() => setIntroDone(true), []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeStyle, setActiveStyle] = useState(aiStyles[0].id);
  const [openVideo, setOpenVideo] = useState<{ slug: string; label: string } | null>(null);
  const closeVideo = useCallback(() => setOpenVideo(null), []);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 30, damping: 20, mass: 1.2 });
  const smoothY = useSpring(mouseY, { stiffness: 30, damping: 20, mass: 1.2 });
  const portraitX = useTransform(smoothX, (v) => v * 18);
  const portraitY = useTransform(smoothY, (v) => v * 12);
  const sparks = useSparkBursts();
  const handleHeroMouse = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    mouseX.set((e.clientX - r.left) / r.width - 0.5);
    mouseY.set((e.clientY - r.top) / r.height - 0.5);
  };

  const sectionIds = useMemo(() => navItems.map((item) => item.href.replace("#", "")), []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sectionIds]);

  const slide = portfolioSlides[currentSlide];

  return (
    <main className="noise luxury-bg min-h-screen overflow-clip">
      <Intro onDone={finishIntro} />
      <CustomCursor />
      <SideRibbon active={active} />
      <FloatingContact hidden={active === "contact" || menuOpen || !!openVideo} />
      <MobileRibbon />
      <VideoLightbox video={openVideo} onClose={closeVideo} />

      {/* ── HEADER ────────────────────────────────────────────────────────── */}
      <SmartHeader>
        <nav className="mx-auto flex h-20 max-w-[1540px] items-center justify-between px-5 md:px-8 xl:px-12">
          <a href="#home" className="relative z-[60] flex flex-col items-start leading-none text-white">
            <span className="display-title text-5xl md:text-6xl">
              KB<span className="text-gold">.</span>
            </span>
            <span className="mt-1 text-[10px] font-black uppercase tracking-[0.35em] text-gold">
              Media
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1.5 backdrop-blur-md lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-2 text-[12px] font-bold uppercase tracking-wide transition-colors duration-500 xl:px-4 ${
                    isActive ? "text-black" : "text-white/75 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 120, damping: 20 }}
                      className="absolute inset-0 rounded-full bg-gold shadow-[0_0_24px_rgba(255,196,0,0.45)]"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <Magnetic>
              <a
                href="#contact"
                className="btn-shine inline-flex items-center gap-2 rounded-full border border-gold px-7 py-3 text-sm font-black uppercase text-gold shadow-gold-soft transition duration-500 hover:bg-gold hover:text-black"
              >
                Work With Me
                <Send className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>

          <div className="relative z-[60] flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/60 text-gold"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ clipPath: "circle(0% at 92% 40px)" }}
              animate={{ clipPath: "circle(150% at 92% 40px)" }}
              exit={{ clipPath: "circle(0% at 92% 40px)" }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              data-lenis-prevent
              className="fixed inset-0 z-50 flex flex-col justify-center bg-[#050505] px-8 lg:hidden"
            >
              <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 bg-[radial-gradient(closest-side,rgba(255,196,0,0.135),transparent)] scale-[1.7]" />
              {navItems.map((item, i) => (
                <div key={item.href} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.8, ease: premiumEase, delay: 0.25 + i * 0.06 }}
                    className={`display-title flex items-baseline gap-4 py-1 text-5xl uppercase ${
                      active === item.href.slice(1) ? "text-gold" : "text-white"
                    }`}
                  >
                    <span className="font-sans text-xs font-bold text-white/30">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </motion.a>
                </div>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-black uppercase text-black"
              >
                Work With Me <Send className="h-4 w-4" />
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </SmartHeader>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        id="home"
        onMouseMove={handleHeroMouse}
        onPointerDown={sparks.onPointerDown}
        className="relative overflow-hidden pt-24 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-20"
      >
        <SectionVideo src="gold-swirl" base={0.62} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.94)_38%,rgba(5,5,5,0.45)_70%,rgba(5,5,5,0.85)_100%)]" />
        {sparks.layer}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />
        <motion.div
          className="absolute right-[12%] top-[18%] h-[420px] w-[420px] bg-[radial-gradient(closest-side,rgba(255,196,0,0.225),transparent)] scale-[1.7] md:h-[560px] md:w-[560px]"
          animate={{ scale: [1, 1.12, 1], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div
          key={introDone ? "hero-live" : "hero-wait"}
          className="relative z-10 mx-auto grid w-full max-w-[1540px] items-center gap-6 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr] xl:px-12"
        >
          {/* Left — copy */}
          <Reveal className="relative z-40 pb-4 pt-6 lg:pb-24">
            <div className="mb-7 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gold/45 bg-gold/[0.06] px-4 py-2 text-[9.5px] font-black uppercase tracking-[0.14em] text-gold backdrop-blur-sm sm:px-5 sm:text-[11px] sm:tracking-[0.22em] md:text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              AI UGC · Video Editing · Web &amp; Apps
            </div>
            <h1 className="display-title text-[5.6rem] uppercase leading-[0.84] sm:text-[8rem] md:text-[10rem] xl:text-[12.5rem]">
              {[
                { text: "Khurt", cls: "metal-text" },
                { text: "Barrios", cls: "gold-fill-text" },
              ].map((line, i) => (
                <span key={line.text} className="-mt-[0.14em] block overflow-hidden pb-1 pt-[0.14em]">
                  <motion.span
                    className="block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.7, ease: premiumEase, delay: 0.3 + i * 0.28 }}
                  >
                    <InteractiveLetters text={line.text} cls={line.cls} />
                  </motion.span>
                </span>
              ))}
            </h1>
            <p className="mt-6 text-base font-black uppercase tracking-wide text-white sm:text-lg md:text-2xl">
              AI UGC Ads <span className="mx-1.5 text-gold md:mx-2.5">•</span> Video Editor{" "}
              <span className="mx-1.5 text-gold md:mx-2.5">•</span> Web Developer
            </p>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/65 md:text-lg">
              High-retention AI UGC ads, cinematic edits, and conversion-focused websites — built to stop the scroll and drive real results.
            </p>

            <div className="mt-8 grid max-w-md grid-cols-3 gap-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:gap-3">
              {[
                { v: "300+", l: "Projects" },
                { v: "100M+", l: "Views" },
                { v: "5.0", l: "Client Rating" },
              ].map(({ v, l }, i) => (
                <motion.div
                  key={l}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, ease: premiumEase, delay: 1 + i * 0.12 }}
                  className="rounded-2xl border border-white/12 bg-white/[0.03] px-3.5 py-3 backdrop-blur-md sm:min-w-[104px] sm:px-5 sm:py-3.5"
                >
                  <p className="display-title text-[1.7rem] leading-none text-white sm:text-3xl md:text-4xl">
                    <CountUp value={v} />
                  </p>
                  <p className="mt-1.5 whitespace-nowrap text-[8.5px] font-bold uppercase tracking-[0.14em] text-white/45 sm:text-[10px] sm:tracking-[0.2em]">{l}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Magnetic>
                <a
                  href="#portfolio"
                  data-cursor="Watch"
                  className="btn-shine inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-black uppercase text-black shadow-gold transition duration-500 hover:shadow-[0_0_50px_rgba(255,196,0,0.45)]"
                >
                  <Play className="h-5 w-5 fill-current" />
                  View Portfolio
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-black uppercase text-white transition duration-500 hover:border-gold hover:bg-gold hover:text-black"
                >
                  <Users className="h-5 w-5" />
                  Work With Me
                </a>
              </Magnetic>
            </div>
          </Reveal>

          {/* Right — portrait, anchored to the bottom like a poster */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 2, ease: premiumEase, delay: 0.6 }}
            className="relative z-30 mx-auto h-[440px] w-full max-w-[460px] sm:h-[540px] sm:max-w-[540px] lg:h-[calc(100svh-80px)] lg:max-h-[900px] lg:min-h-[620px] lg:max-w-none lg:self-end"
          >
            <div className="absolute inset-x-[12%] bottom-[10%] top-[12%] bg-[radial-gradient(closest-side,rgba(255,196,0,0.180),transparent)] scale-[1.7]" />
            <motion.div style={{ x: portraitX, y: portraitY }} className="absolute inset-0">
              <div className="hero-portrait-mask absolute inset-0">
                <Image
                  src="/images/khurt-portrait.png"
                  alt="Khurt Barrios professional portrait"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 48vw"
                  className="portrait-shadow object-contain object-bottom"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <TrustedBy />
      <Marquee items={["AI UGC Ads", "VSLs", "Claymation", "AI Podcasts", "Talking Objects", "2D Animation", "Skeleton Explainers", "AI Singing", "Web & App Builds"]} />

      {/* ── OPENING KINETIC BAND ─────────────────────────────────────────── */}
      <KineticBand
        white="Scroll-Stopping"
        gold="Content"
        outline="AI UGC · Edits · Websites · AI UGC"
        cta="See my work"
        href="#portfolio"
        cursor="Watch"
        compact
      />

      {/* ── ABOUT ─────────────────────────────────────────────────────────── */}
      <section id="about" className="relative px-5 py-24 md:px-8 xl:px-12">
        <SectionVideo src="gold-grid" base={0.22} />
        <div className="mx-auto max-w-[1540px]">
          <Reveal>
            <SectionEyebrow>About Me</SectionEyebrow>
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Heading white="The Creator" gold="Behind The Edits" compact />
              </div>
              <ScrollRevealText
                paragraphs={[
                  "I'm Khurt Barrios, a freelance *video editor, AI content creator,* graphic designer, and *web/app developer* with 4+ years of experience specializing in *high-retention short-form content.*",
                  "I focus on creating clean, engaging, and *high-converting AI UGC ads* for TikTok, Reels, and Shorts — using strong storytelling, smooth pacing, and intentional editing styles that *drive real results.*",
                  "Beyond content, I also build fast, *conversion-focused websites and mobile apps* — combining creative and technical skills to deliver complete digital solutions for brands and businesses.",
                ]}
              />
            </div>
          </Reveal>

          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Reveal key={stat.label} delay={index * 0.06}>
                  <div className="card-glow glass-card h-full rounded-[8px] p-7 transition duration-500 hover:-translate-y-1">
                    <Icon className="mb-5 h-10 w-10 text-gold" />
                    <p className="text-5xl font-black text-gold"><CountUp value={stat.value} /></p>
                    <p className="mt-2 text-sm font-bold uppercase tracking-widest text-white/55">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────────────── */}
      <section id="services" className="relative px-5 py-24 md:px-8 xl:px-12">
        <SectionVideo src="gold-code" base={0.26} />
        <Parallax speed={0.7} className="pointer-events-none absolute inset-0">
          <div className="pointer-events-none absolute left-1/2 top-40 h-[420px] w-[820px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,196,0,0.045),transparent)] scale-[1.7]" />
        </Parallax>
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal className="mx-auto max-w-4xl text-center">
            <div className="flex justify-center">
              <SectionEyebrow>What I Do</SectionEyebrow>
            </div>
            <Heading white="Content Built" gold="For Results" center />
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60">
              From AI UGC ads to full web development — I create content and digital products that capture attention and convert.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              const featured = index === 0;
              return (
                <Reveal
                  key={service.title}
                  delay={index * 0.12}
                  className={`min-w-0 ${featured ? "md:col-span-2 lg:row-span-2" : ""}`}
                >
                  <SpotlightCard className={`group h-full rounded-3xl ${featured ? "min-h-[460px]" : "min-h-[260px]"}`}>
                    {featured && (
                      <>
                        <LazyVideo
                          src="/videos/ai-ugc-2.mp4"
                          poster="/videos/ai-ugc-2.jpg"
                          className="absolute inset-0 h-full w-full rounded-3xl object-cover opacity-35 transition duration-[1500ms] group-hover:opacity-50"
                        />
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#070707] via-[#070707]/85 to-[#070707]/30" />
                      </>
                    )}
                    <div className={`relative flex h-full flex-col p-7 md:p-8 ${featured ? "justify-end md:p-10" : ""}`}>
                      <div className="flex items-start justify-between">
                        <span className={`grid place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold shadow-[0_0_30px_rgba(255,196,0,0.12)] transition duration-700 group-hover:bg-gold group-hover:text-black ${featured ? "h-16 w-16" : "h-14 w-14"}`}>
                          <Icon className={featured ? "h-8 w-8" : "h-6 w-6"} />
                        </span>
                        <span className="display-title text-4xl text-white/10 transition duration-700 group-hover:text-gold/30">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className={featured ? "mt-auto pt-24" : "mt-8"}>
                        {service.badge && (
                          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[10px] font-black uppercase tracking-wider text-black">
                            <Star className="h-3 w-3 fill-current" />
                            {service.badge}
                          </span>
                        )}
                        <h3 className={`font-black uppercase leading-tight ${featured ? "display-title text-5xl md:text-6xl" : "text-xl"}`}>
                          {featured ? (
                            <>
                              <span className="metal-text">AI UGC </span>
                              <span className="gold-fill-text">Ad Editing</span>
                            </>
                          ) : (
                            service.title
                          )}
                        </h3>
                        <p className={`mt-3 leading-7 text-white/60 ${featured ? "max-w-lg text-base md:text-lg" : "text-sm"}`}>{service.copy}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {service.tags.map((tag) => (
                            <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-white/60">
                              {tag}
                            </span>
                          ))}
                        </div>
                        {featured && (
                          <a
                            href="#samples"
                            data-cursor="Watch"
                            className="btn-shine mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-black uppercase tracking-wider text-black"
                          >
                            <Play className="h-3.5 w-3.5 fill-current" />
                            Watch Samples
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WORK: PORTFOLIO + SAMPLES (combined) ──────────────────────────── */}
      <section id="portfolio" className="relative px-5 py-24 md:px-8 xl:px-12">
        <SectionVideo src="gold-grid" base={0.3} />
        <Parallax speed={0.7} className="pointer-events-none absolute inset-0">
          <div className="pointer-events-none absolute right-[5%] top-40 h-[480px] w-[480px] bg-[radial-gradient(closest-side,rgba(255,196,0,0.054),transparent)] scale-[1.7]" />
          <div className="pointer-events-none absolute bottom-40 left-[8%] h-[520px] w-[620px] bg-[radial-gradient(closest-side,rgba(255,196,0,0.045),transparent)] scale-[1.7]" />
        </Parallax>
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal className="mx-auto max-w-4xl text-center">
            <div className="flex justify-center">
              <SectionEyebrow>Selected Work</SectionEyebrow>
            </div>
            <Heading white="Work That" gold="Performs" center />
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60">
              Four disciplines, one goal — content that stops the scroll and moves people to act. Pick a discipline, then watch the AI samples below.
            </p>
          </Reveal>

          {/* Discipline showcase */}
          <Reveal className="mt-14">
            <div className="card-glow relative overflow-hidden rounded-[28px] bg-white/[0.02] backdrop-blur-sm">
              <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
                {/* Discipline list */}
                <div className="grid grid-cols-2 gap-2 p-3 lg:flex lg:flex-col lg:gap-1 lg:p-5">
                  {portfolioSlides.map((item, i) => {
                    const on = i === currentSlide;
                    return (
                      <button
                        key={item.eyebrow}
                        onClick={() => setCurrentSlide(i)}
                        className={`group relative flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left lg:gap-4 lg:px-5 transition-colors duration-700 lg:py-6 ${
                          on ? "text-white" : "text-white/40 hover:text-white/75"
                        }`}
                      >
                        {on && (
                          <motion.span
                            layoutId="work-active"
                            transition={{ type: "spring", stiffness: 110, damping: 20 }}
                            className="absolute inset-0 rounded-2xl border border-gold/25 bg-gradient-to-r from-gold/[0.12] via-gold/[0.04] to-transparent"
                          />
                        )}
                        <span className={`relative text-xs font-black tabular-nums ${on ? "text-gold" : "text-white/30"}`}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="display-title relative text-lg uppercase leading-[1.05] sm:text-2xl lg:whitespace-nowrap lg:text-4xl">
                          {item.titleWhite} <span className={on ? "gold-fill-text" : ""}>{item.titleGold}</span>
                        </span>
                        <ArrowUpRight
                          className={`relative ml-auto hidden h-5 w-5 transition duration-700 lg:block ${
                            on ? "rotate-45 text-gold opacity-100" : "opacity-0 group-hover:opacity-60"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Active discipline detail */}
                <div className="relative min-h-[420px] border-white/[0.06] p-6 md:p-10 lg:border-l">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -16, filter: "blur(10px)" }}
                      transition={{ duration: 0.8, ease: premiumEase }}
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">{slide.eyebrow}</p>
                      <p className="mt-4 max-w-xl text-lg leading-8 text-white/70">{slide.description}</p>
                      <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {slide.features.map((feature, fi) => {
                          const FeatureIcon = feature.icon;
                          return (
                            <motion.div
                              key={feature.title}
                              initial={{ opacity: 0, y: 16 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.8, ease: premiumEase, delay: 0.15 + fi * 0.08 }}
                              className="flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
                            >
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10">
                                <FeatureIcon className="h-4 w-4 text-gold" />
                              </div>
                              <div>
                                <p className="text-sm font-black uppercase tracking-wider text-white">{feature.title}</p>
                                <p className="mt-1 text-sm leading-6 text-white/50">{feature.copy}</p>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                      {slide.results && slide.results.length > 0 && (
                        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                          {slide.results.map((r) => (
                            <div key={r.label} className="rounded-2xl border border-gold/20 bg-gold/[0.04] px-4 py-5 text-center">
                              <p className="display-title gold-fill-text text-4xl"><CountUp value={r.value} /></p>
                              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{r.label}</p>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Magnetic>
                          <a
                            href={slide.link}
                            target={slide.link.startsWith("http") ? "_blank" : undefined}
                            rel={slide.link.startsWith("http") ? "noopener noreferrer" : undefined}
                            data-cursor="View"
                            className="btn-shine inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-black uppercase text-black shadow-gold-soft"
                          >
                            {slide.link.startsWith("http") ? "View Full Works" : "Start a Build"}
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        </Magnetic>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/30">
                          {String(currentSlide + 1).padStart(2, "0")} / {String(portfolioSlides.length).padStart(2, "0")}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Samples */}
          <div id="samples" className="scroll-mt-24 pt-24">
            <Reveal className="flex flex-col items-center text-center">
              <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
                <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold">Sample Reel · 9 AI Styles</span>
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
              </div>
              <h3 className="display-title mt-4 text-5xl uppercase md:text-7xl">
                <span className="metal-text">Watch the </span>
                <span className="gold-fill-text gold-sheen">Styles</span>
              </h3>
            </Reveal>

            <div className="mx-auto mt-10 w-fit max-w-full">
              <div className="flex flex-wrap justify-center gap-1.5 rounded-[28px] border border-white/[0.06] bg-white/[0.02] p-1.5 backdrop-blur-md">
                {aiStyles.map((style) => {
                  const on = activeStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      onClick={() => setActiveStyle(style.id)}
                      className={`relative rounded-full px-4 py-2.5 text-[11px] font-black uppercase tracking-wider transition-colors duration-500 md:px-5 ${
                        on ? "text-black" : "text-white/60 hover:text-white"
                      }`}
                    >
                      {on && (
                        <motion.span
                          layoutId="style-pill"
                          transition={{ type: "spring", stiffness: 120, damping: 20 }}
                          className="absolute inset-0 rounded-full bg-gold shadow-[0_0_24px_rgba(255,196,0,0.4)]"
                        />
                      )}
                      <span className="relative">{style.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {aiStyles
                .filter((style) => style.id === activeStyle)
                .map((style) => (
                  <motion.div
                    key={style.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.7, ease: premiumEase }}
                    className="mt-10"
                  >
                    <div
                      className={`mx-auto grid grid-cols-2 gap-4 md:gap-6 ${
                        style.count === 4 ? "max-w-5xl lg:grid-cols-4" : style.count === 3 ? "max-w-4xl sm:grid-cols-3" : "max-w-xl"
                      }`}
                    >
                      {Array.from({ length: style.count }).map((_, i) => (
                        <motion.div
                          key={`${style.id}-${i + 1}`}
                          initial={{ opacity: 0, y: 40, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 1.1, ease: premiumEase, delay: i * 0.12 }}
                        >
                          <StyleCard
                            slug={`${style.id}-${i + 1}`}
                            label={`${style.title} · Sample ${i + 1}`}
                            hasVideo={videoSlugs.has(`${style.id}-${i + 1}`)}
                            onOpen={(slug, label) => {
                              setOpenVideo({ slug, label });
                            }}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>

            <div className="mt-12 flex justify-center">
              <Magnetic>
                <a
                  href="#contact"
                  className="btn-shine inline-flex items-center gap-2 rounded-full border border-gold px-7 py-3.5 text-sm font-black uppercase text-gold transition duration-500 hover:bg-gold hover:text-black"
                >
                  Get Videos Like These
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ────────────────────────────────────────────────────── */}
      <section id="experience" className="relative px-5 py-24 md:px-8 xl:px-12">
        <SectionVideo src="gold-swirl" />
        <Parallax speed={0.7} className="pointer-events-none absolute inset-0">
          <div className="pointer-events-none absolute left-[5%] top-[20%] h-[460px] w-[460px] bg-[radial-gradient(closest-side,rgba(255,196,0,0.072),transparent)] scale-[1.7]" />
        </Parallax>
        <div className="relative mx-auto max-w-[1540px]">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <SectionEyebrow>Experience</SectionEyebrow>
              <Heading white="Experience &" gold="Creative Journey" />
              <p className="mt-8 max-w-lg text-lg leading-8 text-white/70">
                With 4+ years across video editing, AI UGC content, graphic design, web development, and real estate marketing — I&apos;ve worked with brands and businesses across industries to create work that performs and delivers results.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="rounded-[8px] border border-gold/20 bg-black/30 p-5">
                      <Icon className="mb-3 h-7 w-7 text-gold" />
                      <p className="text-4xl font-black text-white"><CountUp value={stat.value} /></p>
                      <p className="mt-1 text-xs font-bold uppercase tracking-widest text-white/50">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <div>
              <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-white/45">
                Brands &amp; Clients I&apos;ve Worked With
              </p>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {brands.map((brand, index) => (
                  <Reveal key={brand.name} delay={index * 0.04}>
                    <div className="grid min-h-28 place-items-center rounded-[8px] glass-card p-5 text-center">
                      {brand.logo ? (
                        <Image
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          width={170}
                          height={80}
                          className="max-h-12 w-auto object-contain"
                        />
                      ) : (
                        <p className="text-xl font-black uppercase tracking-[0.08em] text-white">
                          {brand.name}
                        </p>
                      )}
                      <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                        {brand.role}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
      <section id="testimonials" className="relative px-5 py-24 md:px-8 xl:px-12">
        <SectionVideo src="gold-code" base={0.2} />
        <Parallax speed={0.7} className="pointer-events-none absolute inset-0">
          <div className="pointer-events-none absolute left-1/2 top-1/3 h-[480px] w-[760px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,196,0,0.054),transparent)] scale-[1.7]" />
        </Parallax>
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal className="mx-auto max-w-4xl text-center">
            <div className="flex justify-center">
              <SectionEyebrow>Testimonials</SectionEyebrow>
            </div>
            <Heading white="Client" gold="Feedback" center />
            <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-3 backdrop-blur sm:rounded-full">
              <span className="display-title text-4xl text-gold">5.0</span>
              <span className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <span className="hidden h-5 w-px bg-white/15 sm:block" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
                100% satisfaction · {testimonials.length} brands
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-14">
            <FeaturedTestimonial />
          </Reveal>
        </div>

        <div className="relative mt-16 space-y-5">
          <TestimonialRow items={testimonials.slice(0, 6)} />
          <TestimonialRow items={testimonials.slice(5)} reverse />
        </div>
      </section>

      <KineticBand
        white="Let's Work"
        gold="Together"
        outline="Create · Edit · Convert · Create"
        cta="Start a project"
        href="#contact"
        cursor="Let's go"
      />

      {/* ── CONTACT ───────────────────────────────────────────────────────── */}
      <section id="contact" className="relative px-5 py-28 md:px-8 xl:px-12">
        <SectionVideo src="gold-swirl" base={0.24} />
        <div className="pointer-events-none absolute inset-0 opacity-10 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]">
          <Image src="/images/editing-setup.png" alt="" fill className="object-cover" />
        </div>
        <motion.div
          className="absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,196,0,0.090),transparent)] scale-[1.7]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="min-w-0">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-[ping_2.5s_ease-out_infinite] rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">Available for new projects</span>
              <LocalTime />
            </div>
            <h2 className="display-title text-5xl uppercase sm:text-6xl md:text-7xl xl:text-8xl">
              <span className="metal-text block">Let&apos;s Create</span>
              <span className="metal-text block">Something</span>
              <span className="gold-fill-text gold-sheen block">That Performs.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-white/65">
              Tell me about your brand and goals. You&apos;ll get a tailored plan, ideas for hooks and creatives, and a clear quote — usually within a day.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { icon: Clock, v: "< 24h", l: "Reply time" },
                { icon: Star, v: "5.0", l: "Client rating" },
                { icon: TrendingUp, v: "100M+", l: "Views driven" },
              ].map(({ icon: Icon, v, l }) => (
                <div key={l} className="card-glow min-w-0 rounded-2xl bg-white/[0.03] p-3 sm:p-4">
                  <Icon className="mb-3 h-5 w-5 text-gold" />
                  <p className="text-lg font-black text-white sm:text-xl">{v}</p>
                  <p className="mt-0.5 truncate text-[9px] font-bold uppercase tracking-wider text-white/45 sm:text-[10px]">{l}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3">
              {[
                { label: "WhatsApp", value: "+63 969 013 5745", href: "https://wa.me/639690135745", icon: MessageCircle },
                { label: "Email", value: "khurbusiness@gmail.com", href: "mailto:khurbusiness@gmail.com", icon: Mail },
                { label: "Instagram", value: "@khurisk_", href: "https://www.instagram.com/khurisk_/", icon: Instagram },
                { label: "Telegram", value: "+63 969 013 5745", href: "https://t.me/+639690135745", icon: Send },
              ].map(({ label, value, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="card-glow group flex min-w-0 items-center gap-4 rounded-2xl bg-white/[0.03] p-4 transition duration-700 hover:bg-white/[0.06]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold transition duration-700 group-hover:bg-gold group-hover:text-black">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">{label}</span>
                    <span className="block truncate text-sm font-semibold text-white">{value}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-white/30 transition duration-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="min-w-0">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="relative overflow-hidden px-5 pb-8 pt-20 md:px-8 xl:px-12">
        <div className="mx-auto max-w-[1540px]">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="display-title text-4xl uppercase">
                <span className="metal-text">Ready to </span>
                <span className="gold-fill-text gold-sheen">scale?</span>
              </p>
              <p className="mt-3 max-w-sm text-sm leading-7 text-white/50">
                AI UGC ads, high-retention edits and conversion-focused websites — built to make brands impossible to scroll past.
              </p>
            </div>
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-gold">Navigate</p>
              <div className="grid grid-cols-2 gap-2 text-sm text-white/60">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} className="transition duration-500 hover:translate-x-1 hover:text-gold">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-gold">Connect</p>
              <div className="grid gap-2 text-sm text-white/60">
                <a href="https://www.instagram.com/khurisk_/" target="_blank" rel="noopener noreferrer" className="transition duration-500 hover:text-gold">Instagram</a>
                <a href="mailto:khurbusiness@gmail.com" className="transition duration-500 hover:text-gold">khurbusiness@gmail.com</a>
                <a href="https://wa.me/639690135745" target="_blank" rel="noopener noreferrer" className="transition duration-500 hover:text-gold">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>

        <Parallax speed={0.25}>
          <p className="display-title pointer-events-none mt-16 select-none text-center text-[34vw] leading-[0.75] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] md:mt-20">
            KB<span className="[-webkit-text-stroke:1px_rgba(255,196,0,0.35)]">.</span>
          </p>
        </Parallax>

        <div className="relative mx-auto mt-6 flex max-w-[1540px] flex-col items-center justify-between gap-4 text-xs text-white/35 md:flex-row">
          <p>© {new Date().getFullYear()} Khurt Barrios · KB Media. All rights reserved.</p>
          <Magnetic>
            <a
              href="#home"
              data-cursor="Top"
              className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold transition duration-500 hover:bg-gold hover:text-black"
              aria-label="Back to top"
            >
              <ArrowUpRight className="h-5 w-5 -rotate-45" />
            </a>
          </Magnetic>
        </div>
      </footer>

    </main>
  );
}
