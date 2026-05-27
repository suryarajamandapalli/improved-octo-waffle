import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { P as PageShell, G as GradientItalic, S as SectionHeader, R as Reveal } from "./PageShell-BhbTM1W4.js";
import { g as Route, e as DEFAULT_PRODUCTS } from "./router-B6j0NR2p.js";
import "react";
import "@tanstack/react-query";
const getIcon = (name) => {
  const IconComponent = Icons[name];
  return IconComponent || Icons.HelpCircle;
};
function Products() {
  const {
    pageData
  } = Route.useLoaderData();
  const page = pageData || DEFAULT_PRODUCTS;
  const sections = page.sections || DEFAULT_PRODUCTS.sections;
  const activeSections = [...sections].filter((s) => s.active !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  return /* @__PURE__ */ jsx(PageShell, { children: activeSections.map((section) => {
    const c = section.content;
    switch (section.id) {
      case "hero":
        return /* @__PURE__ */ jsxs("section", { className: "relative -mt-20 pt-36 pb-16 bg-mist text-navy-deep overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,122,0,0.1),transparent_60%)]" }),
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
              " ",
              c.titleSuffix
            ] }),
            /* @__PURE__ */ jsx("p", { className: "mt-8 max-w-2xl text-lg text-muted-foreground", children: c.description })
          ] })
        ] }, section.id);
      case "showcase":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            " ",
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            " ",
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 gap-6", children: (c.list || []).map((p, i) => {
            const Icon = getIcon(p.icon);
            const defaultItem = DEFAULT_PRODUCTS.sections.find((s) => s.id === "showcase")?.content?.list?.find((item) => item.t === p.t);
            const imageUrl = p.imageUrl || defaultItem?.imageUrl;
            return /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 30
            }, whileInView: {
              opacity: 1,
              y: 0
            }, viewport: {
              once: true
            }, transition: {
              delay: i % 2 * 0.1
            }, whileHover: {
              y: -8,
              rotateX: 2,
              rotateY: -2
            }, style: {
              transformStyle: "preserve-3d"
            }, className: "group relative aspect-[5/4] rounded-3xl overflow-hidden cursor-pointer", children: [
              imageUrl ? /* @__PURE__ */ jsx("img", { src: imageUrl, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105", alt: p.t }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${p.color}` }),
                /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg opacity-30" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" }),
              /* @__PURE__ */ jsx(motion.div, { className: "absolute -right-10 -top-10 h-60 w-60 rounded-full bg-white/10 blur-3xl", animate: {
                scale: [1, 1.2, 1]
              }, transition: {
                duration: 8,
                repeat: Infinity
              } }),
              /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 p-10 flex flex-col justify-between text-white", children: [
                /* @__PURE__ */ jsx(Icon, { size: 40 }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("h3", { className: "font-display text-4xl font-bold", children: p.t }),
                  /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-md text-white/80", children: p.d })
                ] })
              ] })
            ] }, p.t);
          }) })
        ] }) }, section.id);
      case "features":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-mist", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center", children: [
          /* @__PURE__ */ jsxs(Reveal, { children: [
            /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
              c.title,
              " ",
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              " ",
              c.titleSuffix
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 gap-3", children: (c.list || []).map((f, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              x: -20
            }, whileInView: {
              opacity: 1,
              x: 0
            }, viewport: {
              once: true
            }, transition: {
              delay: i * 0.05
            }, className: "flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3", children: [
              /* @__PURE__ */ jsx(Icons.CheckCircle2, { className: "text-orange flex-shrink-0", size: 18 }),
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: f })
            ] }, f)) })
          ] }),
          /* @__PURE__ */ jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxs("div", { className: "relative aspect-square rounded-[2rem] bg-gradient-to-br from-navy to-navy-deep overflow-hidden grid-bg group", children: [
            c.imageUrl && /* @__PURE__ */ jsx("img", { src: c.imageUrl, alt: "Enterprise features", className: "absolute inset-0 w-full h-full object-cover opacity-45 mix-blend-luminosity group-hover:mix-blend-normal group-hover:opacity-65 transition duration-700 ease-out" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(255,122,0,0.3),transparent_55%)]" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy/40" }),
            /* @__PURE__ */ jsxs(motion.div, { animate: {
              y: [0, -20, 0]
            }, transition: {
              duration: 6,
              repeat: Infinity
            }, className: "absolute top-10 left-10 glass-dark rounded-2xl p-5 w-48", children: [
              /* @__PURE__ */ jsx("div", { className: "text-xs text-white/50 uppercase tracking-widest", children: "Active users" }),
              /* @__PURE__ */ jsx("div", { className: "text-3xl font-display font-bold text-white mt-1", children: c.activeUsers })
            ] }),
            /* @__PURE__ */ jsxs(motion.div, { animate: {
              y: [0, 20, 0]
            }, transition: {
              duration: 7,
              repeat: Infinity
            }, className: "absolute bottom-10 right-10 glass-dark rounded-2xl p-5 w-48", children: [
              /* @__PURE__ */ jsx("div", { className: "text-xs text-white/50 uppercase tracking-widest", children: "Revenue MoM" }),
              /* @__PURE__ */ jsx("div", { className: "text-3xl font-display font-bold text-gradient-orange mt-1", children: c.revenueMom })
            ] })
          ] }) })
        ] }) }, section.id);
      case "industries":
        return /* @__PURE__ */ jsxs("section", { className: "py-20 bg-background text-navy-deep relative overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
            /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
              c.title,
              " ",
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              " ",
              c.titleSuffix
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4", children: (c.list || []).map((ind, idx) => {
              const Icon = getIcon(ind.icon);
              return /* @__PURE__ */ jsxs(motion.div, { initial: {
                opacity: 0,
                y: 20
              }, whileInView: {
                opacity: 1,
                y: 0
              }, viewport: {
                once: true
              }, transition: {
                delay: idx * 0.05
              }, whileHover: {
                scale: 1.05
              }, className: "bg-card border border-border rounded-2xl p-6 text-center hover:bg-orange/5 transition shadow-sm text-navy-deep", children: [
                /* @__PURE__ */ jsx(Icon, { className: "text-orange mx-auto mb-3", size: 28 }),
                /* @__PURE__ */ jsx("div", { className: "font-display font-semibold", children: ind.t })
              ] }, ind.t);
            }) })
          ] })
        ] }, section.id);
      case "workflow":
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-6", children: [
          /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
            c.title,
            " ",
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            " ",
            c.titleSuffix
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "space-y-4", children: (c.list || []).map((step, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
            opacity: 0,
            x: -30
          }, whileInView: {
            opacity: 1,
            x: 0
          }, viewport: {
            once: true
          }, transition: {
            delay: i * 0.08
          }, className: "flex items-center gap-6 bg-card border border-border rounded-2xl p-6 hover:border-orange transition", children: [
            /* @__PURE__ */ jsxs("div", { className: "font-display text-4xl font-bold text-orange w-16", children: [
              "0",
              i + 1
            ] }),
            /* @__PURE__ */ jsx("div", { className: "font-display text-xl font-semibold", children: step })
          ] }, step)) })
        ] }) }, section.id);
      case "cta":
        const CtaIcon = c.icon ? Icons[c.icon] : null;
        return /* @__PURE__ */ jsx("section", { className: "py-20 bg-mist", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-6 text-center", children: [
          CtaIcon && /* @__PURE__ */ jsx(CtaIcon, { className: "text-orange mx-auto mb-6", size: 40 }),
          /* @__PURE__ */ jsxs("h2", { className: "font-display text-4xl md:text-5xl font-bold text-balance", children: [
            c.title,
            /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
            c.titleSuffix
          ] }),
          /* @__PURE__ */ jsxs(Link, { to: c.ctaLink, className: "mt-8 inline-flex items-center gap-2 rounded-full bg-orange px-7 py-4 font-semibold text-white glow-orange", children: [
            c.ctaText,
            " ",
            /* @__PURE__ */ jsx(Icons.ArrowRight, { size: 18 })
          ] })
        ] }) }, section.id);
      default:
        return null;
    }
  }) });
}
export {
  Products as component
};
