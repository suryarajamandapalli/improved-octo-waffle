import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import * as Icons from "lucide-react";
import { P as PageShell, S as SectionHeader, G as GradientItalic } from "./PageShell-BhbTM1W4.js";
import { h as Route, d as DEFAULT_PORTFOLIO } from "./router-B6j0NR2p.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
function Portfolio() {
  const {
    pageData
  } = Route.useLoaderData();
  const page = pageData || DEFAULT_PORTFOLIO;
  const sections = page.sections || DEFAULT_PORTFOLIO.sections;
  sections.find((s) => s.id === "hero");
  const projectsSection = sections.find((s) => s.id === "projects");
  sections.find((s) => s.id === "case_studies");
  sections.find((s) => s.id === "awards");
  const activeSections = [...sections].filter((s) => s.active !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const [filter, setFilter] = useState("All");
  const projectList = projectsSection?.content?.list || DEFAULT_PORTFOLIO.sections.find((s) => s.id === "projects")?.content.list || [];
  const filters = projectsSection?.content?.filters || DEFAULT_PORTFOLIO.sections.find((s) => s.id === "projects")?.content.filters || ["All"];
  const filteredProjects = filter === "All" ? projectList : projectList.filter((p) => p.c === filter);
  return /* @__PURE__ */ jsx(PageShell, { children: activeSections.map((section) => {
    const c = section.content;
    switch (section.id) {
      case "hero":
        return /* @__PURE__ */ jsxs("section", { className: "relative -mt-20 pt-36 pb-16 bg-mist text-navy-deep overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(255,122,0,0.1),transparent_55%)]" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-orange mb-6 font-semibold", children: c.eyebrow }),
            /* @__PURE__ */ jsxs(motion.h1, { initial: {
              opacity: 0,
              y: 30
            }, animate: {
              opacity: 1,
              y: 0
            }, transition: {
              duration: 0.8
            }, className: "font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight max-w-5xl text-balance text-navy-deep", children: [
              c.title,
              " ",
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] })
          ] })
        ] }, section.id);
      case "projects":
        return /* @__PURE__ */ jsx("section", { className: "py-16 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2 mb-12", children: (filters || []).map((f) => /* @__PURE__ */ jsx("button", { onClick: () => setFilter(f), className: `px-5 py-2.5 rounded-full text-sm font-medium border transition ${filter === f ? "bg-navy-deep text-white border-navy-deep" : "bg-card border-border text-muted-foreground hover:border-orange hover:text-navy-deep"}`, children: f }, f)) }),
          /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: /* @__PURE__ */ jsx(AnimatePresence, { mode: "popLayout", children: (filteredProjects || []).map((p, i) => {
            const defaultItem = DEFAULT_PORTFOLIO.sections.find((s) => s.id === "projects")?.content.list?.find((item) => item.t === p.t);
            const imageUrl = p.imageUrl || defaultItem?.imageUrl;
            return /* @__PURE__ */ jsxs(motion.div, { layout: true, initial: {
              opacity: 0,
              scale: 0.9
            }, animate: {
              opacity: 1,
              scale: 1
            }, exit: {
              opacity: 0,
              scale: 0.9
            }, transition: {
              delay: i * 0.03
            }, whileHover: {
              y: -8
            }, className: "group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer", children: [
              imageUrl ? /* @__PURE__ */ jsx("img", { src: imageUrl, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105", alt: p.t }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${p.color}` }),
                /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg opacity-30" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" }),
              /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 p-7 flex flex-col justify-between text-white", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between", children: [
                  /* @__PURE__ */ jsx("span", { className: "glass rounded-full px-3 py-1 text-xs uppercase tracking-widest", children: p.c }),
                  /* @__PURE__ */ jsx("span", { className: "text-xs opacity-70", children: p.year })
                ] }),
                /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h3", { className: "font-display text-3xl font-bold", children: p.t }) })
              ] })
            ] }, p.t);
          }) }) })
        ] }) }, section.id);
      case "case_studies":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-mist", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            " ",
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "space-y-6", children: (c.list || []).map((cs, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
            opacity: 0,
            y: 30
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: true
          }, transition: {
            delay: i * 0.1
          }, className: "grid md:grid-cols-3 bg-card border border-border rounded-3xl overflow-hidden", children: [
            /* @__PURE__ */ jsxs("div", { className: `relative h-48 md:h-auto bg-gradient-to-br ${cs.color}`, children: [
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg opacity-30" }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid place-items-center text-white font-display text-5xl font-bold", children: cs.m })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "md:col-span-2 p-8 flex flex-col justify-center", children: [
              /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl font-bold mb-3", children: cs.t }),
              /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: cs.d }),
              /* @__PURE__ */ jsxs("button", { className: "self-start mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange", children: [
                "Read story ",
                /* @__PURE__ */ jsx(Icons.ArrowRight, { size: 14 })
              ] })
            ] })
          ] }, cs.t)) })
        ] }) }, section.id);
      case "awards":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            " ",
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "space-y-3", children: (c.list || []).map((a, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
            opacity: 0,
            x: -30
          }, whileInView: {
            opacity: 1,
            x: 0
          }, viewport: {
            once: true
          }, transition: {
            delay: i * 0.08
          }, className: "flex items-center gap-6 bg-card border border-border rounded-2xl p-6 hover:border-orange transition group", children: [
            /* @__PURE__ */ jsx(Icons.Trophy, { className: "text-orange flex-shrink-0", size: 28 }),
            /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsx("div", { className: "font-display text-lg font-semibold", children: a.t }),
              /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children: a.c })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "font-display text-2xl font-bold text-muted-foreground/40 group-hover:text-orange transition", children: a.y })
          ] }, a.t)) })
        ] }) }, section.id);
      default:
        return null;
    }
  }) });
}
export {
  Portfolio as component
};
