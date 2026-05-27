import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { P as PageShell, G as GradientItalic, S as SectionHeader, R as Reveal } from "./PageShell-BhbTM1W4.js";
import { j as Route, D as DEFAULT_ABOUT } from "./router-B6j0NR2p.js";
import "react";
import "@tanstack/react-query";
const getIcon = (name) => {
  const IconComponent = Icons[name];
  return IconComponent || Icons.HelpCircle;
};
function About() {
  const {
    pageData
  } = Route.useLoaderData();
  const page = pageData || DEFAULT_ABOUT;
  const sections = page.sections || DEFAULT_ABOUT.sections;
  const activeSections = [...sections].filter((s) => s.active !== false && s.id !== "team").sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  return /* @__PURE__ */ jsx(PageShell, { children: activeSections.map((section) => {
    const c = section.content;
    switch (section.id) {
      case "hero":
        return /* @__PURE__ */ jsxs("section", { className: "relative -mt-20 bg-mist text-navy-deep overflow-hidden pt-36 pb-16", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,122,0,0.1),transparent_60%)]" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12", children: [
            /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8", children: [
              /* @__PURE__ */ jsx(motion.div, { initial: {
                opacity: 0,
                y: 10
              }, animate: {
                opacity: 1,
                y: 0
              }, className: "text-xs uppercase tracking-[0.3em] text-orange mb-6 font-semibold", children: c.eyebrow }),
              /* @__PURE__ */ jsxs(motion.h1, { initial: {
                opacity: 0,
                y: 30
              }, animate: {
                opacity: 1,
                y: 0
              }, transition: {
                duration: 0.8
              }, className: "font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight text-balance text-navy-deep", children: [
                c.title,
                /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
                c.titleSuffix
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "lg:col-span-4 lg:pt-16", children: /* @__PURE__ */ jsx(motion.p, { initial: {
              opacity: 0
            }, animate: {
              opacity: 1
            }, transition: {
              delay: 0.4
            }, className: "text-muted-foreground leading-relaxed", children: c.description }) })
          ] })
        ] }, section.id);
      case "story":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center", children: [
          /* @__PURE__ */ jsxs(Reveal, { children: [
            /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
              c.title,
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] }) }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-5 text-muted-foreground leading-relaxed", children: [
              /* @__PURE__ */ jsx("p", { children: c.paragraph1 }),
              /* @__PURE__ */ jsx("p", { children: c.paragraph2 })
            ] })
          ] }),
          /* @__PURE__ */ jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxs("div", { className: "relative aspect-square rounded-[2rem] overflow-hidden bg-navy-deep", children: [
            /* @__PURE__ */ jsx("img", { src: c.imageUrl || "/images/about_story.png", alt: "Gurmitraa Workspace", className: "absolute inset-0 w-full h-full object-cover opacity-40" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/80 to-transparent" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,122,0,0.35),transparent_55%)]" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex flex-col justify-end pb-16", children: /* @__PURE__ */ jsxs("div", { className: "font-display text-white text-center px-8 z-10", children: [
              /* @__PURE__ */ jsx("div", { className: "text-[#ff9f43] text-sm tracking-[0.4em]", children: "EST. 2013" }),
              /* @__PURE__ */ jsx("div", { className: "mt-4 text-5xl font-bold", children: c.yearsText }),
              /* @__PURE__ */ jsx("div", { className: "mt-2 text-white/60 text-sm", children: c.yearsSub })
            ] }) })
          ] }) })
        ] }) }, section.id);
      case "vision_mission":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-mist", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-8 mb-16", children: [
            /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", { className: "bg-card border border-border rounded-3xl p-10 h-full", children: [
              /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-orange mb-4", children: "Vision" }),
              /* @__PURE__ */ jsx("p", { className: "font-display text-2xl leading-snug text-navy-deep", children: c.visionText })
            ] }) }),
            /* @__PURE__ */ jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxs("div", { className: "bg-card border border-border rounded-3xl p-10 h-full relative overflow-hidden text-navy-deep", children: [
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-orange mb-4 font-semibold", children: "Mission" }),
                /* @__PURE__ */ jsx("p", { className: "font-display text-2xl leading-snug", children: c.missionText })
              ] })
            ] }) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: (c.values || []).map((v, i) => {
            const Icon = getIcon(v.icon);
            return /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 30
            }, whileInView: {
              opacity: 1,
              y: 0
            }, viewport: {
              once: true
            }, transition: {
              delay: i * 0.07
            }, className: "bg-card border border-border rounded-2xl p-6 hover:border-orange transition group", children: [
              /* @__PURE__ */ jsx(Icon, { className: "text-orange mb-4 group-hover:scale-110 transition", size: 26 }),
              /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold text-lg mb-1", children: v.t }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: v.d })
            ] }, v.t);
          }) })
        ] }) }, section.id);
      // Team section removed
      case "why_us":
        return /* @__PURE__ */ jsxs("section", { className: "py-20 bg-mist text-navy-deep relative overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
                c.title,
                /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
                c.titleSuffix
              ] }) }),
              /* @__PURE__ */ jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxs("div", { className: "relative aspect-[16/10] mt-8 rounded-2xl overflow-hidden bg-mist border border-border", children: [
                /* @__PURE__ */ jsx("img", { src: c.imageUrl || "/images/about_why_us.png", alt: "Our Team Collaborating", className: "w-full h-full object-cover opacity-80" }),
                /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-mist via-transparent to-transparent" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "space-y-4", children: (c.items || []).map((p, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              x: 20
            }, whileInView: {
              opacity: 1,
              x: 0
            }, viewport: {
              once: true
            }, transition: {
              delay: i * 0.05
            }, className: "flex items-start gap-4 bg-card border border-border rounded-2xl p-5 shadow-sm text-navy-deep", children: [
              /* @__PURE__ */ jsx(Icons.CheckCircle2, { className: "text-orange flex-shrink-0 mt-0.5", size: 20 }),
              /* @__PURE__ */ jsx("span", { className: "text-navy-deep/90", children: p })
            ] }, p)) })
          ] })
        ] }, section.id);
      case "timeline":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-orange via-orange/30 to-transparent" }),
            /* @__PURE__ */ jsx("div", { className: "space-y-12", children: (c.list || []).map((t, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 30
            }, whileInView: {
              opacity: 1,
              y: 0
            }, viewport: {
              once: true
            }, transition: {
              delay: i * 0.08
            }, className: `relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`, children: [
              /* @__PURE__ */ jsx("div", { className: "absolute left-4 md:left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-orange ring-4 ring-orange/20" }),
              /* @__PURE__ */ jsxs("div", { className: `md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"} pl-12 md:pl-0`, children: [
                /* @__PURE__ */ jsx("div", { className: "text-orange font-display text-3xl font-bold", children: t.y }),
                /* @__PURE__ */ jsx("h4", { className: "font-display text-xl font-semibold mt-1", children: t.t }),
                /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm mt-2", children: t.d })
              ] })
            ] }, t.y)) })
          ] })
        ] }) }, section.id);
      case "cta":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-mist overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 grid md:grid-cols-12 gap-12 items-center", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-7 text-left space-y-6", children: [
            /* @__PURE__ */ jsxs("h2", { className: "font-display text-4xl md:text-5xl lg:text-6xl font-bold text-balance text-navy-deep leading-tight", children: [
              c.title,
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] }),
            c.ceoTalk && /* @__PURE__ */ jsxs("div", { className: "relative pl-6 border-l-2 border-orange my-6", children: [
              /* @__PURE__ */ jsx(Icons.Quote, { className: "absolute -left-3 -top-3 text-orange/10 h-10 w-10 pointer-events-none" }),
              /* @__PURE__ */ jsxs("p", { className: "text-lg italic text-muted-foreground leading-relaxed", children: [
                '"',
                c.ceoTalk,
                '"'
              ] }),
              c.ceoName && /* @__PURE__ */ jsxs("div", { className: "mt-2 text-sm font-semibold text-navy-deep", children: [
                "— ",
                c.ceoName
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs(Link, { to: c.ctaLink, className: "inline-flex items-center gap-2 rounded-full bg-orange px-7 py-4 font-semibold text-white glow-orange hover:bg-orange-glow transition", children: [
              c.ctaText,
              " ",
              /* @__PURE__ */ jsx(Icons.ArrowRight, { size: 18 })
            ] }) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "md:col-span-5 flex justify-center", children: /* @__PURE__ */ jsx("div", { className: "relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-elegant border border-border", children: /* @__PURE__ */ jsx("img", { src: c.ceoImage || "/images/ceo.png", alt: c.ceoName || "CEO", className: "w-full h-full object-cover transition-transform duration-500 hover:scale-105" }) }) })
        ] }) }, section.id);
      default:
        return null;
    }
  }) });
}
export {
  About as component
};
