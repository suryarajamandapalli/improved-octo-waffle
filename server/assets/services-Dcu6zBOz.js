import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import * as Icons from "lucide-react";
import { P as PageShell, S as SectionHeader, G as GradientItalic, R as Reveal } from "./PageShell-BhbTM1W4.js";
import { R as Route, f as DEFAULT_SERVICES } from "./router-B6j0NR2p.js";
import "@tanstack/react-query";
const getIcon = (name) => {
  const IconComponent = Icons[name];
  return IconComponent || Icons.HelpCircle;
};
function Services() {
  const {
    pageData
  } = Route.useLoaderData();
  const page = pageData || DEFAULT_SERVICES;
  const sections = page.sections || DEFAULT_SERVICES.sections;
  const activeSections = [...sections].filter((s) => s.active !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  return /* @__PURE__ */ jsx(PageShell, { children: activeSections.map((section) => {
    const c = section.content;
    switch (section.id) {
      case "hero":
        return /* @__PURE__ */ jsxs("section", { className: "relative -mt-20 pt-36 pb-16 bg-mist text-navy-deep overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,122,0,0.1),transparent_55%)]" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
            /* @__PURE__ */ jsx(motion.div, { initial: {
              opacity: 0
            }, animate: {
              opacity: 1
            }, className: "text-xs uppercase tracking-[0.3em] text-orange mb-6 font-semibold", children: c.eyebrow }),
            /* @__PURE__ */ jsxs(motion.h1, { initial: {
              opacity: 0,
              y: 30
            }, animate: {
              opacity: 1,
              y: 0
            }, transition: {
              duration: 0.8
            }, className: "font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight text-balance max-w-5xl text-navy-deep", children: [
              c.title,
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] }),
            /* @__PURE__ */ jsx(motion.p, { initial: {
              opacity: 0
            }, animate: {
              opacity: 1
            }, transition: {
              delay: 0.4
            }, className: "mt-8 max-w-2xl text-lg text-muted-foreground", children: c.description })
          ] })
        ] }, section.id);
      case "list":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: (c.list || []).map((s, i) => {
            const Icon = getIcon(s.icon);
            return /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 30
            }, whileInView: {
              opacity: 1,
              y: 0
            }, viewport: {
              once: true
            }, transition: {
              delay: i * 0.05
            }, whileHover: {
              y: -6
            }, className: "group relative bg-card border border-border rounded-3xl p-7 hover:border-orange transition flex flex-col animate-card", children: [
              /* @__PURE__ */ jsx("div", { className: "h-12 w-12 rounded-2xl bg-orange/10 grid place-items-center mb-5 group-hover:bg-orange transition", children: /* @__PURE__ */ jsx(Icon, { className: "text-orange group-hover:text-white transition", size: 22 }) }),
              /* @__PURE__ */ jsx("h3", { className: "font-display text-xl font-semibold mb-2", children: s.t }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-5", children: s.d }),
              /* @__PURE__ */ jsx("ul", { className: "space-y-1.5 mb-6 text-xs text-muted-foreground", children: (s.b || []).map((x) => /* @__PURE__ */ jsxs("li", { children: [
                "— ",
                x
              ] }, x)) }),
              /* @__PURE__ */ jsxs(Link, { to: "/contact", className: "mt-auto inline-flex items-center gap-1 text-sm font-semibold text-navy-deep group-hover:text-orange transition", children: [
                "Discuss ",
                /* @__PURE__ */ jsx(Icons.ArrowRight, { size: 14 })
              ] })
            ] }, s.t);
          }) })
        ] }) }, section.id);
      case "process":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-mist", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6", children: (c.list || []).map((p, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
            opacity: 0,
            y: 30
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: true
          }, transition: {
            delay: i * 0.1
          }, className: "relative bg-card rounded-3xl p-8 border border-border overflow-hidden group", children: [
            /* @__PURE__ */ jsxs("div", { className: "absolute -right-6 -top-6 font-display text-9xl font-bold text-orange/5 group-hover:text-orange/10 transition", children: [
              "0",
              i + 1
            ] }),
            /* @__PURE__ */ jsx("h4", { className: "relative font-display text-2xl font-semibold mb-2", children: p }),
            /* @__PURE__ */ jsx("p", { className: "relative text-sm text-muted-foreground", children: c.descs?.[i] || "" })
          ] }, p)) })
        ] }) }, section.id);
      case "tech_stack":
        return /* @__PURE__ */ jsxs("section", { className: "py-20 bg-mist text-navy-deep relative overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
            /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
              c.title,
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3", children: (c.stack || []).map((tech, i) => /* @__PURE__ */ jsx(motion.div, { initial: {
              opacity: 0,
              scale: 0.9
            }, whileInView: {
              opacity: 1,
              scale: 1
            }, viewport: {
              once: true
            }, transition: {
              delay: i * 0.02
            }, whileHover: {
              scale: 1.05
            }, className: "bg-card border border-border rounded-xl px-5 py-4 text-center font-display font-medium text-navy-deep hover:bg-orange/5 hover:border-orange transition shadow-sm", children: tech }, tech)) })
          ] })
        ] }, section.id);
      case "benefits":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: (c.list || []).map((b, i) => {
            const Icon = getIcon(b.icon);
            return /* @__PURE__ */ jsx(Reveal, { delay: i * 0.08, children: /* @__PURE__ */ jsxs("div", { className: "relative bg-card border border-border text-navy-deep rounded-3xl p-8 overflow-hidden h-full shadow-sm", children: [
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx(Icon, { className: "text-orange mb-5", size: 28 }),
                /* @__PURE__ */ jsx("h4", { className: "font-display text-xl font-semibold mb-2", children: b.t }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: b.d })
              ] })
            ] }) }, b.t);
          }) })
        ] }) }, section.id);
      case "faq":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-mist", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "space-y-3", children: (c.faqs || []).map((f, i) => /* @__PURE__ */ jsx(FaqItem, { i, ...f }, f.q)) })
        ] }) }, section.id);
      default:
        return null;
    }
  }) });
}
function FaqItem({
  q,
  a,
  i
}) {
  const [open, setOpen] = useState(i === 0);
  return /* @__PURE__ */ jsxs(motion.div, { initial: {
    opacity: 0,
    y: 20
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true
  }, className: "bg-card border border-border rounded-2xl overflow-hidden", children: [
    /* @__PURE__ */ jsxs("button", { onClick: () => setOpen((v) => !v), className: "w-full flex items-center justify-between gap-4 p-6 text-left", children: [
      /* @__PURE__ */ jsx("span", { className: "font-display font-semibold text-lg", children: q }),
      open ? /* @__PURE__ */ jsx(Icons.Minus, { size: 18, className: "text-orange flex-shrink-0" }) : /* @__PURE__ */ jsx(Icons.Plus, { size: 18, className: "text-orange flex-shrink-0" })
    ] }),
    /* @__PURE__ */ jsx(motion.div, { animate: {
      height: open ? "auto" : 0
    }, initial: false, className: "overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "px-6 pb-6 text-muted-foreground", children: a }) })
  ] });
}
export {
  Services as component
};
