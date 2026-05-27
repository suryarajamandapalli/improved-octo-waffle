import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as Icons from "lucide-react";
import { RefreshCw, Settings, Layout, Image, Inbox, LogOut, X, Shield, Lock, Unlock, AlertCircle, Check, Globe, Palette, FileCode, FileText, CheckCircle2, Plus, ChevronDown, ArrowUp, ArrowDown, Eye, EyeOff, Trash2, HelpCircle, Search, Upload, Copy, Mail, Phone, Menu, ChevronRight } from "lucide-react";
import { d as db } from "./firebase-BS_had1z.js";
import { onValue, ref, set, remove } from "firebase/database";
import { u as uploadAssetServerFn } from "./cloudinary-3muXRrDg.js";
import { Toaster, toast } from "sonner";
import { l as deepMerge, b as DEFAULT_GLOBAL, a as DEFAULT_CONTACT, d as DEFAULT_PORTFOLIO, e as DEFAULT_PRODUCTS, f as DEFAULT_SERVICES, D as DEFAULT_ABOUT, c as DEFAULT_HOME } from "./router-B6j0NR2p.js";
import "firebase/app";
import "firebase/auth";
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
import "@tanstack/react-query";
const MASTER_PASSWORD = "gurmitraa2026";
const PAGE_CONFIGS = {
  home: {
    label: "Home Page",
    defaults: DEFAULT_HOME
  },
  about: {
    label: "About Page",
    defaults: DEFAULT_ABOUT
  },
  services: {
    label: "Services Page",
    defaults: DEFAULT_SERVICES
  },
  products: {
    label: "Products Page",
    defaults: DEFAULT_PRODUCTS
  },
  portfolio: {
    label: "Portfolio Page",
    defaults: DEFAULT_PORTFOLIO
  },
  contact: {
    label: "Contact Page",
    defaults: DEFAULT_CONTACT
  }
};
function AdminRoute() {
  const [isMasterAuthenticated, setIsMasterAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  useEffect(() => {
    try {
      const masterSession = localStorage.getItem("gurmitraa_master_auth");
      if (masterSession === "true") {
        setIsMasterAuthenticated(true);
      }
    } catch (e) {
      console.warn("Storage access failed:", e);
    } finally {
      setAuthLoading(false);
    }
  }, []);
  const handleLogout = () => {
    setIsMasterAuthenticated(false);
    try {
      localStorage.removeItem("gurmitraa_master_auth");
    } catch (e) {
      console.warn("Storage access failed:", e);
    }
    toast.success("Successfully logged out");
  };
  if (authLoading) {
    return /* @__PURE__ */ jsx("div", { className: "flex h-screen items-center justify-center bg-[#070b13] text-white", children: /* @__PURE__ */ jsxs("div", { className: "text-center space-y-4", children: [
      /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin text-orange mx-auto", size: 48 }),
      /* @__PURE__ */ jsx("p", { className: "text-white/60 tracking-widest text-sm uppercase", children: "Loading security layer..." })
    ] }) });
  }
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-[#070b13] text-white font-sans antialiased", children: [
    /* @__PURE__ */ jsx(Toaster, { position: "top-right", theme: "dark" }),
    isMasterAuthenticated ? /* @__PURE__ */ jsx(AdminDashboard, { onLogout: handleLogout }) : /* @__PURE__ */ jsx(AdminLogin, { onLoginSuccess: () => setIsMasterAuthenticated(true) })
  ] });
}
function AdminLogin({
  onLoginSuccess
}) {
  const [masterKey, setMasterKey] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (masterKey === MASTER_PASSWORD) {
        try {
          localStorage.setItem("gurmitraa_master_auth", "true");
        } catch (e2) {
          console.warn("Storage access failed:", e2);
        }
        onLoginSuccess();
        toast.success("Master Admin Access Granted");
      } else {
        toast.error("Invalid master passcode");
      }
      setLoading(false);
    }, 600);
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex items-center justify-center bg-[#070b13] relative px-4 overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg opacity-30" }),
    /* @__PURE__ */ jsx("div", { className: "absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-orange/10 rounded-full blur-[100px] pointer-events-none" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" }),
    /* @__PURE__ */ jsxs(motion.div, { initial: {
      opacity: 0,
      y: 30
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      duration: 0.6
    }, className: "w-full max-w-md bg-white/5 border border-white/10 rounded-md p-8 backdrop-blur-xl relative z-10 shadow-2xl", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ jsx("div", { className: "inline-flex h-14 w-14 items-center justify-center rounded bg-orange/15 text-orange mb-4", children: /* @__PURE__ */ jsx(Shield, { size: 28 }) }),
        /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl font-bold tracking-tight text-white", children: "GURMITRAA" }),
        /* @__PURE__ */ jsx("p", { className: "text-white/50 text-sm mt-1", children: "Enterprise CMS Portal" })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-widest text-white/50 font-medium mb-3", children: "Master Access Passcode" }),
          /* @__PURE__ */ jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsx(Lock, { className: "absolute left-4 top-3.5 text-white/30", size: 18 }),
            /* @__PURE__ */ jsx("input", { type: "password", required: true, value: masterKey, onChange: (e) => setMasterKey(e.target.value), placeholder: "Enter master passcode", className: "w-full bg-white/5 border border-white/10 rounded-md pl-12 pr-4 py-3 text-white placeholder-white/20 focus:border-orange focus:ring-1 focus:ring-orange outline-none transition" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("button", { type: "submit", disabled: loading, className: "w-full bg-orange hover:bg-orange/95 text-white font-semibold py-3.5 rounded-md transition shadow-lg shadow-orange/20 flex items-center justify-center gap-2 disabled:opacity-50", children: loading ? /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin", size: 18 }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Unlock, { size: 18 }),
          /* @__PURE__ */ jsx("span", { children: "Verify & Enter Dashboard" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-6 pt-6 border-t border-white/10 text-center", children: /* @__PURE__ */ jsxs("a", { href: "/", className: "inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition", children: [
        /* @__PURE__ */ jsx(Icons.ArrowLeft, { size: 16 }),
        /* @__PURE__ */ jsx("span", { children: "Return to Home" })
      ] }) })
    ] })
  ] });
}
function AdminDashboard({
  onLogout
}) {
  const [activeTab, setActiveTab] = useState("global");
  const [globalData, setGlobalData] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [mediaItems, setMediaItems] = useState([]);
  const [dbLoading, setDbLoading] = useState(true);
  const [mediaPickerTarget, setMediaPickerTarget] = useState(null);
  useEffect(() => {
    setDbLoading(true);
    const unsubGlobal = onValue(ref(db, "global"), (snapshot) => {
      const data = snapshot.val();
      setGlobalData(deepMerge(DEFAULT_GLOBAL, data));
      setDbLoading(false);
    }, (error) => {
      console.error("Firebase fetch error (global):", error);
      toast.error(`Database Error: ${error.message}. Loaded defaults.`);
      setGlobalData(DEFAULT_GLOBAL);
      setDbLoading(false);
    });
    const unsubSubmissions = onValue(ref(db, "submissions"), (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([key, val]) => ({
          id: key,
          ...val
        }));
        list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        setSubmissions(list);
      } else {
        setSubmissions([]);
      }
    }, (error) => {
      console.error("Firebase fetch error (submissions):", error);
      toast.error("Failed to load submissions from database.");
      setSubmissions([]);
    });
    const unsubMedia = onValue(ref(db, "media"), (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([key, val]) => ({
          id: key,
          ...val
        }));
        list.sort((a, b) => (b.uploadedAt || 0) - (a.uploadedAt || 0));
        setMediaItems(list);
      } else {
        setMediaItems([]);
      }
    }, (error) => {
      console.error("Firebase fetch error (media):", error);
      toast.error("Failed to load media assets from database.");
      setMediaItems([]);
    });
    return () => {
      unsubGlobal();
      unsubSubmissions();
      unsubMedia();
    };
  }, []);
  const openMediaPicker = (path, callback) => {
    setMediaPickerTarget({
      path,
      callback
    });
  };
  const selectMediaFromPicker = (url) => {
    if (mediaPickerTarget) {
      mediaPickerTarget.callback(url);
      setMediaPickerTarget(null);
      toast.success("Media selected successfully!");
    }
  };
  if (dbLoading || !globalData) {
    return /* @__PURE__ */ jsx("div", { className: "flex h-screen items-center justify-center bg-[#070b13] text-white", children: /* @__PURE__ */ jsxs("div", { className: "text-center space-y-4", children: [
      /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin text-orange mx-auto", size: 48 }),
      /* @__PURE__ */ jsx("p", { className: "text-white/60 tracking-widest text-sm uppercase", children: "Loading database configurations..." })
    ] }) });
  }
  return /* @__PURE__ */ jsxs("div", { className: "flex h-screen bg-[#070b13] overflow-hidden", children: [
    /* @__PURE__ */ jsxs("aside", { className: "w-80 bg-white/5 border-r border-white/10 flex flex-col justify-between p-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
          /* @__PURE__ */ jsx("img", { src: "/Logo.png", alt: "GURMITRAA Logo", className: "h-10 w-10 object-contain rounded-[4px]" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h1", { className: "font-display font-bold text-lg tracking-tight", children: "GURMITRAA" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-white/50 uppercase tracking-widest font-semibold", children: "Content Engine" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("nav", { className: "space-y-2", children: [{
          id: "global",
          label: "Global Configurations",
          icon: Settings
        }, {
          id: "pages",
          label: "Page & Sections",
          icon: Layout
        }, {
          id: "media",
          label: "Media Library",
          icon: Image
        }, {
          id: "submissions",
          label: "Form Submissions",
          icon: Inbox,
          badge: submissions.length
        }].map((tab) => {
          const TabIcon = tab.icon;
          return /* @__PURE__ */ jsxs("button", { onClick: () => setActiveTab(tab.id), className: `w-full flex items-center justify-between px-4 py-3.5 rounded-md text-sm font-semibold transition-all ${activeTab === tab.id ? "bg-orange text-white shadow-lg shadow-orange/15" : "text-white/70 hover:bg-white/5 hover:text-white"}`, children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(TabIcon, { size: 18 }),
              /* @__PURE__ */ jsx("span", { children: tab.label })
            ] }),
            tab.badge !== void 0 && tab.badge > 0 && /* @__PURE__ */ jsx("span", { className: `px-2 py-0.5 rounded-full text-xs font-bold ${activeTab === tab.id ? "bg-white text-orange" : "bg-orange text-white"}`, children: tab.badge })
          ] }, tab.id);
        }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/5 rounded p-4 space-y-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "h-8 w-8 rounded-full bg-white/10 grid place-items-center text-white/80 font-bold text-sm", children: "M" }),
          /* @__PURE__ */ jsxs("div", { className: "overflow-hidden", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-white/40 uppercase tracking-wider", children: "Signed in as" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-white/90 truncate", children: "Master Admin" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("button", { onClick: onLogout, className: "w-full flex items-center justify-center gap-2 py-2 text-xs font-bold text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/15 border border-red-500/20 rounded-md transition", children: [
          /* @__PURE__ */ jsx(LogOut, { size: 14 }),
          /* @__PURE__ */ jsx("span", { children: "Sign Out" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("main", { className: "flex-1 flex flex-col min-h-screen bg-[#070b13] overflow-y-auto", children: [
      /* @__PURE__ */ jsxs("header", { className: "px-10 py-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#070b13]/80 backdrop-blur-md z-30", children: [
        /* @__PURE__ */ jsxs("h2", { className: "font-display font-bold text-2xl uppercase tracking-wider", children: [
          activeTab === "global" && "Global Settings",
          activeTab === "pages" && "Pages & Sections",
          activeTab === "media" && "Media Manager",
          activeTab === "submissions" && "Contact Inquiries"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" }),
          /* @__PURE__ */ jsx("span", { className: "text-xs text-white/50 font-bold uppercase tracking-wider", children: "Live database sync" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "p-10 flex-1", children: /* @__PURE__ */ jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        y: 15
      }, animate: {
        opacity: 1,
        y: 0
      }, exit: {
        opacity: 0,
        y: -15
      }, transition: {
        duration: 0.2
      }, className: "space-y-6", children: [
        activeTab === "global" && /* @__PURE__ */ jsx(GlobalConfigManager, { initialGlobalData: globalData, openMediaPicker }),
        activeTab === "pages" && /* @__PURE__ */ jsx(PagesManager, { openMediaPicker, globalData }),
        activeTab === "media" && /* @__PURE__ */ jsx(MediaManager, { mediaItems, isPickerMode: false, onSelectMedia: () => {
        } }),
        activeTab === "submissions" && /* @__PURE__ */ jsx(SubmissionsManager, { submissions })
      ] }, activeTab) }) })
    ] }),
    mediaPickerTarget && /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-50 bg-[#000000d0] backdrop-blur-md flex items-center justify-center p-6", children: /* @__PURE__ */ jsxs("div", { className: "bg-[#0d1424] border border-white/15 rounded-md w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden shadow-2xl relative", children: [
      /* @__PURE__ */ jsxs("div", { className: "px-8 py-6 border-b border-white/10 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display text-xl font-bold flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Image, { className: "text-orange", size: 20 }),
            /* @__PURE__ */ jsx("span", { children: "Choose Asset" })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-white/50 mt-0.5", children: [
            "Select an asset from the media library to fill:",
            " ",
            /* @__PURE__ */ jsx("code", { className: "text-orange bg-white/5 px-1 py-0.5 rounded font-mono", children: mediaPickerTarget.path })
          ] })
        ] }),
        /* @__PURE__ */ jsx("button", { onClick: () => setMediaPickerTarget(null), className: "h-10 w-10 bg-white/5 border border-white/10 rounded-full grid place-items-center hover:bg-white/10 transition", children: /* @__PURE__ */ jsx(X, { size: 18 }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto p-8", children: /* @__PURE__ */ jsx(MediaManager, { mediaItems, isPickerMode: true, onSelectMedia: selectMediaFromPicker }) })
    ] }) })
  ] });
}
function GlobalConfigManager({
  initialGlobalData,
  openMediaPicker
}) {
  const [globalState, setGlobalState] = useState(initialGlobalData);
  const [hasUnsaved, setHasUnsaved] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    setGlobalState(initialGlobalData);
    setHasUnsaved(false);
  }, [initialGlobalData]);
  const updateGlobalField = (path, value) => {
    const updated = {
      ...globalState
    };
    let current = updated;
    for (let i = 0; i < path.length - 1; i++) {
      current = current[path[i]];
    }
    current[path[path.length - 1]] = value;
    setGlobalState(updated);
    setHasUnsaved(true);
  };
  const handleSave = async () => {
    setSaving(true);
    try {
      await set(ref(db, "global"), globalState);
      setHasUnsaved(false);
      toast.success("Global configuration published successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    hasUnsaved && /* @__PURE__ */ jsxs("div", { className: "bg-yellow-500/10 border border-yellow-500/30 rounded p-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx(AlertCircle, { className: "text-yellow-500", size: 20 }),
        /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold", children: "You have unsaved changes in Global Settings." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsx("button", { onClick: () => {
          setGlobalState(initialGlobalData);
          setHasUnsaved(false);
          toast.info("Changes discarded");
        }, className: "px-4 py-1.5 text-xs font-bold hover:bg-white/5 border border-white/10 rounded-md transition", children: "Discard" }),
        /* @__PURE__ */ jsxs("button", { onClick: handleSave, disabled: saving, className: "bg-orange hover:bg-orange/95 px-4 py-1.5 text-xs font-bold rounded-md transition flex items-center gap-1.5", children: [
          saving ? /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin", size: 12 }) : /* @__PURE__ */ jsx(Check, { size: 12 }),
          /* @__PURE__ */ jsx("span", { children: "Publish Changes" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8 space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 space-y-4", children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display font-bold text-lg border-b border-white/10 pb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Globe, { size: 18, className: "text-orange" }),
            /* @__PURE__ */ jsx("span", { children: "Identity & General" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "sm:col-span-2", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Logo Text" }),
              /* @__PURE__ */ jsx("input", { type: "text", value: globalState.logo || "", onChange: (e) => updateGlobalField(["logo"], e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition", placeholder: "e.g. GURMITRAA" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsx(PremiumMediaFieldEditor, { label: "Logo Image", value: globalState.logoUrl || "", onChange: (url) => updateGlobalField(["logoUrl"], url), openMediaPicker, path: ["global", "logoUrl"] }) }),
            /* @__PURE__ */ jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsx(PremiumMediaFieldEditor, { label: "Long Logo Image", value: globalState.longLogoUrl || "", onChange: (url) => updateGlobalField(["longLogoUrl"], url), openMediaPicker, path: ["global", "longLogoUrl"] }) }),
            /* @__PURE__ */ jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsx(PremiumMediaFieldEditor, { label: "Favicon Icon", value: globalState.favicon || "", onChange: (url) => updateGlobalField(["favicon"], url), openMediaPicker, path: ["global", "favicon"] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 space-y-4", children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display font-bold text-lg border-b border-white/10 pb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Palette, { size: 18, className: "text-orange" }),
            /* @__PURE__ */ jsx("span", { children: "Theme Colors & Fonts" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-white/40 uppercase tracking-widest border-b border-white/5 pb-1", children: "Branding Palette" }),
              [{
                key: "primaryColor",
                label: "Primary Theme Color"
              }, {
                key: "accentColor",
                label: "Accent Highlight Color"
              }, {
                key: "backgroundColor",
                label: "Page Background Color"
              }, {
                key: "foregroundColor",
                label: "Text/Foreground Color"
              }].map((color) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4", children: [
                /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold text-white/70", children: color.label }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx("input", { type: "text", value: globalState.theme?.[color.key] || "", onChange: (e) => updateGlobalField(["theme", color.key], e.target.value), className: "w-24 text-center font-mono bg-white/5 border border-white/10 rounded px-2 py-1 text-xs focus:border-orange outline-none transition" }),
                  /* @__PURE__ */ jsx("input", { type: "color", value: globalState.theme?.[color.key] || "#000000", onChange: (e) => updateGlobalField(["theme", color.key], e.target.value), className: "h-8 w-8 rounded cursor-pointer border-none bg-transparent" })
                ] })
              ] }, color.key))
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-white/40 uppercase tracking-widest border-b border-white/5 pb-1", children: "Google Fonts" }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/40 font-semibold mb-2", children: "Primary Text Font" }),
                /* @__PURE__ */ jsx("input", { type: "text", value: globalState.fonts?.primaryFont || "Inter", onChange: (e) => updateGlobalField(["fonts", "primaryFont"], e.target.value), placeholder: "e.g. Inter", className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/40 font-semibold mb-2", children: "Display Headers Font" }),
                /* @__PURE__ */ jsx("input", { type: "text", value: globalState.fonts?.displayFont || "Space Grotesk", onChange: (e) => updateGlobalField(["fonts", "displayFont"], e.target.value), placeholder: "e.g. Space Grotesk", className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 space-y-4", children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display font-bold text-lg border-b border-white/10 pb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(FileCode, { size: 18, className: "text-orange" }),
            /* @__PURE__ */ jsx("span", { children: "Default SEO Metadata" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Default Window Title" }),
              /* @__PURE__ */ jsx("input", { type: "text", value: globalState.meta?.defaultTitle || "", onChange: (e) => updateGlobalField(["meta", "defaultTitle"], e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Default Description" }),
              /* @__PURE__ */ jsx("textarea", { rows: 3, value: globalState.meta?.defaultDescription || "", onChange: (e) => updateGlobalField(["meta", "defaultDescription"], e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition resize-none" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 space-y-4", children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display font-bold text-lg border-b border-white/10 pb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(FileCode, { size: 18, className: "text-orange" }),
            /* @__PURE__ */ jsx("span", { children: "Analytics & Tracking" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Google Tag / Custom scripts" }),
            /* @__PURE__ */ jsx("textarea", { rows: 8, value: globalState.analytics || "", onChange: (e) => updateGlobalField(["analytics"], e.target.value), placeholder: "<!-- Paste Google Analytics tag or script tag here -->", className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-xs text-white font-mono focus:border-orange outline-none transition" }),
            /* @__PURE__ */ jsx("p", { className: "text-[10px] text-white/30 mt-2", children: "Careful: Script injections run immediately on page rendering." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 space-y-4", children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-display font-bold text-lg border-b border-white/10 pb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(FileText, { size: 18, className: "text-orange" }),
            /* @__PURE__ */ jsx("span", { children: "Footer & Contact Details" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Contact Email" }),
              /* @__PURE__ */ jsx("input", { type: "email", value: globalState.footer?.contactDetails?.email || "", onChange: (e) => updateGlobalField(["footer", "contactDetails", "email"], e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm focus:border-orange outline-none" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Contact Phone" }),
              /* @__PURE__ */ jsx("input", { type: "text", value: globalState.footer?.contactDetails?.phone || "", onChange: (e) => updateGlobalField(["footer", "contactDetails", "phone"], e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm focus:border-orange outline-none" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Studio Location" }),
              /* @__PURE__ */ jsx("input", { type: "text", value: globalState.footer?.contactDetails?.address || "", onChange: (e) => updateGlobalField(["footer", "contactDetails", "address"], e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm focus:border-orange outline-none" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Footer Copyright Text" }),
              /* @__PURE__ */ jsx("input", { type: "text", value: globalState.footer?.copyright || "", onChange: (e) => updateGlobalField(["footer", "copyright"], e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm focus:border-orange outline-none" })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end pt-4 sticky bottom-0 bg-[#070b13] py-4 border-t border-white/10", children: /* @__PURE__ */ jsxs("button", { onClick: handleSave, disabled: saving || !hasUnsaved, className: "bg-orange hover:bg-orange/90 text-white font-bold px-8 py-3.5 rounded-full shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:scale-100 transition duration-300 flex items-center gap-2", children: [
      saving ? /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin", size: 18 }) : /* @__PURE__ */ jsx(CheckCircle2, { size: 18 }),
      /* @__PURE__ */ jsx("span", { children: "Publish Global Configurations" })
    ] }) })
  ] });
}
function PagesManager({
  openMediaPicker,
  globalData
}) {
  const [selectedPage, setSelectedPage] = useState("home");
  const [pageState, setPageState] = useState(null);
  const [initialDbData, setInitialDbData] = useState(null);
  const [hasUnsaved, setHasUnsaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingSectionIndex, setEditingSectionIndex] = useState(null);
  const [pageKeys, setPageKeys] = useState([]);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  useEffect(() => {
    const hrefToKey = {
      "/": "home",
      "/about": "about",
      "/services": "services",
      "/products": "products",
      "/portfolio": "portfolio",
      "/contact": "contact"
    };
    const defaultKeys = ["home", "about", "services", "products", "portfolio", "contact"];
    if (globalData?.navbar) {
      const keysFromNavbar = globalData.navbar.map((l) => hrefToKey[l.href]).filter(Boolean);
      const mergedKeys = [.../* @__PURE__ */ new Set([...keysFromNavbar, ...defaultKeys])];
      setPageKeys(mergedKeys);
    } else {
      setPageKeys(defaultKeys);
    }
  }, [globalData]);
  const saveNewPageOrder = async (newPageKeys) => {
    try {
      const hrefToKey = {
        "/": "home",
        "/about": "about",
        "/services": "services",
        "/products": "products",
        "/portfolio": "portfolio",
        "/contact": "contact"
      };
      const currentNavbar = globalData?.navbar || DEFAULT_GLOBAL.navbar;
      const linksByKey = {};
      currentNavbar.forEach((link) => {
        const key = hrefToKey[link.href];
        if (key) {
          linksByKey[key] = link;
        }
      });
      const newNavbar = [];
      newPageKeys.forEach((key) => {
        if (linksByKey[key]) {
          newNavbar.push(linksByKey[key]);
        } else {
          const defaultLink = DEFAULT_GLOBAL.navbar.find((l) => hrefToKey[l.href] === key);
          if (defaultLink) {
            newNavbar.push(defaultLink);
          }
        }
      });
      await set(ref(db, "global/navbar"), newNavbar);
      toast.success("Navigation menu reordered successfully!");
    } catch (err) {
      console.error("Failed to save page order:", err);
      toast.error("Failed to save page order to database");
    }
  };
  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };
  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    setDragOverIndex(index);
  };
  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };
  const handleDrop = async (e, targetIndex) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;
    const updatedKeys = [...pageKeys];
    const [draggedKey] = updatedKeys.splice(draggedIndex, 1);
    updatedKeys.splice(targetIndex, 0, draggedKey);
    setPageKeys(updatedKeys);
    setDraggedIndex(null);
    setDragOverIndex(null);
    await saveNewPageOrder(updatedKeys);
  };
  const movePageKey = async (index, direction) => {
    const targetIndex = direction === "left" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= pageKeys.length) return;
    const updatedKeys = [...pageKeys];
    const temp = updatedKeys[index];
    updatedKeys[index] = updatedKeys[targetIndex];
    updatedKeys[targetIndex] = temp;
    setPageKeys(updatedKeys);
    await saveNewPageOrder(updatedKeys);
  };
  const togglePageVisibility = async (key) => {
    try {
      const hrefToKey = {
        "/": "home",
        "/about": "about",
        "/services": "services",
        "/products": "products",
        "/portfolio": "portfolio",
        "/contact": "contact"
      };
      const currentNavbar = globalData?.navbar || DEFAULT_GLOBAL.navbar;
      const updatedNavbar = currentNavbar.map((link) => {
        const linkKey = hrefToKey[link.href];
        if (linkKey === key) {
          return {
            ...link,
            hidden: !link.hidden
          };
        }
        return link;
      });
      await set(ref(db, "global/navbar"), updatedNavbar);
      toast.success("Page visibility updated successfully!");
    } catch (err) {
      console.error("Failed to toggle page visibility:", err);
      toast.error("Failed to update page visibility");
    }
  };
  useEffect(() => {
    setPageState(null);
    setInitialDbData(null);
    setHasUnsaved(false);
    setEditingSectionIndex(null);
    const config = PAGE_CONFIGS[selectedPage];
    const pageRef = ref(db, `pages/${selectedPage}`);
    const unsub = onValue(pageRef, (snapshot) => {
      const data = snapshot.val();
      const merged = deepMerge(config.defaults, data);
      if (merged.sections) {
        merged.sections.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      }
      setPageState(merged);
      setInitialDbData(JSON.parse(JSON.stringify(merged)));
      setHasUnsaved(false);
    });
    return () => unsub();
  }, [selectedPage]);
  const updatePageState = (updater) => {
    const nextState = JSON.parse(JSON.stringify(pageState));
    updater(nextState);
    setPageState(nextState);
    setHasUnsaved(true);
  };
  const handleSavePage = async () => {
    setSaving(true);
    try {
      const cleanSections = pageState.sections.map((sec, index) => ({
        ...sec,
        order: index
      }));
      const payload = {
        ...pageState,
        sections: cleanSections
      };
      await set(ref(db, `pages/${selectedPage}`), payload);
      setHasUnsaved(false);
      toast.success(`${PAGE_CONFIGS[selectedPage].label} successfully published!`);
    } catch (err) {
      toast.error(err.message || "Failed to publish page content");
    } finally {
      setSaving(false);
    }
  };
  const moveSection = (index, direction) => {
    if (!pageState?.sections) return;
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= pageState.sections.length) return;
    updatePageState((draft) => {
      const temp = draft.sections[index];
      draft.sections[index] = draft.sections[targetIndex];
      draft.sections[targetIndex] = temp;
    });
    if (editingSectionIndex === index) {
      setEditingSectionIndex(targetIndex);
    } else if (editingSectionIndex === targetIndex) {
      setEditingSectionIndex(index);
    }
  };
  const toggleSectionActive = (index) => {
    updatePageState((draft) => {
      draft.sections[index].active = !draft.sections[index].active;
    });
  };
  const deleteSection = (index) => {
    if (!window.confirm("Are you sure you want to remove this section? You will lose its content.")) return;
    updatePageState((draft) => {
      draft.sections.splice(index, 1);
    });
    if (editingSectionIndex === index) {
      setEditingSectionIndex(null);
    } else if (editingSectionIndex !== null && editingSectionIndex > index) {
      setEditingSectionIndex(editingSectionIndex - 1);
    }
  };
  const addCustomSection = (type) => {
    updatePageState((draft) => {
      const order = draft.sections.length;
      let templateContent = {
        title: "New Section",
        description: "Edit details here."
      };
      const matchingDefault = PAGE_CONFIGS[selectedPage].defaults.sections.find((s) => s.type === type);
      if (matchingDefault) {
        templateContent = JSON.parse(JSON.stringify(matchingDefault.content));
      }
      draft.sections.push({
        id: `${type}_${Date.now().toString().slice(-4)}`,
        type,
        active: true,
        order,
        content: templateContent
      });
    });
    toast.success("Section added at bottom!");
  };
  if (!pageState) {
    return /* @__PURE__ */ jsxs("div", { className: "text-center py-20 space-y-4", children: [
      /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin text-orange mx-auto", size: 32 }),
      /* @__PURE__ */ jsx("p", { className: "text-white/40", children: "Loading page configurations..." })
    ] });
  }
  const possibleSectionTypes = Array.from(new Set(PAGE_CONFIGS[selectedPage].defaults.sections.map((s) => s.type)));
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "border-b border-white/10 pb-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ jsx("h4", { className: "text-xs uppercase tracking-widest text-white/50 font-semibold", children: "Pages & Navigation Order" }),
        /* @__PURE__ */ jsx("p", { className: "text-[10px] text-white/30 mt-1", children: "Drag tabs or use arrows to reorder pages and update the main website navigation menu instantly." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-3", children: pageKeys.map((key, index) => {
        const config = PAGE_CONFIGS[key];
        if (!config) return null;
        const isSelected = selectedPage === key;
        const isDragging = draggedIndex === index;
        const isOver = dragOverIndex === index;
        const currentNavbar = globalData?.navbar || DEFAULT_GLOBAL.navbar;
        const hrefToKey = {
          "/": "home",
          "/about": "about",
          "/services": "services",
          "/products": "products",
          "/portfolio": "portfolio",
          "/contact": "contact"
        };
        const navItem = currentNavbar.find((l) => hrefToKey[l.href] === key);
        const isHidden = navItem ? !!navItem.hidden : false;
        return /* @__PURE__ */ jsxs(motion.div, { layout: true, draggable: true, onDragStart: (e) => handleDragStart(e, index), onDragOver: (e) => handleDragOver(e, index), onDragEnd: handleDragEnd, onDrop: (e) => handleDrop(e, index), className: `relative flex items-center gap-2 px-3.5 py-2 rounded-md text-sm font-semibold transition-all select-none ${isSelected ? "bg-orange text-white shadow-md shadow-orange/15" : "bg-white/5 border border-white/5 hover:bg-white/10 text-white/70"} ${isDragging ? "opacity-30 border-dashed border-orange" : ""} ${isOver ? "border-orange border-2 scale-105" : ""} cursor-grab active:cursor-grabbing`, children: [
          /* @__PURE__ */ jsx("div", { className: "text-white/30 hover:text-white/60", children: /* @__PURE__ */ jsx(Icons.GripVertical, { size: 14 }) }),
          /* @__PURE__ */ jsx("button", { type: "button", onClick: (e) => {
            e.stopPropagation();
            togglePageVisibility(key);
          }, className: `p-1 rounded-md transition-colors ${isHidden ? "text-red-400 hover:text-red-300 hover:bg-white/5" : "text-white/40 hover:text-emerald-400 hover:bg-white/5"}`, title: isHidden ? "Show in Navigation" : "Hide from Navigation", children: isHidden ? /* @__PURE__ */ jsx(Icons.EyeOff, { size: 14 }) : /* @__PURE__ */ jsx(Icons.Eye, { size: 14 }) }),
          /* @__PURE__ */ jsx("span", { onClick: () => setSelectedPage(key), className: "cursor-pointer flex-1", children: config.label }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-0.5 ml-2 border-l border-white/10 pl-2", children: [
            /* @__PURE__ */ jsx("button", { type: "button", disabled: index === 0, onClick: () => movePageKey(index, "left"), className: "text-white/30 hover:text-white disabled:opacity-20 disabled:pointer-events-none p-0.5", title: "Move Left", children: /* @__PURE__ */ jsx(Icons.ChevronLeft, { size: 14 }) }),
            /* @__PURE__ */ jsx("button", { type: "button", disabled: index === pageKeys.length - 1, onClick: () => movePageKey(index, "right"), className: "text-white/30 hover:text-white disabled:opacity-20 disabled:pointer-events-none p-0.5", title: "Move Right", children: /* @__PURE__ */ jsx(Icons.ChevronRight, { size: 14 }) })
          ] })
        ] }, key);
      }) })
    ] }),
    hasUnsaved && /* @__PURE__ */ jsxs("div", { className: "bg-yellow-500/10 border border-yellow-500/30 rounded p-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx(AlertCircle, { className: "text-yellow-500", size: 20 }),
        /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold", children: "Unsaved edits made to this page content." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsx("button", { onClick: () => {
          setPageState(initialDbData);
          setHasUnsaved(false);
          toast.info("Edits rolled back");
        }, className: "px-4 py-1.5 text-xs font-bold hover:bg-white/5 border border-white/10 rounded-md transition", children: "Discard Changes" }),
        /* @__PURE__ */ jsxs("button", { onClick: handleSavePage, disabled: saving, className: "bg-orange hover:bg-orange/95 px-4 py-1.5 text-xs font-bold rounded-md transition flex items-center gap-1.5", children: [
          saving ? /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin", size: 12 }) : /* @__PURE__ */ jsx(Check, { size: 12 }),
          /* @__PURE__ */ jsx("span", { children: "Save & Publish" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 space-y-4", children: [
      /* @__PURE__ */ jsxs("h3", { className: "font-display font-bold text-lg border-b border-white/10 pb-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Globe, { size: 18, className: "text-orange" }),
        /* @__PURE__ */ jsx("span", { children: "SEO & Metadata Settings" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Meta Page Title" }),
          /* @__PURE__ */ jsx("input", { type: "text", value: pageState.seo?.title || "", onChange: (e) => updatePageState((draft) => {
            draft.seo = draft.seo || {};
            draft.seo.title = e.target.value;
          }), className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: "Meta Description" }),
          /* @__PURE__ */ jsx("input", { type: "text", value: pageState.seo?.description || "", onChange: (e) => updatePageState((draft) => {
            draft.seo = draft.seo || {};
            draft.seo.description = e.target.value;
          }), className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-12 gap-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-5 space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-lg", children: "Page Sections" }),
          /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
            /* @__PURE__ */ jsxs("button", { className: "bg-white/5 border border-white/10 hover:bg-white/10 px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsx(Plus, { size: 14 }),
              /* @__PURE__ */ jsx("span", { children: "Add Section" }),
              /* @__PURE__ */ jsx(ChevronDown, { size: 12 })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "absolute right-0 mt-2 w-48 bg-[#0d1424] border border-white/10 rounded-md shadow-xl py-1 hidden group-hover:block z-40", children: possibleSectionTypes.map((type) => /* @__PURE__ */ jsxs("button", { onClick: () => addCustomSection(type), className: "w-full text-left px-4 py-2 text-xs font-semibold text-white/70 hover:bg-white/5 hover:text-white transition", children: [
              type.toUpperCase(),
              " Section"
            ] }, type)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
          pageState.sections?.map((section, index) => {
            const isActive = section.active !== false;
            const isEditing = editingSectionIndex === index;
            return /* @__PURE__ */ jsx("div", { className: `bg-white/5 border rounded p-4 transition-all ${isEditing ? "border-orange ring-1 ring-orange/30 bg-orange/5" : "border-white/10"}`, children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
                  /* @__PURE__ */ jsx("button", { disabled: index === 0, onClick: () => moveSection(index, "up"), className: "text-white/30 hover:text-white disabled:opacity-20 transition", children: /* @__PURE__ */ jsx(ArrowUp, { size: 12 }) }),
                  /* @__PURE__ */ jsx("button", { disabled: index === pageState.sections.length - 1, onClick: () => moveSection(index, "down"), className: "text-white/30 hover:text-white disabled:opacity-20 transition", children: /* @__PURE__ */ jsx(ArrowDown, { size: 12 }) })
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-semibold text-sm", children: section.id }),
                    /* @__PURE__ */ jsx("span", { className: "text-[10px] bg-white/15 px-2 py-0.5 rounded uppercase tracking-wider font-bold text-white/60", children: section.type })
                  ] }),
                  /* @__PURE__ */ jsxs("p", { className: "text-xs text-white/40 mt-0.5", children: [
                    "Order position: ",
                    index + 1
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx("button", { onClick: () => toggleSectionActive(index), className: `p-2 rounded-md transition ${isActive ? "text-emerald-400 hover:bg-emerald-500/10" : "text-white/30 hover:bg-white/5"}`, title: isActive ? "Disable section" : "Enable section", children: isActive ? /* @__PURE__ */ jsx(Eye, { size: 16 }) : /* @__PURE__ */ jsx(EyeOff, { size: 16 }) }),
                /* @__PURE__ */ jsx("button", { onClick: () => setEditingSectionIndex(isEditing ? null : index), className: `px-3 py-1.5 rounded-md text-xs font-bold transition ${isEditing ? "bg-orange text-white" : "bg-white/10 hover:bg-white/15 text-white"}`, children: isEditing ? "Editing" : "Configure" }),
                /* @__PURE__ */ jsx("button", { onClick: () => deleteSection(index), className: "p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-md transition", title: "Delete section", children: /* @__PURE__ */ jsx(Trash2, { size: 16 }) })
              ] })
            ] }) }, section.id);
          }),
          (!pageState.sections || pageState.sections.length === 0) && /* @__PURE__ */ jsxs("div", { className: "text-center py-10 bg-white/5 border border-dashed border-white/10 rounded", children: [
            /* @__PURE__ */ jsx(AlertCircle, { className: "mx-auto text-white/30 mb-2", size: 24 }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-white/40", children: "No sections configured for this page." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-7", children: editingSectionIndex !== null && pageState.sections?.[editingSectionIndex] ? /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-b border-white/10 pb-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("h3", { className: "font-display font-bold text-lg flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Layout, { size: 18, className: "text-orange" }),
              /* @__PURE__ */ jsx("span", { children: "Section Content Editor" })
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "text-xs text-white/40 mt-0.5", children: [
              "Modifying:",
              " ",
              /* @__PURE__ */ jsx("code", { className: "text-orange font-mono bg-white/5 px-1 py-0.5 rounded", children: pageState.sections[editingSectionIndex].id })
            ] })
          ] }),
          /* @__PURE__ */ jsx("button", { onClick: () => setEditingSectionIndex(null), className: "text-xs font-semibold text-white/40 hover:text-white bg-white/5 border border-white/5 px-3 py-1.5 rounded-md transition", children: "Close Editor" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-6 max-h-[60vh] overflow-y-auto pr-2", children: /* @__PURE__ */ jsx(RecursiveCmsFieldEditor, { label: "Content Configuration", path: ["sections", editingSectionIndex.toString(), "content"], value: pageState.sections[editingSectionIndex].content || {}, onChange: (newContent) => {
          updatePageState((draft) => {
            draft.sections[editingSectionIndex].content = newContent;
          });
        }, openMediaPicker }) })
      ] }) : /* @__PURE__ */ jsx("div", { className: "h-full flex items-center justify-center p-8 bg-white/5 border border-dashed border-white/10 rounded-md", children: /* @__PURE__ */ jsxs("div", { className: "text-center max-w-sm space-y-2", children: [
        /* @__PURE__ */ jsx(HelpCircle, { className: "mx-auto text-white/20", size: 40 }),
        /* @__PURE__ */ jsx("h4", { className: "font-semibold text-white/70", children: "No Section Selected" }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-white/40", children: "Select a section configuration from the left pane to edit its text, icons, cards, lists, and images." })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end pt-4 sticky bottom-0 bg-[#070b13] py-4 border-t border-t-white/10", children: /* @__PURE__ */ jsxs("button", { onClick: handleSavePage, disabled: saving || !hasUnsaved, className: "bg-orange hover:bg-orange/90 text-white font-bold px-8 py-3.5 rounded-full shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:scale-100 transition duration-300 flex items-center gap-2", children: [
      saving ? /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin", size: 18 }) : /* @__PURE__ */ jsx(CheckCircle2, { size: 18 }),
      /* @__PURE__ */ jsx("span", { children: "Publish Page Layout" })
    ] }) })
  ] });
}
function PremiumMediaFieldEditor({
  label,
  value,
  onChange,
  openMediaPicker,
  path
}) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const isImage = (url) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return lower.includes(".jpg") || lower.includes(".jpeg") || lower.includes(".png") || lower.includes(".webp") || lower.includes(".gif") || lower.includes(".svg") || lower.includes("image/upload");
  };
  const isVideo = (url) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return lower.includes(".mp4") || lower.includes(".webm") || lower.includes(".ogg") || lower.includes(".mov") || lower.includes("video/upload");
  };
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    toast.info(`Preparing upload for ${file.name}...`);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result;
        try {
          const result = await uploadAssetServerFn({
            data: {
              fileBase64: base64,
              filename: file.name
            }
          });
          const safeKey = result.public_id.replace(/[.#$/[\]]/g, "_");
          await set(ref(db, `media/${safeKey}`), {
            url: result.secure_url,
            publicId: result.public_id,
            format: result.format || file.name.split(".").pop() || "raw",
            name: file.name,
            uploadedAt: Date.now()
          });
          onChange(result.secure_url);
          toast.success("File uploaded and linked successfully!");
          if (fileInputRef.current) fileInputRef.current.value = "";
        } catch (err) {
          toast.error(`Cloudinary Upload Failed: ${err.message}`);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      toast.error(err.message || "File reading failed");
    } finally {
      setUploading(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded p-4 space-y-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
      /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold", children: label }),
      value && /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onChange(""), className: "text-[10px] text-red-400 hover:text-red-300 font-semibold", children: "Clear Media" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "aspect-video w-full max-h-48 bg-black/40 border border-white/5 rounded-md flex items-center justify-center overflow-hidden relative group", children: [
      value ? isImage(value) ? /* @__PURE__ */ jsx("img", { src: value, alt: label, className: "w-full h-full object-contain" }) : isVideo(value) ? /* @__PURE__ */ jsx("video", { src: value, controls: true, muted: true, className: "w-full h-full object-contain" }) : /* @__PURE__ */ jsxs("div", { className: "text-center p-4", children: [
        /* @__PURE__ */ jsx(Icons.FileCode, { className: "text-orange mx-auto mb-2", size: 32 }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-white/60 truncate max-w-xs", children: value })
      ] }) : /* @__PURE__ */ jsxs("div", { className: "text-center p-4 text-white/30", children: [
        /* @__PURE__ */ jsx(Icons.Image, { className: "mx-auto mb-2", size: 32 }),
        /* @__PURE__ */ jsx("p", { className: "text-xs", children: "No media configured" })
      ] }),
      value && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[#000000a0] opacity-0 group-hover:opacity-100 transition flex items-center justify-center", children: /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => {
        navigator.clipboard.writeText(value);
        toast.success("URL copied!");
      }, className: "bg-white/10 hover:bg-white/20 border border-white/10 rounded px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition", children: [
        /* @__PURE__ */ jsx(Icons.Copy, { size: 12 }),
        /* @__PURE__ */ jsx("span", { children: "Copy Link" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsx("input", { type: "text", value: value || "", onChange: (e) => onChange(e.target.value), placeholder: "Paste media secure URL or path...", className: "flex-1 bg-black/20 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" }),
        /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => openMediaPicker(path.join("."), onChange), className: "bg-white/5 hover:bg-white/10 border border-white/10 rounded-md px-4 py-2.5 text-xs font-semibold flex items-center gap-1.5 transition text-white", title: "Browse Media Library", children: [
          /* @__PURE__ */ jsx(Icons.Search, { size: 14 }),
          /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "Browse" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("input", { type: "file", ref: fileInputRef, onChange: handleFileUpload, className: "hidden", accept: "image/*,video/*" }),
        /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => fileInputRef.current?.click(), disabled: uploading, className: "w-full bg-orange/15 hover:bg-orange/20 border border-orange/20 text-orange font-semibold py-2 rounded-md transition flex items-center justify-center gap-2 disabled:opacity-50 text-xs", children: [
          uploading ? /* @__PURE__ */ jsx(Icons.RefreshCw, { className: "animate-spin", size: 14 }) : /* @__PURE__ */ jsx(Icons.Upload, { size: 14 }),
          /* @__PURE__ */ jsx("span", { children: uploading ? "Uploading..." : "Upload from Device" })
        ] })
      ] })
    ] })
  ] });
}
function RecursiveCmsFieldEditor({
  label,
  path,
  value,
  onChange,
  openMediaPicker
}) {
  const fieldName = path[path.length - 1];
  const getReadableLabel = (key) => {
    if (key === "q") return "Quote Quote";
    if (key === "a") return "Author / Speaker Name";
    if (key === "r") return "Author Title / Role";
    if (key === "t") return "Label / Title";
    if (key === "d") return "Description";
    if (key === "n") return "Index / Badge";
    if (key === "v") return "Display Value";
    if (key === "y") return "Timeline Year";
    if (key === "c") return "Category";
    if (key === "ceoImage") return "CEO Photo Image";
    if (key === "ceoTalk") return "CEO Quote / Message (CEO Talk)";
    if (key === "ceoName") return "CEO Name & Title";
    const result = key.replace(/([A-Z])/g, " $1");
    return result.charAt(0).toUpperCase() + result.slice(1);
  };
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return /* @__PURE__ */ jsx(CollapsibleFieldCard, { title: getReadableLabel(label), defaultOpen: path.length <= 4, icon: FileText, children: /* @__PURE__ */ jsx("div", { className: "space-y-6 pt-2", children: Object.keys(value).map((key) => /* @__PURE__ */ jsx(RecursiveCmsFieldEditor, { label: key, path: [...path, key], value: value[key], onChange: (newVal) => {
      const nextVal = {
        ...value,
        [key]: newVal
      };
      onChange(nextVal);
    }, openMediaPicker }, key)) }) });
  }
  if (Array.isArray(value)) {
    const handleMoveItem = (index, direction) => {
      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= value.length) return;
      const nextArr = [...value];
      const temp = nextArr[index];
      nextArr[index] = nextArr[targetIndex];
      nextArr[targetIndex] = temp;
      onChange(nextArr);
    };
    const handleDeleteItem = (index) => {
      const nextArr = [...value];
      nextArr.splice(index, 1);
      onChange(nextArr);
    };
    const handleAddItem = () => {
      const nextArr = [...value];
      if (value.length > 0) {
        const cloned = cloneStructure(value[0]);
        nextArr.push(cloned);
      } else {
        nextArr.push("");
      }
      onChange(nextArr);
    };
    return /* @__PURE__ */ jsx(CollapsibleFieldCard, { title: `${getReadableLabel(label)} List (${value.length})`, defaultOpen: path.length <= 4, icon: Menu, children: /* @__PURE__ */ jsxs("div", { className: "space-y-4 pt-2", children: [
      value.map((item, idx) => /* @__PURE__ */ jsxs("div", { className: "relative bg-white/5 border border-white/5 rounded p-4 flex gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1 flex-shrink-0 justify-center", children: [
          /* @__PURE__ */ jsx("button", { type: "button", disabled: idx === 0, onClick: () => handleMoveItem(idx, "up"), className: "text-white/30 hover:text-white disabled:opacity-20", children: /* @__PURE__ */ jsx(ArrowUp, { size: 14 }) }),
          /* @__PURE__ */ jsx("span", { className: "text-[10px] text-center font-bold text-white/40", children: idx + 1 }),
          /* @__PURE__ */ jsx("button", { type: "button", disabled: idx === value.length - 1, onClick: () => handleMoveItem(idx, "down"), className: "text-white/30 hover:text-white disabled:opacity-20", children: /* @__PURE__ */ jsx(ArrowDown, { size: 14 }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsx(RecursiveCmsFieldEditor, { label: `Item #${idx + 1}`, path: [...path, idx.toString()], value: item, onChange: (newVal) => {
          const nextArr = [...value];
          nextArr[idx] = newVal;
          onChange(nextArr);
        }, openMediaPicker }) }),
        /* @__PURE__ */ jsx("button", { type: "button", onClick: () => handleDeleteItem(idx), className: "absolute top-2 right-2 p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition", title: "Remove Item", children: /* @__PURE__ */ jsx(Trash2, { size: 14 }) })
      ] }, idx)),
      /* @__PURE__ */ jsxs("button", { type: "button", onClick: handleAddItem, className: "w-full py-2 bg-white/5 hover:bg-white/10 border border-dashed border-white/10 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition", children: [
        /* @__PURE__ */ jsx(Plus, { size: 14 }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Add Item to ",
          getReadableLabel(label)
        ] })
      ] })
    ] }) });
  }
  if (typeof value === "boolean") {
    return /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4 bg-white/5 border border-white/5 rounded p-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold text-white/80", children: getReadableLabel(label) }),
        /* @__PURE__ */ jsx("p", { className: "text-[10px] text-white/30 mt-0.5", children: "Toggle active state for this subcomponent" })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onChange(!value), className: `h-6 w-11 rounded-full p-0.5 transition-all relative ${value ? "bg-orange" : "bg-white/10"}`, children: /* @__PURE__ */ jsx("span", { className: `h-5 w-5 rounded-full bg-white block transition-all ${value ? "translate-x-5" : "translate-x-0"}` }) })
    ] });
  }
  if (typeof value === "number") {
    const isOpacity = fieldName.toLowerCase().includes("opacity");
    const isBlur = fieldName.toLowerCase().includes("blur");
    if (isOpacity || isBlur) {
      const min = 0;
      const max = isOpacity ? 1 : 40;
      const step = isOpacity ? 0.05 : 1;
      return /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx("div", { className: "flex justify-between items-center", children: /* @__PURE__ */ jsxs("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold", children: [
          getReadableLabel(label),
          ": ",
          /* @__PURE__ */ jsx("span", { className: "text-orange font-mono font-bold", children: value })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("input", { type: "range", min, max, step, value, onChange: (e) => onChange(Number(e.target.value)), className: "flex-1 accent-orange h-1.5 bg-white/10 rounded appearance-none cursor-pointer" }),
          /* @__PURE__ */ jsx("input", { type: "number", min, max, step, value, onChange: (e) => onChange(Number(e.target.value)), className: "w-20 bg-white/5 border border-white/10 rounded-md px-3 py-1 text-sm text-center text-white focus:border-orange outline-none transition" })
        ] })
      ] });
    }
    return /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: getReadableLabel(label) }),
      /* @__PURE__ */ jsx("input", { type: "number", value, onChange: (e) => onChange(Number(e.target.value)), className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" })
    ] });
  }
  const isColor = fieldName.toLowerCase().includes("color");
  const isIcon = fieldName.toLowerCase() === "icon" || fieldName.toLowerCase().endsWith("icon");
  const isMedia = fieldName.toLowerCase().includes("url") || fieldName.toLowerCase().includes("link") || fieldName.toLowerCase().includes("image") || fieldName.toLowerCase().includes("video") || fieldName.toLowerCase().includes("favicon") || fieldName.toLowerCase().includes("logo");
  const isLongText = value.length > 50 || fieldName.toLowerCase().includes("desc") || fieldName.toLowerCase().includes("para") || fieldName.toLowerCase() === "q" || fieldName.toLowerCase() === "a" || fieldName.toLowerCase() === "message" || fieldName.toLowerCase() === "visiontext" || fieldName.toLowerCase() === "ceotalk" || fieldName.toLowerCase() === "missiontext";
  if (isColor) {
    return /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold text-white/80", children: getReadableLabel(label) }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("input", { type: "text", value, onChange: (e) => onChange(e.target.value), className: "w-28 text-center font-mono bg-white/5 border border-white/10 rounded px-2 py-1 text-xs focus:border-orange outline-none transition" }),
        /* @__PURE__ */ jsx("input", { type: "color", value: value.startsWith("#") && value.length === 7 ? value : "#000000", onChange: (e) => onChange(e.target.value), className: "h-8 w-8 rounded cursor-pointer border-none bg-transparent" })
      ] })
    ] });
  }
  if (isIcon) {
    const defaultIcons = ["Code2", "Smartphone", "Lightbulb", "Boxes", "Megaphone", "ShoppingBag", "Palette", "Cloud", "Sparkles", "Target", "Heart", "Eye", "Zap", "ShieldCheck", "Layers", "Rocket", "Bot", "BarChart3", "GraduationCap", "Banknote", "HeartPulse", "Building2"];
    return /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2", children: [
        getReadableLabel(label),
        " (Lucide Icon)"
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsx("input", { type: "text", value, onChange: (e) => onChange(e.target.value), className: "flex-1 bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" }),
        /* @__PURE__ */ jsx("div", { className: "h-11 w-11 bg-white/5 border border-white/10 rounded-md grid place-items-center flex-shrink-0 text-orange", children: /* @__PURE__ */ jsx(LucideIconRenderer, { name: value, size: 18 }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1 mt-2", children: defaultIcons.map((ico) => /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onChange(ico), className: `px-2 py-1 rounded text-[10px] font-semibold transition ${value === ico ? "bg-orange text-white" : "bg-white/5 hover:bg-white/10 text-white/60"}`, children: ico }, ico)) })
    ] });
  }
  if (isMedia) {
    return /* @__PURE__ */ jsx(PremiumMediaFieldEditor, { label: getReadableLabel(label), value, onChange, openMediaPicker, path });
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("div", { className: "flex justify-between items-center mb-2", children: /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-wider text-white/50 font-semibold", children: getReadableLabel(label) }) }),
    isLongText ? /* @__PURE__ */ jsx("textarea", { rows: 3, value, onChange: (e) => onChange(e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" }) : /* @__PURE__ */ jsx("input", { type: "text", value, onChange: (e) => onChange(e.target.value), className: "w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:border-orange outline-none transition" })
  ] });
}
function CollapsibleFieldCard({
  title,
  children,
  defaultOpen = false,
  icon: Icon
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return /* @__PURE__ */ jsxs("div", { className: "bg-white/[0.02] border border-white/5 hover:border-white/10 rounded overflow-hidden transition-all duration-300", children: [
    /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => setIsOpen(!isOpen), className: "w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        Icon && /* @__PURE__ */ jsx(Icon, { className: "text-orange", size: 16 }),
        /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-white/80", children: title })
      ] }),
      isOpen ? /* @__PURE__ */ jsx(ChevronDown, { className: "text-white/40", size: 16 }) : /* @__PURE__ */ jsx(ChevronRight, { className: "text-white/40", size: 16 })
    ] }),
    /* @__PURE__ */ jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsx(motion.div, { initial: {
      height: 0
    }, animate: {
      height: "auto"
    }, exit: {
      height: 0
    }, className: "overflow-hidden border-t border-white/5", children: /* @__PURE__ */ jsx("div", { className: "p-4 space-y-6 bg-[#090e1a]/40", children }) }) })
  ] });
}
function cloneStructure(sample) {
  if (Array.isArray(sample)) {
    return [];
  } else if (sample && typeof sample === "object") {
    const clone = {};
    for (const key of Object.keys(sample)) {
      clone[key] = cloneStructure(sample[key]);
    }
    return clone;
  } else if (typeof sample === "string") {
    return "";
  } else if (typeof sample === "number") {
    return 0;
  } else if (typeof sample === "boolean") {
    return false;
  }
  return null;
}
function LucideIconRenderer({
  name,
  size = 16
}) {
  const IconComponent = Icons[name];
  return IconComponent ? React.createElement(IconComponent, {
    size
  }) : React.createElement(HelpCircle, {
    size
  });
}
function MediaManager({
  mediaItems,
  isPickerMode,
  onSelectMedia
}) {
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const fileInputRef = useRef(null);
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    toast.info(`Preparing upload for ${file.name}...`);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result;
        try {
          const result = await uploadAssetServerFn({
            data: {
              fileBase64: base64,
              filename: file.name
            }
          });
          const safeKey = result.public_id.replace(/[.#$/[\]]/g, "_");
          await set(ref(db, `media/${safeKey}`), {
            url: result.secure_url,
            publicId: result.public_id,
            format: result.format,
            name: file.name,
            uploadedAt: Date.now()
          });
          toast.success("File uploaded to Cloudinary successfully!");
          if (fileInputRef.current) fileInputRef.current.value = "";
        } catch (err) {
          toast.error(`Cloudinary Upload Failed: ${err.message}`);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      toast.error(err.message || "File reading failed");
    } finally {
      setUploading(false);
    }
  };
  const deleteMedia = async (item) => {
    if (!window.confirm("Are you sure you want to remove this media reference from the database?")) return;
    try {
      await remove(ref(db, `media/${item.id}`));
      toast.success("Media reference removed");
    } catch (err) {
      toast.error(err.message || "Deletion failed");
    }
  };
  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    toast.success("Secure CDN URL copied to clipboard!");
  };
  const filteredMedia = mediaItems.filter((m) => m.name?.toLowerCase().includes(search.toLowerCase()) || m.publicId?.toLowerCase().includes(search.toLowerCase()));
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-[250px] relative", children: [
        /* @__PURE__ */ jsx(Search, { className: "absolute left-4 top-3 text-white/30", size: 16 }),
        /* @__PURE__ */ jsx("input", { type: "text", placeholder: "Search media assets...", value: search, onChange: (e) => setSearch(e.target.value), className: "w-full bg-[#0d1424] border border-white/10 rounded-md pl-11 pr-4 py-2.5 text-sm outline-none focus:border-orange transition" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("input", { type: "file", ref: fileInputRef, onChange: handleFileUpload, className: "hidden", accept: "image/*,video/*" }),
        /* @__PURE__ */ jsxs("button", { onClick: () => fileInputRef.current?.click(), disabled: uploading, className: "bg-orange hover:bg-orange/90 text-white font-semibold px-5 py-2.5 rounded-md transition flex items-center gap-2 disabled:opacity-50 text-sm", children: [
          uploading ? /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin", size: 16 }) : /* @__PURE__ */ jsx(Upload, { size: 16 }),
          /* @__PURE__ */ jsx("span", { children: "Upload New Asset" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4", children: [
      filteredMedia.map((item) => {
        const isImage = ["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(item.format?.toLowerCase());
        return /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded overflow-hidden flex flex-col justify-between group relative", children: [
          /* @__PURE__ */ jsxs("div", { className: "aspect-square bg-black/40 flex items-center justify-center overflow-hidden relative", children: [
            isImage ? /* @__PURE__ */ jsx("img", { src: item.url, alt: item.name, className: "w-full h-full object-cover group-hover:scale-105 transition duration-300" }) : /* @__PURE__ */ jsxs("div", { className: "text-center space-y-2 p-2", children: [
              /* @__PURE__ */ jsx(FileCode, { className: "text-orange mx-auto", size: 24 }),
              /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold text-white/40 uppercase tracking-widest block", children: item.format || "Video/File" })
            ] }),
            isPickerMode && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[#000000a0] opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2", children: /* @__PURE__ */ jsx("button", { onClick: () => onSelectMedia(item.url), className: "bg-orange text-white px-3 py-1.5 rounded-md text-xs font-bold shadow-lg hover:scale-105 transition", children: "Use Asset" }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "p-3 bg-black/20 space-y-2", children: [
            /* @__PURE__ */ jsx("p", { className: "text-[11px] font-semibold text-white/80 truncate", title: item.name, children: item.name }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pt-1", children: [
              /* @__PURE__ */ jsx("span", { className: "text-[9px] uppercase font-bold tracking-widest text-white/30", children: item.format || "raw" }),
              /* @__PURE__ */ jsxs("div", { className: "flex gap-1.5 opacity-90 group-hover:opacity-100 transition", children: [
                /* @__PURE__ */ jsx("button", { onClick: () => copyUrl(item.url), className: "p-1 hover:text-orange hover:bg-white/5 rounded transition", title: "Copy URL", children: /* @__PURE__ */ jsx(Copy, { size: 12 }) }),
                !isPickerMode && /* @__PURE__ */ jsx("button", { onClick: () => deleteMedia(item), className: "p-1 text-red-400 hover:text-red-300 hover:bg-red-500/5 rounded transition", title: "Delete Reference", children: /* @__PURE__ */ jsx(Trash2, { size: 12 }) })
              ] })
            ] })
          ] })
        ] }, item.id);
      }),
      filteredMedia.length === 0 && /* @__PURE__ */ jsxs("div", { className: "col-span-full text-center py-20 bg-white/5 border border-dashed border-white/10 rounded-md", children: [
        /* @__PURE__ */ jsx(Image, { className: "mx-auto text-white/20 mb-3 animate-pulse", size: 48 }),
        /* @__PURE__ */ jsx("h4", { className: "font-semibold text-white/60", children: "No Media Assets Found" }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-white/40 mt-1", children: "Upload files using the top button to store them inside Cloudinary and make them accessible to your pages." })
      ] })
    ] })
  ] });
}
function SubmissionsManager({
  submissions
}) {
  const [search, setSearch] = useState("");
  const handleDeleteSubmission = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this inquiry?")) return;
    try {
      await remove(ref(db, `submissions/${id}`));
      toast.success("Submission deleted");
    } catch (err) {
      toast.error(err.message || "Failed to delete submission");
    }
  };
  const handleClearAll = async () => {
    if (!window.confirm("CRITICAL: You are about to clear ALL user submissions! Are you absolutely sure?")) return;
    try {
      await remove(ref(db, "submissions"));
      toast.success("All submissions cleared successfully");
    } catch (err) {
      toast.error(err.message || "Failed to clear list");
    }
  };
  const filteredSubmissions = submissions.filter((s) => s.name?.toLowerCase().includes(search.toLowerCase()) || s.email?.toLowerCase().includes(search.toLowerCase()) || s.company?.toLowerCase().includes(search.toLowerCase()) || s.service?.toLowerCase().includes(search.toLowerCase()) || s.message?.toLowerCase().includes(search.toLowerCase()));
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-[250px] relative", children: [
        /* @__PURE__ */ jsx(Search, { className: "absolute left-4 top-3 text-white/30", size: 16 }),
        /* @__PURE__ */ jsx("input", { type: "text", placeholder: "Search through client inquiries...", value: search, onChange: (e) => setSearch(e.target.value), className: "w-full bg-[#0d1424] border border-white/10 rounded-md pl-11 pr-4 py-2.5 text-sm outline-none focus:border-orange transition" })
      ] }),
      submissions.length > 0 && /* @__PURE__ */ jsxs("button", { onClick: handleClearAll, className: "bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 text-red-400 font-bold px-4 py-2.5 rounded-md transition text-xs flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsx(Trash2, { size: 14 }),
        /* @__PURE__ */ jsx("span", { children: "Clear All Submissions" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
      filteredSubmissions.map((s) => /* @__PURE__ */ jsxs("div", { className: "bg-white/5 border border-white/10 rounded-md p-6 space-y-4 hover:border-orange/20 transition relative group", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("h4", { className: "font-display font-bold text-lg", children: s.name }),
              s.company && /* @__PURE__ */ jsxs("span", { className: "text-[10px] font-bold bg-white/15 px-2 py-0.5 rounded text-white/60", children: [
                "@",
                s.company
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-4 text-xs text-white/50 mt-1", children: [
              /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsx(Mail, { size: 12 }),
                " ",
                s.email
              ] }),
              s.phone && /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsx(Phone, { size: 12 }),
                " ",
                s.phone
              ] }),
              /* @__PURE__ */ jsx("span", { className: "bg-orange/10 text-orange border border-orange/20 px-2 py-0.5 rounded font-semibold text-[10px] tracking-wide uppercase", children: s.service || "General Inquiry" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs text-white/30 font-bold", children: new Date(s.timestamp || Date.now()).toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            }) }),
            /* @__PURE__ */ jsx("button", { onClick: () => handleDeleteSubmission(s.id), className: "p-2 text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-md transition opacity-0 group-hover:opacity-100", title: "Delete Inquiry", children: /* @__PURE__ */ jsx(Trash2, { size: 16 }) })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "bg-[#0b101d] border border-white/5 rounded p-4 text-sm text-white/80 font-normal leading-relaxed whitespace-pre-wrap", children: s.message })
      ] }, s.id)),
      filteredSubmissions.length === 0 && /* @__PURE__ */ jsxs("div", { className: "text-center py-20 bg-white/5 border border-dashed border-white/10 rounded-md", children: [
        /* @__PURE__ */ jsx(Inbox, { className: "mx-auto text-white/20 mb-3 animate-pulse", size: 48 }),
        /* @__PURE__ */ jsx("h4", { className: "font-semibold text-white/60", children: "No Submissions Found" }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-white/40 mt-1", children: "When clients complete the contact forms on the main website, they will show up here in real-time." })
      ] })
    ] })
  ] });
}
export {
  AdminRoute as component
};
