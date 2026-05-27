import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useLoaderData } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import * as Icons from "lucide-react";
import { P as PageShell, S as SectionHeader, G as GradientItalic, R as Reveal } from "./PageShell-BhbTM1W4.js";
import { d as db } from "./firebase-BS_had1z.js";
import { push, ref } from "firebase/database";
import { b as DEFAULT_GLOBAL, i as Route, a as DEFAULT_CONTACT } from "./router-B6j0NR2p.js";
import "firebase/app";
import "firebase/auth";
import "@tanstack/react-query";
const SOCIAL_ICONS = {
  twitter: Icons.Twitter,
  linkedin: Icons.Linkedin,
  github: Icons.Github,
  instagram: Icons.Instagram,
  facebook: Icons.Facebook,
  youtube: Icons.Youtube
};
function Contact() {
  const rootData = useLoaderData({
    from: "__root__"
  });
  const global = rootData?.globalSettings || DEFAULT_GLOBAL;
  const {
    pageData
  } = Route.useLoaderData();
  const page = pageData || DEFAULT_CONTACT;
  const sections = page.sections || DEFAULT_CONTACT.sections;
  const activeSections = [...sections].filter((s) => s.active !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const contactFormSec = sections.find((s) => s.id === "form_section");
  const formPhone = contactFormSec?.content?.phone;
  const phoneClean = (formPhone || global.footer?.contactDetails?.phone || "+91 9490532121").replace(/[^0-9+]/g, "");
  return /* @__PURE__ */ jsxs(PageShell, { children: [
    activeSections.map((section) => {
      const c = section.content;
      switch (section.id) {
        case "hero":
          return /* @__PURE__ */ jsxs("section", { className: "relative -mt-20 pt-36 pb-16 bg-mist text-navy-deep overflow-hidden", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(255,122,0,0.1),transparent_55%)]" }),
            /* @__PURE__ */ jsx("div", { className: "relative mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12", children: /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8", children: [
              /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-orange mb-6 font-semibold", children: c.eyebrow }),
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
                " ",
                /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
                c.titleSuffix
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-8 max-w-2xl text-lg text-muted-foreground", children: c.description })
            ] }) })
          ] }, section.id);
        case "form_section":
          return /* @__PURE__ */ jsx("section", { id: "enquiry", className: "py-20 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 flex flex-col gap-12", children: [
            /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", { className: "bg-card border border-border rounded-3xl p-5 sm:p-8 lg:p-10", children: [
              /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl font-bold mb-6", children: c.title || "Project enquiry" }),
              /* @__PURE__ */ jsx(ContactForm, {})
            ] }) }),
            /* @__PURE__ */ jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxs("div", { id: "contact-info", className: "flex flex-col gap-8", children: [
              /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [{
                icon: Icons.Mail,
                t: "Email",
                v: c.email || global.footer?.contactDetails?.email || "hello@gurmitraa.com",
                href: `mailto:${c.email || global.footer?.contactDetails?.email || "hello@gurmitraa.com"}`
              }, {
                icon: Icons.Phone,
                t: "Phone",
                v: c.phone || global.footer?.contactDetails?.phone || "+91 98765 43210",
                href: `tel:${(c.phone || global.footer?.contactDetails?.phone || "+91 98765 43210").replace(/[^0-9+]/g, "")}`
              }, {
                icon: Icons.MapPin,
                t: "Studio",
                v: c.address || global.footer?.contactDetails?.address || "Bengaluru, India",
                href: void 0
              }].map((info) => {
                const CardTag = info.href ? "a" : "div";
                return /* @__PURE__ */ jsxs(CardTag, { ...info.href ? {
                  href: info.href
                } : {}, className: `flex items-start gap-4 bg-card border border-border rounded-2xl p-5 ${info.href ? "hover:border-orange transition-colors duration-200 cursor-pointer" : ""}`, children: [
                  /* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-xl bg-orange/10 grid place-items-center flex-shrink-0", children: /* @__PURE__ */ jsx(info.icon, { className: "text-orange", size: 18 }) }),
                  /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: info.t }),
                    /* @__PURE__ */ jsx("div", { className: "font-display font-semibold mt-1 break-all", children: info.v })
                  ] })
                ] }, info.t);
              }) }),
              /* @__PURE__ */ jsx("div", { className: "flex gap-3 justify-center", children: (global.footer?.socialLinks || DEFAULT_GLOBAL.footer.socialLinks).map((link, i) => {
                const Icon = SOCIAL_ICONS[link.platform.toLowerCase()] || Icons.Twitter;
                return /* @__PURE__ */ jsx("a", { href: link.url, target: "_blank", rel: "noopener noreferrer", className: "h-11 w-11 grid place-items-center rounded-full bg-card border border-border hover:bg-orange hover:text-white hover:border-orange transition", children: /* @__PURE__ */ jsx(Icon, { size: 16 }) }, i);
              }) })
            ] }) })
          ] }) }, section.id);
        case "map":
          return /* @__PURE__ */ jsx("section", { className: "py-20 bg-mist", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
            /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
              c.title,
              " ",
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              " ",
              c.titleSuffix
            ] }) }),
            /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsx("div", { className: "relative aspect-[16/7] rounded-3xl overflow-hidden border border-border", children: /* @__PURE__ */ jsx("iframe", { title: "Gurmitraa studio map", src: c.mapIframeUrl, className: "absolute inset-0 w-full h-full", loading: "lazy" }) }) })
          ] }) }, section.id);
        case "faq":
          return /* @__PURE__ */ jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl px-6", children: [
            /* @__PURE__ */ jsx(SectionHeader, { eyebrow: c.eyebrow, title: /* @__PURE__ */ jsxs(Fragment, { children: [
              c.title,
              " ",
              /* @__PURE__ */ jsx(GradientItalic, { text: c.titleItalic }),
              c.titleSuffix
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "space-y-3", children: (c.faqs || []).map((f, i) => /* @__PURE__ */ jsx(FaqItem, { i, ...f }, f.q)) })
          ] }) }, section.id);
        default:
          return null;
      }
    }),
    /* @__PURE__ */ jsx("a", { href: `https://wa.me/${phoneClean.replace("+", "")}`, target: "_blank", rel: "noopener noreferrer", className: "fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-green-500 grid place-items-center text-white shadow-xl hover:scale-110 transition", children: /* @__PURE__ */ jsx(Icons.MessageCircle, { size: 22 }) }),
    /* @__PURE__ */ jsx("a", { href: "#contact-info", className: "fixed bottom-24 right-6 z-40 h-14 w-14 rounded-full bg-orange grid place-items-center text-white shadow-xl hover:scale-110 transition", children: /* @__PURE__ */ jsx(Icons.Phone, { size: 20 }) })
  ] });
}
const SERVICES_LIST = [{
  label: "Web Development",
  icon: Icons.Globe
}, {
  label: "Mobile Apps",
  icon: Icons.Smartphone
}, {
  label: "IT Consulting",
  icon: Icons.HelpCircle
}, {
  label: "Product Development",
  icon: Icons.Layers
}, {
  label: "UI/UX Design",
  icon: Icons.Palette
}, {
  label: "Ecommerce",
  icon: Icons.ShoppingBag
}, {
  label: "Cloud",
  icon: Icons.Cloud
}, {
  label: "Other",
  icon: Icons.MoreHorizontal
}];
const BUDGET_LIST = ["< $10k", "$10k - $30k", "$30k - $60k", "$60k+"];
function ContactForm() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedBudget, setSelectedBudget] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const toggleService = (service) => {
    setSelectedServices((prev) => prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]);
  };
  const handleNext = () => {
    setStep((prev) => prev + 1);
  };
  const handleBack = () => {
    setStep((prev) => prev - 1);
  };
  const isStep1Valid = selectedServices.length > 0 && selectedBudget !== "";
  const isStep2Valid = message.trim().length > 0;
  const isStep3Valid = name.trim().length > 0 && email.trim().includes("@") && phone.trim().length > 0;
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isStep3Valid) return;
    setLoading(true);
    setError(null);
    setSent(false);
    const data = {
      name,
      email,
      phone,
      company,
      service: selectedServices.join(", "),
      budget: selectedBudget,
      message,
      timestamp: Date.now()
    };
    try {
      await push(ref(db, "submissions"), data);
      setSent(true);
    } catch (err) {
      console.error("Firebase submit error:", err);
      setError(err.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  if (sent) {
    return /* @__PURE__ */ jsxs(motion.div, { initial: {
      opacity: 0,
      scale: 0.95
    }, animate: {
      opacity: 1,
      scale: 1
    }, className: "text-center py-12", children: [
      /* @__PURE__ */ jsx("div", { className: "h-16 w-16 bg-orange/10 rounded-full grid place-items-center mx-auto mb-6", children: /* @__PURE__ */ jsx(Icons.CheckCircle2, { className: "text-orange", size: 32 }) }),
      /* @__PURE__ */ jsx("h4", { className: "font-display text-2xl font-bold mb-2", children: "Message Sent!" }),
      /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground max-w-sm mx-auto", children: [
        "Thanks for reaching out, ",
        name,
        ". We have received your inquiry for",
        " ",
        selectedServices.join(" and "),
        " and will be in touch in under a day."
      ] }),
      /* @__PURE__ */ jsxs("button", { onClick: () => {
        setStep(1);
        setSelectedServices([]);
        setSelectedBudget("");
        setCompany("");
        setMessage("");
        setName("");
        setEmail("");
        setPhone("");
        setSent(false);
      }, className: "mt-8 text-sm font-semibold text-orange hover:underline inline-flex items-center gap-1", children: [
        "Send another inquiry ",
        /* @__PURE__ */ jsx(Icons.ArrowRight, { size: 14 })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center text-xs uppercase tracking-widest text-muted-foreground mb-3", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "Step ",
          step,
          " of 3"
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          step === 1 && "Project Scope",
          step === 2 && "Project Context",
          step === 3 && "Contact Info"
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "w-full h-1 bg-border rounded-full overflow-hidden", children: /* @__PURE__ */ jsx(motion.div, { className: "h-full bg-orange", initial: {
        width: "33.3%"
      }, animate: {
        width: step === 1 ? "33.3%" : step === 2 ? "66.6%" : "100%"
      }, transition: {
        duration: 0.3
      } }) })
    ] }),
    /* @__PURE__ */ jsxs(AnimatePresence, { mode: "wait", children: [
      step === 1 && /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        x: 20
      }, animate: {
        opacity: 1,
        x: 0
      }, exit: {
        opacity: 0,
        x: -20
      }, transition: {
        duration: 0.3
      }, className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground block mb-3", children: "What services do you need?" }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-3", children: SERVICES_LIST.map((s) => {
            const Icon = s.icon;
            const isSelected = selectedServices.includes(s.label);
            return /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => toggleService(s.label), className: `flex items-center gap-2.5 p-3 sm:p-3.5 rounded-xl border text-left transition select-none ${isSelected ? "bg-orange/10 border-orange text-navy-deep font-medium" : "bg-background border-border text-muted-foreground hover:border-orange/50 hover:text-navy-deep"}`, children: [
              /* @__PURE__ */ jsx(Icon, { size: 18, className: `flex-shrink-0 ${isSelected ? "text-orange" : ""}` }),
              /* @__PURE__ */ jsx("span", { className: "text-sm min-w-0 break-words", children: s.label })
            ] }, s.label);
          }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground block mb-3", children: "Estimated budget range" }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: BUDGET_LIST.map((b) => {
            const isSelected = selectedBudget === b;
            return /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setSelectedBudget(b), className: `px-5 py-2.5 rounded-full text-sm font-medium border transition select-none ${isSelected ? "bg-navy-deep text-white border-navy-deep" : "bg-background border-border text-muted-foreground hover:border-orange hover:text-navy-deep"}`, children: b }, b);
          }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex justify-end pt-4 border-t border-border", children: /* @__PURE__ */ jsxs("button", { type: "button", disabled: !isStep1Valid, onClick: handleNext, className: "group inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-white glow-orange disabled:opacity-50 disabled:cursor-not-allowed transition", children: [
          "Next Step",
          " ",
          /* @__PURE__ */ jsx(Icons.ArrowRight, { size: 16, className: "transition-transform group-hover:translate-x-1" })
        ] }) })
      ] }, "step1"),
      step === 2 && /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        x: 20
      }, animate: {
        opacity: 1,
        x: 0
      }, exit: {
        opacity: 0,
        x: -20
      }, transition: {
        duration: 0.3
      }, className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground block mb-2", children: "Company Name (Optional)" }),
          /* @__PURE__ */ jsx("input", { type: "text", value: company, onChange: (e) => setCompany(e.target.value), placeholder: "e.g. Acme Corp", className: "w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-orange transition" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground block mb-2", children: "Tell us about your project *" }),
          /* @__PURE__ */ jsx("textarea", { rows: 5, required: true, value: message, onChange: (e) => setMessage(e.target.value), placeholder: "Describe your vision, goals, and any specific requirements...", className: "w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-orange transition" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center pt-4 border-t border-border", children: [
          /* @__PURE__ */ jsxs("button", { type: "button", onClick: handleBack, className: "inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 font-semibold text-navy-deep hover:bg-mist transition", children: [
            /* @__PURE__ */ jsx(Icons.ArrowLeft, { size: 16 }),
            " Back"
          ] }),
          /* @__PURE__ */ jsxs("button", { type: "button", disabled: !isStep2Valid, onClick: handleNext, className: "group inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-white glow-orange disabled:opacity-50 disabled:cursor-not-allowed transition", children: [
            "Next Step",
            " ",
            /* @__PURE__ */ jsx(Icons.ArrowRight, { size: 16, className: "transition-transform group-hover:translate-x-1" })
          ] })
        ] })
      ] }, "step2"),
      step === 3 && /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        x: 20
      }, animate: {
        opacity: 1,
        x: 0
      }, exit: {
        opacity: 0,
        x: -20
      }, transition: {
        duration: 0.3
      }, className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "sm:col-span-2", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground block mb-2", children: "Your Full Name *" }),
            /* @__PURE__ */ jsx("input", { type: "text", required: true, value: name, onChange: (e) => setName(e.target.value), placeholder: "e.g. Jane Doe", className: "w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-orange transition" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground block mb-2", children: "Email Address *" }),
            /* @__PURE__ */ jsx("input", { type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), placeholder: "e.g. jane@company.com", className: "w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-orange transition" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground block mb-2", children: "Phone Number *" }),
            /* @__PURE__ */ jsx("input", { type: "tel", required: true, value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "e.g. +91 98765 43210", className: "w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-orange transition" })
          ] })
        ] }),
        error && /* @__PURE__ */ jsx("div", { className: "text-sm text-red-500 font-medium bg-red-500/10 p-3 rounded-lg border border-red-500/20", children: error }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center pt-4 border-t border-border", children: [
          /* @__PURE__ */ jsxs("button", { type: "button", onClick: handleBack, disabled: loading, className: "inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 font-semibold text-navy-deep hover:bg-mist transition disabled:opacity-50", children: [
            /* @__PURE__ */ jsx(Icons.ArrowLeft, { size: 16 }),
            " Back"
          ] }),
          /* @__PURE__ */ jsxs("button", { type: "button", disabled: loading || !isStep3Valid, onClick: handleSubmit, className: "group inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-white glow-orange disabled:opacity-50 disabled:cursor-not-allowed transition", children: [
            loading ? "Sending..." : "Submit Enquiry",
            " ",
            !loading && /* @__PURE__ */ jsx(Icons.ArrowRight, { size: 16, className: "transition-transform group-hover:translate-x-1" })
          ] })
        ] })
      ] }, "step3")
    ] })
  ] });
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
      open ? /* @__PURE__ */ jsx(Icons.Minus, { size: 18, className: "text-orange" }) : /* @__PURE__ */ jsx(Icons.Plus, { size: 18, className: "text-orange" })
    ] }),
    /* @__PURE__ */ jsx(motion.div, { animate: {
      height: open ? "auto" : 0
    }, initial: false, className: "overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "px-6 pb-6 text-muted-foreground", children: a }) })
  ] });
}
export {
  Contact as component
};
