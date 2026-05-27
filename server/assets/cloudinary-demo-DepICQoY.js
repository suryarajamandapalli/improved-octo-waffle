import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { motion } from "motion/react";
import { useState } from "react";
import { Upload, Image, Loader2, ArrowRight, Sliders, Sparkles, Zap, Check, Copy } from "lucide-react";
import { P as PageShell, G as GradientItalic, R as Reveal } from "./PageShell-BhbTM1W4.js";
import { g as getOptimizedImageUrl, u as uploadAssetServerFn } from "./cloudinary-3muXRrDg.js";
import "./server-Mcv-4MW1.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "@tanstack/react-router";
import "@tanstack/react-router/ssr/server";
import "@cloudinary/url-gen";
function CloudinaryDemo() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);
  const [width, setWidth] = useState(400);
  const [quality, setQuality] = useState(70);
  const [blur, setBlur] = useState(false);
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setUploadResult(null);
      setError(null);
    }
  };
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const reader = new FileReader();
      const base64Promise = new Promise((resolve, reject) => {
        reader.onload = () => resolve(reader.result);
        reader.onerror = (err) => reject(err);
      });
      reader.readAsDataURL(file);
      const fileBase64 = await base64Promise;
      const result = await uploadAssetServerFn({
        data: {
          fileBase64,
          filename: file.name
        }
      });
      setUploadResult(result);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to upload file to Cloudinary.");
    } finally {
      setLoading(false);
    }
  };
  const optimizedUrl = uploadResult ? getOptimizedImageUrl(uploadResult.public_id, {
    width,
    quality
  }) : null;
  const copyToClipboard = () => {
    if (optimizedUrl) {
      navigator.clipboard.writeText(optimizedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  return /* @__PURE__ */ jsxs(PageShell, { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative -mt-20 pt-40 pb-24 bg-navy-deep text-white overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg opacity-60" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(255,122,0,0.25),transparent_55%)]" }),
      /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
        /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-orange mb-6", children: "Cloudinary Integration" }),
        /* @__PURE__ */ jsxs(motion.h1, { initial: {
          opacity: 0,
          y: 30
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.8
        }, className: "font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight text-balance", children: [
          "Media & ",
          /* @__PURE__ */ jsx(GradientItalic, { text: "Assets" }),
          " uploader."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-8 max-w-2xl text-lg text-white/70", children: "Upload your images securely to Cloudinary, apply real-time optimizations, and optimize delivery performance." })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-5 space-y-8", children: [
        /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", { className: "bg-card border border-border rounded-3xl p-8 shadow-sm", children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display text-2xl font-bold mb-6 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Upload, { className: "text-orange", size: 22 }),
            "Upload Asset"
          ] }),
          /* @__PURE__ */ jsxs("form", { onSubmit: handleUpload, className: "space-y-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "border-2 border-dashed border-border hover:border-orange rounded-2xl p-6 text-center cursor-pointer transition relative group", children: [
              /* @__PURE__ */ jsx("input", { type: "file", accept: "image/*", onChange: handleFileChange, className: "absolute inset-0 opacity-0 cursor-pointer" }),
              previewUrl ? /* @__PURE__ */ jsx("div", { className: "relative aspect-video rounded-xl overflow-hidden bg-mist", children: /* @__PURE__ */ jsx("img", { src: previewUrl, alt: "Preview", className: "w-full h-full object-cover" }) }) : /* @__PURE__ */ jsxs("div", { className: "py-8 space-y-3", children: [
                /* @__PURE__ */ jsx("div", { className: "h-12 w-12 rounded-xl bg-orange/10 grid place-items-center mx-auto text-orange group-hover:scale-110 transition", children: /* @__PURE__ */ jsx(Image, { size: 24 }) }),
                /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold", children: "Click to choose or drag image" }),
                /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: "PNG, JPG, WebP up to 10MB" })
              ] })
            ] }),
            error && /* @__PURE__ */ jsx("div", { className: "text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl p-3", children: error }),
            /* @__PURE__ */ jsx(motion.button, { whileHover: {
              scale: file && !loading ? 1.02 : 1
            }, whileTap: {
              scale: file && !loading ? 0.98 : 1
            }, type: "submit", disabled: !file || loading, className: "w-full group inline-flex items-center justify-center gap-2 rounded-xl bg-orange px-6 py-4 font-semibold text-white glow-orange disabled:opacity-50 disabled:cursor-not-allowed transition", children: loading ? /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(Loader2, { className: "animate-spin", size: 18 }),
              "Uploading to Cloudinary..."
            ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
              "Upload secure asset",
              /* @__PURE__ */ jsx(ArrowRight, { size: 18, className: "transition-transform group-hover:translate-x-1" })
            ] }) })
          ] })
        ] }) }),
        uploadResult && /* @__PURE__ */ jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxs("div", { className: "bg-card border border-border rounded-3xl p-8 space-y-6", children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display text-2xl font-bold flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Sliders, { className: "text-orange", size: 22 }),
            "Transformations"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm mb-2", children: [
                /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Width (px)" }),
                /* @__PURE__ */ jsxs("span", { className: "font-semibold", children: [
                  width,
                  "px"
                ] })
              ] }),
              /* @__PURE__ */ jsx("input", { type: "range", min: "100", max: "1200", value: width, onChange: (e) => setWidth(Number(e.target.value)), className: "w-full accent-orange" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm mb-2", children: [
                /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Quality (%)" }),
                /* @__PURE__ */ jsxs("span", { className: "font-semibold", children: [
                  quality,
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsx("input", { type: "range", min: "10", max: "100", value: quality, onChange: (e) => setQuality(Number(e.target.value)), className: "w-full accent-orange" })
            ] })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-7 space-y-8", children: uploadResult ? /* @__PURE__ */ jsx(Reveal, { delay: 0.2, children: /* @__PURE__ */ jsxs("div", { className: "bg-card border border-border rounded-3xl p-8 space-y-8 h-full", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display text-2xl font-bold mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Sparkles, { className: "text-orange", size: 22 }),
            "Optimized Asset Delivery"
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Cloudinary automatically delivers the asset in the optimal format (like AVIF or WebP) and quality level for your browser." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "Original Image" }),
            /* @__PURE__ */ jsx("div", { className: "aspect-square rounded-2xl overflow-hidden border border-border bg-mist", children: /* @__PURE__ */ jsx("img", { src: uploadResult.secure_url, alt: "Original", className: "w-full h-full object-cover" }) }),
            /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted-foreground", children: [
              "Raw Dimensions: ",
              uploadResult.width,
              " × ",
              uploadResult.height,
              "px ",
              /* @__PURE__ */ jsx("br", {}),
              "Format: ",
              uploadResult.format
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "text-xs uppercase tracking-widest text-orange flex items-center gap-1", children: [
              /* @__PURE__ */ jsx(Zap, { size: 12, className: "fill-orange" }),
              "Cloudinary Optimized"
            ] }),
            /* @__PURE__ */ jsx("div", { className: "aspect-square rounded-2xl overflow-hidden border border-orange bg-mist relative", children: /* @__PURE__ */ jsx("img", { src: optimizedUrl || "", alt: "Optimized", className: "w-full h-full object-cover" }) }),
            /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted-foreground", children: [
              "Applied Dimensions: ",
              width,
              "px Width ",
              /* @__PURE__ */ jsx("br", {}),
              "Format: auto (WebP/AVIF fallback) ",
              /* @__PURE__ */ jsx("br", {}),
              "Quality: ",
              quality,
              " (Auto-smart)"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-mist border border-border rounded-2xl p-5 space-y-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "Cloudinary URL" }),
            /* @__PURE__ */ jsx("button", { onClick: copyToClipboard, className: "inline-flex items-center gap-1.5 text-xs font-semibold text-orange hover:text-orange-glow transition", children: copied ? /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(Check, { size: 14 }),
              " Copied!"
            ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(Copy, { size: 14 }),
              " Copy URL"
            ] }) })
          ] }),
          /* @__PURE__ */ jsx("code", { className: "block text-xs select-all break-all bg-card p-3 rounded-lg border border-border font-mono max-h-24 overflow-y-auto", children: optimizedUrl })
        ] })
      ] }) }) : /* @__PURE__ */ jsx("div", { className: "h-full min-h-[400px] rounded-3xl border-2 border-dashed border-border grid place-items-center text-center p-8 bg-card/50", children: /* @__PURE__ */ jsxs("div", { className: "space-y-3 max-w-sm", children: [
        /* @__PURE__ */ jsx(Image, { size: 40, className: "text-muted-foreground/40 mx-auto" }),
        /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold text-lg", children: "No asset uploaded yet" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Upload an image in the left panel to trigger Cloudinary's real-time optimization engine and preview results here." })
      ] }) }) })
    ] }) })
  ] });
}
export {
  CloudinaryDemo as component
};
