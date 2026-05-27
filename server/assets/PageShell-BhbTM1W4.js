import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { motion } from "motion/react";
import { Fragment as Fragment$1 } from "react";
function PageShell({ children }) {
  return /* @__PURE__ */ jsx(
    motion.main,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0 },
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      className: "pt-20",
      children
    }
  );
}
function SectionHeader({
  eyebrow,
  title,
  description,
  light = false
}) {
  return /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mb-16", children: [
    eyebrow && /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        className: "inline-flex items-center gap-2 mb-5",
        children: [
          /* @__PURE__ */ jsx("span", { className: `h-px w-8 ${light ? "bg-white/40" : "bg-orange"}` }),
          /* @__PURE__ */ jsx("span", { className: `text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-white/60" : "text-orange"}`, children: eyebrow })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      motion.h2,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: `font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance ${light ? "text-white" : "text-navy-deep"}`,
        children: title
      }
    ),
    description && /* @__PURE__ */ jsx(
      motion.p,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, delay: 0.1 },
        className: `mt-6 text-lg leading-relaxed max-w-2xl ${light ? "text-white/60" : "text-muted-foreground"}`,
        children: description
      }
    )
  ] });
}
function Reveal({ children, delay = 0 }) {
  return /* @__PURE__ */ jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-60px" },
      transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
      children
    }
  );
}
function GradientItalic({ text, className = "" }) {
  if (!text) return null;
  const words = text.split(" ");
  return /* @__PURE__ */ jsx(Fragment, { children: words.map((word, idx) => /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx("span", { className: `text-gradient-orange italic inline-block ${className}`, children: word }),
    idx < words.length - 1 ? " " : ""
  ] }, idx)) });
}
export {
  GradientItalic as G,
  PageShell as P,
  Reveal as R,
  SectionHeader as S
};
