import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useScroll, useTransform, motion, AnimatePresence } from "motion/react";
import { useRef, useState } from "react";
import * as Icons from "lucide-react";
import { Quote, Star, ArrowRight, User, Mail, Phone, Building2, MessageSquare, HelpCircle } from "lucide-react";
import { P as PageShell, S as SectionHeader, G as GradientItalic, R as Reveal } from "./PageShell-BhbTM1W4.js";
import { k as Route, c as DEFAULT_HOME } from "./router-B6j0NR2p.js";
import { d as db } from "./firebase-BS_had1z.js";
import { push, ref } from "firebase/database";
import "@tanstack/react-query";
import "firebase/app";
import "firebase/auth";
const getIcon = (name) => {
  const IconComponent = Icons[name];
  return IconComponent || HelpCircle;
};
function isBgVideo(url) {
  if (!url) return false;
  const cleanUrl = url.split("?")[0].split("#")[0].toLowerCase();
  return cleanUrl.endsWith(".mp4") || cleanUrl.endsWith(".webm") || cleanUrl.endsWith(".mov") || cleanUrl.endsWith(".ogg") || url.includes("video/upload") || url.includes("/video/");
}
function getYouTubeId(url) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}
function Home() {
  const {
    pageData
  } = Route.useLoaderData();
  const page = pageData || DEFAULT_HOME;
  const sections = page.sections || DEFAULT_HOME.sections;
  const activeSections = [...sections].filter((s) => s.active !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const heroRef = useRef(null);
  const {
    scrollYProgress
  } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacityBg = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoVisible, setVideoVisible] = useState(true);
  const videoRef = useRef(null);
  const handlePlayPause = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (videoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch((err) => console.log("Video play failed:", err));
      }
      setVideoPlaying(!videoPlaying);
    }
  };
  const handleMuteUnmute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoMuted;
      setVideoMuted(!videoMuted);
    }
  };
  const servicesSec = sections.find((s) => s.id === "services");
  const servicesList = servicesSec?.content?.list?.map((s) => s.title) || ["Web Development", "Mobile Apps", "IT Consulting", "Product Development", "UI/UX Design", "Ecommerce", "Cloud", "Other"];
  return /* @__PURE__ */ jsx(PageShell, { children: activeSections.map((section) => {
    const c = section.content;
    switch (section.id) {
      case "hero":
        return /* @__PURE__ */ jsxs("section", { ref: heroRef, className: "relative min-h-[100svh] -mt-20 overflow-hidden bg-navy-deep text-white", children: [
          /* @__PURE__ */ jsxs(motion.div, { style: {
            y: yBg,
            opacity: opacityBg
          }, className: "absolute inset-0", children: [
            /* @__PURE__ */ jsx("img", { src: c.bgImageUrl || "/scenic_hero.png", className: "absolute inset-0 w-full h-full object-cover pointer-events-none", alt: "", style: {
              opacity: c.videoOpacity !== void 0 ? c.videoOpacity : 0.6,
              filter: `blur(${c.videoBlur !== void 0 ? c.videoBlur : 0}px)`
            } }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-navy-deep/60 via-navy-deep/20 to-navy-deep" })
          ] }),
          Array.from({
            length: 24
          }).map((_, i) => /* @__PURE__ */ jsx(motion.span, { "aria-hidden": true, className: "absolute h-1 w-1 rounded-full bg-white/40", style: {
            left: `${i * 37 % 100}%`,
            top: `${i * 53 % 100}%`
          }, animate: {
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2]
          }, transition: {
            duration: 4 + i % 5,
            repeat: Infinity,
            delay: i * 0.2
          } }, i)),
          /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-4xl px-6 pt-40 pb-24 flex flex-col items-center justify-center text-center min-h-[100svh]", children: [
            /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 20
            }, animate: {
              opacity: 1,
              y: 0
            }, transition: {
              duration: 0.8
            }, className: "inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-xs uppercase tracking-[0.25em] mb-8", children: [
              /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#ff9f43] animate-pulse" }),
              c.eyebrow || "In · Innovate · Imagine"
            ] }),
            /* @__PURE__ */ jsxs("h1", { className: "font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-balance text-center", children: [
              (c.titlePrefix || "Innovative ").split("").map((ch, i) => /* @__PURE__ */ jsx(motion.span, { initial: {
                opacity: 0,
                y: 40
              }, animate: {
                opacity: 1,
                y: 0
              }, transition: {
                delay: 0.2 + i * 0.03,
                duration: 0.6
              }, className: "inline-block", children: ch === " " ? " " : ch }, i)),
              /* @__PURE__ */ jsx(motion.span, { initial: {
                opacity: 0
              }, animate: {
                opacity: 1
              }, transition: {
                delay: 0.6
              }, className: "inline-block", children: /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic || "Digital" }) }),
              /* @__PURE__ */ jsx("br", {}),
              /* @__PURE__ */ jsx(motion.span, { initial: {
                opacity: 0,
                y: 30
              }, animate: {
                opacity: 1,
                y: 0
              }, transition: {
                delay: 0.7
              }, children: c.titleMiddle || " Solutions for the " }),
              " ",
              /* @__PURE__ */ jsxs(motion.span, { initial: {
                opacity: 0,
                y: 30
              }, animate: {
                opacity: 1,
                y: 0
              }, transition: {
                delay: 0.8
              }, className: "relative", children: [
                c.titleSuffix || "Future.",
                /* @__PURE__ */ jsx(motion.span, { initial: {
                  scaleX: 0
                }, animate: {
                  scaleX: 1
                }, transition: {
                  delay: 1.2,
                  duration: 0.8
                }, className: "absolute -bottom-2 left-0 right-0 h-1 bg-orange origin-left" })
              ] })
            ] }),
            /* @__PURE__ */ jsx(motion.p, { initial: {
              opacity: 0,
              y: 20
            }, animate: {
              opacity: 1,
              y: 0
            }, transition: {
              delay: 1
            }, className: "mt-8 text-lg md:text-xl text-white/70 max-w-xl leading-relaxed mx-auto text-center", children: c.description }),
            /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 20
            }, animate: {
              opacity: 1,
              y: 0
            }, transition: {
              delay: 1.2
            }, className: "mt-10 flex flex-wrap gap-4 justify-center", children: [
              /* @__PURE__ */ jsxs(Link, { to: c.ctaLink || "/services", className: "group inline-flex items-center gap-2 rounded-full bg-orange px-7 py-4 font-semibold text-white glow-orange hover:bg-orange-glow transition", children: [
                c.ctaText || "Explore services",
                /* @__PURE__ */ jsx(ArrowRight, { size: 18, className: "transition-transform group-hover:translate-x-1" })
              ] }),
              /* @__PURE__ */ jsx(Link, { to: c.secondaryCtaLink || "/contact", className: "inline-flex items-center gap-2 rounded-full glass px-7 py-4 font-semibold text-white hover:bg-white/10 transition", children: c.secondaryCtaText || "Talk to us" })
            ] })
          ] }),
          /* @__PURE__ */ jsx(AnimatePresence, { children: videoVisible ? /* @__PURE__ */ jsxs(motion.div, { initial: {
            opacity: 0,
            scale: 0.9,
            y: 20
          }, animate: {
            opacity: 1,
            scale: 1,
            y: 0
          }, exit: {
            opacity: 0,
            scale: 0.9,
            y: 20
          }, className: "absolute bottom-28 right-4 md:right-8 z-30 w-[280px] md:w-[340px] bg-navy-deep/95 border border-white/10 rounded-2xl overflow-hidden shadow-2xl glass-dark group", children: [
            /* @__PURE__ */ jsxs("div", { className: "relative aspect-video w-full bg-black", children: [
              (() => {
                const videoSrc = c.videoUrl || "/bgvideo.mp4";
                const ytId = getYouTubeId(videoSrc);
                if (ytId) {
                  return /* @__PURE__ */ jsx("iframe", { src: `https://www.youtube.com/embed/${ytId}?autoplay=${videoPlaying ? 1 : 0}&mute=${videoMuted ? 1 : 0}&loop=1&playlist=${ytId}&controls=1&rel=0&playsinline=1`, title: "Promo Video", className: "w-full h-full", frameBorder: "0", allow: "autoplay; encrypted-media", allowFullScreen: true });
                }
                if (isBgVideo(videoSrc)) {
                  return /* @__PURE__ */ jsx("video", { ref: videoRef, src: videoSrc, autoPlay: true, loop: true, muted: videoMuted, playsInline: true, className: "w-full h-full object-cover" });
                }
                return /* @__PURE__ */ jsx("div", { className: "flex h-full items-center justify-center text-white/50 text-xs", children: "No video content" });
              })(),
              /* @__PURE__ */ jsx("div", { className: "absolute top-2 right-2 z-20", children: /* @__PURE__ */ jsx("button", { onClick: (e) => {
                e.stopPropagation();
                setVideoVisible(false);
              }, className: "p-1.5 rounded-full bg-black/60 hover:bg-black/85 text-white/80 hover:text-white transition-colors", title: "Close Video", children: /* @__PURE__ */ jsx(Icons.X, { size: 14 }) }) }),
              !getYouTubeId(c.videoUrl || "/bgvideo.mp4") && isBgVideo(c.videoUrl || "/bgvideo.mp4") && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center w-full", children: [
                /* @__PURE__ */ jsx("button", { onClick: handlePlayPause, className: "p-2 rounded-full bg-orange hover:bg-orange/90 text-white transition active:scale-95 flex items-center justify-center", title: videoPlaying ? "Pause" : "Play", children: videoPlaying ? /* @__PURE__ */ jsx(Icons.Pause, { size: 14 }) : /* @__PURE__ */ jsx(Icons.Play, { size: 14 }) }),
                /* @__PURE__ */ jsx("button", { onClick: handleMuteUnmute, className: "p-2 rounded-full bg-white/20 hover:bg-white/35 text-white transition flex items-center justify-center", title: videoMuted ? "Unmute" : "Mute", children: videoMuted ? /* @__PURE__ */ jsx(Icons.VolumeX, { size: 14 }) : /* @__PURE__ */ jsx(Icons.Volume2, { size: 14 }) })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "px-4 py-3 flex items-center justify-between bg-black/40 backdrop-blur-sm border-t border-white/5", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxs("span", { className: "relative flex h-2 w-2", children: [
                  /* @__PURE__ */ jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-orange opacity-75" }),
                  /* @__PURE__ */ jsx("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-orange" })
                ] }),
                /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold tracking-wide text-white/90", children: "Watch Gurmitraa Promo" })
              ] }),
              !getYouTubeId(c.videoUrl || "/bgvideo.mp4") && isBgVideo(c.videoUrl || "/bgvideo.mp4") && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-white/60", children: [
                /* @__PURE__ */ jsx("button", { onClick: handlePlayPause, className: "hover:text-white transition p-0.5", children: videoPlaying ? /* @__PURE__ */ jsx(Icons.Pause, { size: 12 }) : /* @__PURE__ */ jsx(Icons.Play, { size: 12 }) }),
                /* @__PURE__ */ jsx("button", { onClick: handleMuteUnmute, className: "hover:text-white transition p-0.5", children: videoMuted ? /* @__PURE__ */ jsx(Icons.VolumeX, { size: 12 }) : /* @__PURE__ */ jsx(Icons.Volume2, { size: 12 }) })
              ] })
            ] })
          ] }) : /* @__PURE__ */ jsxs(motion.button, { initial: {
            opacity: 0,
            scale: 0.8
          }, animate: {
            opacity: 1,
            scale: 1
          }, exit: {
            opacity: 0,
            scale: 0.8
          }, onClick: () => setVideoVisible(true), className: "absolute bottom-28 right-4 md:right-8 z-30 flex items-center gap-2 bg-orange hover:bg-orange/90 text-white px-4 py-3 rounded-full shadow-lg border border-white/20 font-semibold text-xs tracking-wider uppercase transition active:scale-95 group glow-orange", children: [
            /* @__PURE__ */ jsx(Icons.Tv, { size: 14, className: "group-hover:rotate-6 transition-transform" }),
            "Watch Promo"
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "relative border-y border-white/10 bg-black/30 overflow-hidden", children: /* @__PURE__ */ jsx(motion.div, { animate: {
            x: ["0%", "-50%"]
          }, transition: {
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }, className: "flex gap-16 py-5 whitespace-nowrap font-display text-2xl text-white/40 uppercase tracking-[0.3em]", children: Array.from({
            length: 2
          }).map((_, k) => /* @__PURE__ */ jsx("div", { className: "flex gap-16", children: ["In", "Innovate", "Imagine", "Engineer", "Design", "Ship", "Scale"].map((w, i) => /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-16", children: [
            w,
            /* @__PURE__ */ jsx("span", { className: "text-orange", children: "✦" })
          ] }, i)) }, k)) }) })
        ] }, section.id);
      case "about":
        return /* @__PURE__ */ jsx("section", { id: section.id, className: "relative py-20 bg-background overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center", children: [
          /* @__PURE__ */ jsxs(Reveal, { children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold uppercase tracking-[0.25em] text-orange mb-5", children: c.eyebrow }),
            /* @__PURE__ */ jsxs("h2", { className: "font-display text-4xl md:text-6xl font-bold tracking-tight text-balance text-navy-deep", children: [
              c.title,
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] }),
            /* @__PURE__ */ jsx("p", { className: "mt-6 text-lg text-muted-foreground leading-relaxed", children: c.description })
          ] }),
          /* @__PURE__ */ jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-orange/20 to-orange-glow/10 blur-xl opacity-75" }),
            /* @__PURE__ */ jsxs("div", { className: "relative rounded-[2rem] overflow-hidden border border-border bg-card shadow-2xl transition duration-500 hover:border-orange/30", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 px-6 py-3.5 bg-muted/30 border-b border-border", children: [
                /* @__PURE__ */ jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-red-400/80" }),
                /* @__PURE__ */ jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-yellow-400/80" }),
                /* @__PURE__ */ jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-green-400/80" }),
                /* @__PURE__ */ jsx("div", { className: "ml-4 flex-1 max-w-[200px] text-[10px] text-muted-foreground/60 bg-background px-3 py-0.5 rounded border border-border text-center truncate", children: "gurmitraa.com/console" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "relative aspect-[4/3] bg-navy-deep overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: c.imageUrl || "/images/about_gurmitraa.png", alt: "Gurmitraa developer console dashboard mockup", className: "w-full h-full object-cover transition-transform duration-500 hover:scale-105" }) })
            ] })
          ] }) })
        ] }) }, section.id);
      case "services":
        return /* @__PURE__ */ jsxs("section", { id: section.id, className: "relative py-20 bg-mist text-navy-deep overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
            /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
              c.title,
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] }), description: c.description }),
            /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-3xl overflow-hidden border border-border shadow-sm", children: (c.list || []).map((s, i) => {
              const Icon = getIcon(s.icon);
              return /* @__PURE__ */ jsxs(motion.div, { initial: {
                opacity: 0,
                y: 30
              }, whileInView: {
                opacity: 1,
                y: 0
              }, viewport: {
                once: true,
                margin: "-60px"
              }, transition: {
                delay: i * 0.05,
                duration: 0.6
              }, className: "group relative bg-card p-8 hover:bg-mist transition-colors duration-500 text-navy-deep", children: [
                /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity" }),
                /* @__PURE__ */ jsx(Icon, { className: "text-orange mb-6", size: 32 }),
                /* @__PURE__ */ jsx("h3", { className: "font-display text-xl font-semibold mb-2", children: s.title }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: s.desc }),
                /* @__PURE__ */ jsxs(Link, { to: "/services", className: "mt-6 inline-flex items-center gap-1 text-xs uppercase tracking-widest text-orange opacity-0 group-hover:opacity-100 transition-opacity", children: [
                  "Learn more ",
                  /* @__PURE__ */ jsx(ArrowRight, { size: 12 })
                ] })
              ] }, s.title);
            }) })
          ] })
        ] }, section.id);
      case "process":
        return /* @__PURE__ */ jsx("section", { id: section.id, className: "relative py-20 bg-background overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsx("div", { className: "hidden md:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange/40 to-transparent" }),
            /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-7 gap-8", children: (c.list || []).map((p, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 30
            }, whileInView: {
              opacity: 1,
              y: 0
            }, viewport: {
              once: true,
              margin: "-60px"
            }, transition: {
              delay: i * 0.08,
              duration: 0.6
            }, className: "relative text-center", children: [
              /* @__PURE__ */ jsxs("div", { className: "relative mx-auto h-16 w-16 rounded-full bg-navy-deep text-white grid place-items-center font-display font-bold", children: [
                p.n,
                /* @__PURE__ */ jsx(motion.div, { className: "absolute inset-0 rounded-full border-2 border-orange", animate: {
                  scale: [1, 1.3, 1],
                  opacity: [0.6, 0, 0.6]
                }, transition: {
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.2
                } })
              ] }),
              /* @__PURE__ */ jsx("h4", { className: "mt-4 font-display font-semibold", children: p.t }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: p.d })
            ] }, p.n)) })
          ] })
        ] }) }, section.id);
      case "recent_works":
        return /* @__PURE__ */ jsx("section", { id: section.id, className: "relative py-20 bg-mist overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6", children: [
            /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
              c.title,
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] }) }),
            /* @__PURE__ */ jsxs(Link, { to: "/portfolio", className: "self-start md:self-end inline-flex items-center gap-2 text-sm font-semibold text-navy-deep", children: [
              "View all ",
              /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: (c.list || []).map((w, i) => {
            const defaultItem = DEFAULT_HOME.sections.find((s) => s.id === "recent_works")?.content?.list?.find((item) => item.title === w.title);
            const imageUrl = w.imageUrl || defaultItem?.imageUrl;
            return /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 30
            }, whileInView: {
              opacity: 1,
              y: 0
            }, viewport: {
              once: true
            }, transition: {
              delay: i % 3 * 0.1,
              duration: 0.6
            }, whileHover: {
              y: -8
            }, className: "group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer", children: [
              imageUrl ? /* @__PURE__ */ jsx("img", { src: imageUrl, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105", alt: w.title }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${w.color}` }),
                /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg opacity-30" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" }),
              /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 p-8 flex flex-col justify-between text-white", children: [
                /* @__PURE__ */ jsx("span", { className: "self-start glass rounded-full px-3 py-1 text-xs uppercase tracking-widest", children: w.tag }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("h3", { className: "font-display text-3xl font-bold", children: w.title }),
                  /* @__PURE__ */ jsxs(Link, { to: "/portfolio", className: "mt-3 inline-flex items-center gap-2 text-sm opacity-70 group-hover:opacity-100 transition", children: [
                    "Case study ",
                    /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
                  ] })
                ] })
              ] })
            ] }, w.title);
          }) })
        ] }) }, section.id);
      case "testimonials":
        return /* @__PURE__ */ jsxs("section", { id: section.id, className: "relative py-20 bg-background text-navy-deep overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
            /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
              c.title,
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 gap-6", children: (c.list || []).map((t, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 30
            }, whileInView: {
              opacity: 1,
              y: 0
            }, viewport: {
              once: true
            }, transition: {
              delay: i * 0.1,
              duration: 0.6
            }, className: "bg-card border border-border rounded-3xl p-8 shadow-sm text-navy-deep", children: [
              /* @__PURE__ */ jsx(Quote, { className: "text-orange mb-4", size: 28 }),
              /* @__PURE__ */ jsxs("p", { className: "font-display text-xl leading-snug text-navy-deep", children: [
                '"',
                t.q,
                '"'
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center justify-between", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("div", { className: "font-semibold", children: t.a }),
                  /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-widest", children: t.r })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "flex gap-0.5 text-orange", children: Array.from({
                  length: 5
                }).map((_, j) => /* @__PURE__ */ jsx(Star, { size: 14, fill: "currentColor" }, j)) })
              ] })
            ] }, i)) }),
            /* @__PURE__ */ jsx("div", { className: "mt-16 overflow-hidden border-y border-border py-8", children: /* @__PURE__ */ jsx(motion.div, { animate: {
              x: ["0%", "-50%"]
            }, transition: {
              duration: 35,
              repeat: Infinity,
              ease: "linear"
            }, className: "flex gap-16 whitespace-nowrap font-display text-2xl text-navy-deep/20 tracking-widest", children: Array.from({
              length: 2
            }).map((_, k) => /* @__PURE__ */ jsx("div", { className: "flex gap-16", children: (c.logos || []).map((logoName, i) => /* @__PURE__ */ jsx("span", { children: logoName }, i)) }, k)) }) })
          ] })
        ] }, section.id);
      case "enquiry":
        return /* @__PURE__ */ jsx("section", { id: section.id, className: "relative py-20 bg-mist overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }), description: c.description }),
          /* @__PURE__ */ jsx(HomeEnquiryForm, { servicesList })
        ] }) }, section.id);
      default:
        return null;
    }
  }) });
}
function HomeEnquiryForm({
  servicesList
}) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSent(false);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      service: formData.get("service"),
      message: formData.get("message"),
      timestamp: Date.now()
    };
    try {
      await push(ref(db, "submissions"), data);
      setSent(true);
      e.target.reset();
    } catch (err) {
      console.error("Firebase submit error:", err);
      setError(err.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "grid md:grid-cols-2 gap-5", children: [
    [{
      n: "name",
      l: "Your name",
      icon: User
    }, {
      n: "email",
      l: "Email",
      icon: Mail,
      type: "email"
    }, {
      n: "phone",
      l: "Phone",
      icon: Phone
    }, {
      n: "company",
      l: "Company",
      icon: Building2
    }].map((f) => /* @__PURE__ */ jsx(FloatingInput, { ...f }, f.n)),
    /* @__PURE__ */ jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsx(FloatingSelect, { name: "service", label: "Service of interest", options: servicesList }) }),
    /* @__PURE__ */ jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsx(FloatingTextarea, { name: "message", label: "Tell us more", icon: MessageSquare }) }),
    /* @__PURE__ */ jsxs("div", { className: "md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        sent && /* @__PURE__ */ jsx("span", { className: "text-sm text-green-600 font-medium", children: "Thanks — we'll be in touch soon." }),
        error && /* @__PURE__ */ jsx("span", { className: "text-sm text-red-500 font-medium", children: error }),
        !sent && !error && /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "By submitting you agree to be contacted by our team." })
      ] }),
      /* @__PURE__ */ jsxs(motion.button, { whileHover: {
        scale: loading ? 1 : 1.02
      }, whileTap: {
        scale: loading ? 1 : 0.98
      }, type: "submit", disabled: loading, className: "group inline-flex items-center gap-2 rounded-full bg-orange px-8 py-4 font-semibold text-white glow-orange disabled:opacity-50", children: [
        loading ? "Sending..." : "Send enquiry",
        !loading && /* @__PURE__ */ jsx(ArrowRight, { className: "transition-transform group-hover:translate-x-1", size: 18 })
      ] })
    ] })
  ] });
}
function FloatingInput({
  name,
  l,
  icon: Icon,
  type = "text"
}) {
  return /* @__PURE__ */ jsxs("label", { className: "group relative block", children: [
    /* @__PURE__ */ jsx("input", { type, name, required: true, placeholder: " ", className: "peer w-full rounded-2xl border border-border bg-card px-12 py-4 outline-none focus:border-orange transition text-foreground" }),
    /* @__PURE__ */ jsx(Icon, { className: "absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground peer-focus:text-orange", size: 18 }),
    /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute left-12 top-1/2 -translate-y-1/2 px-1 bg-card text-muted-foreground text-sm transition-all peer-focus:-top-0 peer-focus:text-xs peer-focus:text-orange peer-[:not(:placeholder-shown)]:-top-0 peer-[:not(:placeholder-shown)]:text-xs", children: l })
  ] });
}
function FloatingSelect({
  name,
  label,
  options
}) {
  return /* @__PURE__ */ jsx("label", { className: "relative block", children: /* @__PURE__ */ jsxs("select", { name, required: true, defaultValue: "", className: "w-full rounded-2xl border border-border bg-card px-4 py-4 outline-none focus:border-orange text-foreground", children: [
    /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: label }),
    options.map((o) => /* @__PURE__ */ jsx("option", { value: o, className: "text-foreground", children: o }, o))
  ] }) });
}
function FloatingTextarea({
  name,
  label,
  icon: Icon
}) {
  return /* @__PURE__ */ jsxs("label", { className: "group relative block", children: [
    /* @__PURE__ */ jsx("textarea", { name, rows: 5, required: true, placeholder: " ", className: "peer w-full rounded-2xl border border-border bg-card px-12 py-4 outline-none focus:border-orange text-foreground" }),
    /* @__PURE__ */ jsx(Icon, { className: "absolute left-4 top-5 text-muted-foreground peer-focus:text-orange", size: 18 }),
    /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute left-12 top-5 px-1 bg-card text-muted-foreground text-sm transition-all peer-focus:-top-0 peer-focus:text-xs peer-focus:text-orange peer-[:not(:placeholder-shown)]:-top-0 peer-[:not(:placeholder-shown)]:text-xs", children: label })
  ] });
}
export {
  Home as component
};
