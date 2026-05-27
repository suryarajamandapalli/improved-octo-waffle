import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useLoaderData, useRouterState, Link, createRootRouteWithContext, useRouter, useLocation, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { X, Menu, MapPin, Mail, Phone, Youtube, Facebook, Instagram, Github, Linkedin, Twitter } from "lucide-react";
const appCss = "/assets/styles-DfHsLdC9.css";
const DEFAULT_GLOBAL = {
  logo: "GURMITRAA",
  logoUrl: "/Logo.png",
  longLogoUrl: "/LongLogo.png",
  favicon: "/Logo.png",
  theme: {
    primaryColor: "#0b1120",
    accentColor: "#ff7a00",
    backgroundColor: "#ffffff",
    foregroundColor: "#0b1120"
  },
  fonts: {
    primaryFont: "Inter",
    displayFont: "Space Grotesk"
  },
  meta: {
    defaultTitle: "GURMITRAA — Innovative Digital Solutions For Future Businesses",
    defaultDescription: "Software product development, mobile apps, IT consulting, and digital experiences engineered with craft. In. Innovate. Imagine."
  },
  analytics: "",
  navbar: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" }
  ],
  footer: {
    copyright: "© 2026 GURMITRAA. All rights reserved.",
    socialLinks: [
      { platform: "Twitter", url: "#" },
      { platform: "Linkedin", url: "#" },
      { platform: "Github", url: "#" },
      { platform: "Instagram", url: "#" }
    ],
    contactDetails: {
      email: "hello@gurmitraa.com",
      phone: "+91 98765 43210",
      address: "Bengaluru, India"
    }
  }
};
const DEFAULT_HOME = {
  seo: {
    title: "GURMITRAA — Innovative Digital Solutions For Future Businesses",
    description: "Software product development, mobile apps, IT consulting, and digital experiences engineered with craft. In. Innovate. Imagine."
  },
  sections: [
    {
      id: "hero",
      type: "hero",
      active: true,
      order: 0,
      content: {
        eyebrow: "In · Innovate · Imagine",
        titlePrefix: "Innovative ",
        titleItalic: "Digital",
        titleMiddle: " Solutions for the ",
        titleSuffix: "Future.",
        bgImageUrl: "/scenic_hero.png",
        videoUrl: "/bgvideo.mp4",
        videoOpacity: 0.6,
        videoBlur: 0,
        description: "We Engineer Software, Mobile Apps and Digital Experiences that Shape Industries.",
        ctaText: "Explore services",
        ctaLink: "/services",
        secondaryCtaText: "Talk to us",
        secondaryCtaLink: "/contact",
        stats: [
          { t: "Avg. Lighthouse", v: "99/100" },
          { t: "Time to ship", v: "−42%" },
          { t: "NPS", v: "78" },
          { t: "Uptime", v: "99.99%" }
        ]
      }
    },
    {
      id: "about",
      type: "about",
      active: true,
      order: 1,
      content: {
        eyebrow: "About Gurmitraa",
        title: "We build software that ",
        titleItalic: "moves the world",
        titleSuffix: " forward.",
        imageUrl: "/images/about_gurmitraa.png",
        description: "GURMITRAA is an Indian software product development, outsourcing and IT consulting studio. We partner with founders and enterprises to engineer web, mobile and digital experiences that feel inevitable.",
        stats: [
          { value: 250, suffix: "+", label: "Projects shipped" },
          { value: 120, suffix: "+", label: "Global clients" },
          { value: 12, suffix: " yrs", label: "Of craft" },
          { value: 24, suffix: "/7", label: "Support" }
        ]
      }
    },
    {
      id: "services",
      type: "services",
      active: true,
      order: 2,
      content: {
        eyebrow: "What we do",
        title: "End-to-end capabilities, ",
        titleItalic: "one studio",
        titleSuffix: ".",
        description: "Eight disciplines under one roof, shipping outcomes — not deliverables.",
        list: [
          {
            title: "Web Development",
            desc: "Production-grade web apps with elite performance.",
            icon: "Code2"
          },
          {
            title: "Mobile Apps",
            desc: "iOS and Android products users obsess over.",
            icon: "Smartphone"
          },
          {
            title: "IT Consulting",
            desc: "Strategy that turns technology into leverage.",
            icon: "Lightbulb"
          },
          {
            title: "Product Development",
            desc: "0→1 software products, end to end.",
            icon: "Boxes"
          },
          {
            title: "Digital Marketing",
            desc: "Performance growth, brand and SEO.",
            icon: "Megaphone"
          },
          {
            title: "Ecommerce",
            desc: "Storefronts that convert and scale globally.",
            icon: "ShoppingBag"
          },
          { title: "UI / UX Design", desc: "Interfaces that feel inevitable.", icon: "Palette" },
          {
            title: "Cloud Solutions",
            desc: "Cloud-native infrastructure built to last.",
            icon: "Cloud"
          }
        ]
      }
    },
    {
      id: "process",
      type: "process",
      active: true,
      order: 3,
      content: {
        eyebrow: "Process",
        title: "A futuristic process, ",
        titleItalic: "engineered for outcomes",
        titleSuffix: ".",
        list: [
          { n: "01", t: "Discover", d: "Workshops, audits, alignment." },
          { n: "02", t: "Research", d: "User and market intelligence." },
          { n: "03", t: "Design", d: "Systems, prototypes, motion." },
          { n: "04", t: "Develop", d: "Engineering with rigor and speed." },
          { n: "05", t: "Test", d: "Quality, performance, accessibility." },
          { n: "06", t: "Deploy", d: "Ship with confidence." },
          { n: "07", t: "Support", d: "Operate, iterate, evolve." }
        ]
      }
    },
    {
      id: "recent_works",
      type: "recent_works",
      active: true,
      order: 4,
      content: {
        eyebrow: "Recent works",
        title: "Selected projects, ",
        titleItalic: "shipped with obsession",
        titleSuffix: ".",
        list: [
          { tag: "Fintech", title: "Nimbus Banking", color: "from-indigo-500 to-blue-700", imageUrl: "/images/nimbus_banking.png" },
          { tag: "SaaS", title: "Orbit Analytics", color: "from-orange to-red-500", imageUrl: "/images/orbit_analytics.png" },
          { tag: "Healthcare", title: "PulseCare", color: "from-emerald-500 to-teal-700", imageUrl: "/images/pulsecare.png" }
        ]
      }
    },
    {
      id: "testimonials",
      type: "testimonials",
      active: true,
      order: 5,
      content: {
        eyebrow: "Feedback",
        title: "What partners say after we ",
        titleItalic: "ship together",
        titleSuffix: ".",
        list: [
          {
            q: "Gurmitraa rebuilt our product in 90 days. Revenue doubled in the next quarter.",
            a: "Ananya R.",
            r: "CEO, Northwind"
          },
          {
            q: "Easily the most senior engineering partner we've worked with. Obsessed with details.",
            a: "Marcus L.",
            r: "CTO, Hexa"
          },
          {
            q: "Design, code, ops — they own outcomes, not tickets.",
            a: "Priya S.",
            r: "VP Product, Lumio"
          },
          {
            q: "From discovery to launch in one continuous, beautiful arc.",
            a: "Daniel K.",
            r: "Founder, Vela"
          }
        ],
        logos: ["NIMBUS", "ORBIT", "PULSE", "LUMEN", "VOYAGE", "SYNAPSE", "HEXA", "VELA"]
      }
    },
    {
      id: "enquiry",
      type: "enquiry",
      active: true,
      order: 6,
      content: {
        eyebrow: "Start a project",
        title: "Tell us about your ",
        titleItalic: "idea",
        titleSuffix: ".",
        description: "We'll respond within one business day with a discovery plan."
      }
    }
  ]
};
const DEFAULT_ABOUT = {
  seo: {
    title: "About — GURMITRAA",
    description: "GURMITRAA is a software product development and IT consulting studio from India. Meet the team behind the craft."
  },
  sections: [
    {
      id: "hero",
      type: "hero",
      active: true,
      order: 0,
      content: {
        eyebrow: "About us",
        title: "A perfect team that engineering",
        titleItalic: "tomorrow's",
        titleSuffix: " software, today.",
        description: "GURMITRAA is a product, design and engineering Innovative team based in India, partnering with founders and enterprises around the world. We believe great software is born from craft, courage, and obsessive care."
      }
    },
    {
      id: "story",
      type: "story",
      active: true,
      order: 1,
      content: {
        eyebrow: "Who we are",
        title: "Started with one idea: ",
        titleItalic: "make software that matters",
        titleSuffix: ".",
        imageUrl: "/images/about_story.png",
        paragraph1: "Founded in 2013, GURMITRAA grew from a small atelier of engineers into a multi-disciplinary studio serving clients across Europe, North America and Asia. Through every chapter, our north star has stayed the same — craft.",
        paragraph2: "Today we partner with venture-backed founders, growth-stage companies and global enterprises to imagine, design and engineer products that shape the next decade of digital experiences.",
        yearsText: "12 years",
        yearsSub: "of crafting software"
      }
    },
    {
      id: "vision_mission",
      type: "vision_mission",
      active: true,
      order: 2,
      content: {
        eyebrow: "Vision · Mission · Values",
        title: "What we believe, ",
        titleItalic: "embedded in every product",
        titleSuffix: ".",
        visionText: "Build a global studio that's a benchmark for digital craft — where technology, design and imagination meet without compromise.",
        missionText: "Engineer software experiences that move companies — and the people they serve — into the future, faster.",
        values: [
          { t: "Craft", d: "Every pixel, every line of code is intentional.", icon: "Sparkles" },
          { t: "Outcomes", d: "We ship business impact, not deliverables.", icon: "Target" },
          { t: "Partnership", d: "Long-term collaboration over short-term wins.", icon: "Heart" },
          { t: "Foresight", d: "Designed for where the world is going.", icon: "Eye" }
        ]
      }
    },
    {
      id: "team",
      type: "team",
      active: true,
      order: 3,
      content: {
        eyebrow: "Team & culture",
        title: "A multi-disciplinary collective of ",
        titleItalic: "makers",
        titleSuffix: ".",
        description: "Engineers, designers, strategists, researchers — working as one.",
        members: [
          { n: "Ananya Rao", r: "Founder, CEO" },
          { n: "Vikram Shah", r: "Head of Engineering" },
          { n: "Meera Iyer", r: "Design Director" },
          { n: "Rohan Mehta", r: "Product Strategy" }
        ]
      }
    },
    {
      id: "why_us",
      type: "why_us",
      active: true,
      order: 4,
      content: {
        eyebrow: "Why us",
        title: "Senior, cross-functional teams — ",
        titleItalic: "no juniors hidden in pods",
        titleSuffix: ".",
        imageUrl: "/images/about_why_us.png",
        items: [
          "Founder-level care on every engagement",
          "Designers and engineers in the same room",
          "Fixed-scope or embedded squads — your call",
          "Code we'd be proud to ship under our own brand",
          "Documented, handover-ready from day one",
          "Long-term partnership, not vendor handoffs"
        ]
      }
    },
    {
      id: "timeline",
      type: "timeline",
      active: true,
      order: 5,
      content: {
        eyebrow: "Achievements",
        title: "A timeline of ",
        titleItalic: "milestones",
        titleSuffix: ".",
        list: [
          { y: "2013", t: "Studio founded", d: "A small team with a big ambition in Bengaluru." },
          { y: "2016", t: "First global client", d: "We crossed borders and never looked back." },
          {
            y: "2019",
            t: "100+ products shipped",
            d: "Web, mobile, platforms — across 5 continents."
          },
          {
            y: "2022",
            t: "Product engineering arm",
            d: "0→1 launches with venture-backed founders."
          },
          { y: "2025", t: "AI & cloud practice", d: "Building intelligent systems at scale." }
        ]
      }
    },
    {
      id: "cta",
      type: "cta",
      active: true,
      order: 6,
      content: {
        title: "Let's build something ",
        titleItalic: "worth remembering",
        titleSuffix: ".",
        ctaText: "Start a conversation",
        ctaLink: "/contact#enquiry",
        ceoImage: "/images/ceo.png",
        ceoTalk: "We don't just write code; we design futures. Every product we build is a testament to our obsession with craft.",
        ceoName: "Ananya Rao, CEO & Founder"
      }
    }
  ]
};
const DEFAULT_SERVICES = {
  seo: {
    title: "Services — GURMITRAA",
    description: "Web, mobile, product, consulting, cloud and ecommerce — full-stack digital services delivered with craft."
  },
  sections: [
    {
      id: "hero",
      type: "hero",
      active: true,
      order: 0,
      content: {
        eyebrow: "Services",
        title: "Capabilities that ",
        titleItalic: "compound",
        titleSuffix: " into outcomes.",
        description: "Eight disciplines, one team. From strategy through launch and beyond."
      }
    },
    {
      id: "list",
      type: "list",
      active: true,
      order: 1,
      content: {
        eyebrow: "All services",
        title: "What we ",
        titleItalic: "do best",
        titleSuffix: ".",
        list: [
          {
            t: "Web Development",
            d: "Marketing sites, dashboards, SaaS platforms — performant by default.",
            b: ["Next.js / React", "Edge rendering", "Design systems"],
            icon: "Code2"
          },
          {
            t: "Mobile Apps",
            d: "iOS, Android and cross-platform apps users open every day.",
            b: ["Swift / Kotlin", "React Native", "Offline-first"],
            icon: "Smartphone"
          },
          {
            t: "IT Consulting",
            d: "Audits, architecture, strategy — clarity at every layer.",
            b: ["Tech due diligence", "Architecture review", "CTO advisory"],
            icon: "Lightbulb"
          },
          {
            t: "Product Development",
            d: "0→1 software products built with founders.",
            b: ["Discovery sprints", "MVP launch", "Scale-ready code"],
            icon: "Boxes"
          },
          {
            t: "Digital Marketing",
            d: "Brand, growth, performance and SEO that compounds.",
            b: ["SEO", "Paid growth", "Content systems"],
            icon: "Megaphone"
          },
          {
            t: "Ecommerce",
            d: "Headless storefronts that convert at every scale.",
            b: ["Shopify Hydrogen", "Custom checkout", "Internationalization"],
            icon: "ShoppingBag"
          },
          {
            t: "UI / UX Design",
            d: "Brand-aligned interfaces that feel inevitable.",
            b: ["Research", "Design systems", "Motion design"],
            icon: "Palette"
          },
          {
            t: "Cloud Solutions",
            d: "Cloud-native infrastructure built for resilience.",
            b: ["AWS / GCP / Azure", "DevOps & IaC", "Observability"],
            icon: "Cloud"
          }
        ]
      }
    },
    {
      id: "process",
      type: "process",
      active: true,
      order: 2,
      content: {
        eyebrow: "Development process",
        title: "From idea to ",
        titleItalic: "shipped product",
        titleSuffix: ".",
        list: ["Discover", "Design", "Develop", "Deploy"],
        descs: [
          "Workshops, audits, and alignment on goals and scope.",
          "Systems, prototypes and brand-aligned interface design.",
          "Production code, tests, infrastructure and integrations.",
          "Launch, monitor, iterate — turn release into momentum."
        ]
      }
    },
    {
      id: "tech_stack",
      type: "tech_stack",
      active: true,
      order: 3,
      content: {
        eyebrow: "Technology stack",
        title: "Tools we ",
        titleItalic: "love and ship",
        titleSuffix: ".",
        stack: [
          "TypeScript",
          "React",
          "Next.js",
          "Node.js",
          "Python",
          "Go",
          "PostgreSQL",
          "MongoDB",
          "Redis",
          "Kafka",
          "GraphQL",
          "tRPC",
          "AWS",
          "GCP",
          "Cloudflare",
          "Vercel",
          "Docker",
          "Kubernetes",
          "Figma",
          "Framer",
          "Lottie",
          "GSAP",
          "WebGL",
          "Three.js"
        ]
      }
    },
    {
      id: "benefits",
      type: "benefits",
      active: true,
      order: 4,
      content: {
        eyebrow: "Why work with us",
        title: "Benefits you'll ",
        titleItalic: "feel from week one",
        titleSuffix: ".",
        list: [
          {
            t: "Lightning velocity",
            d: "Senior teams move 2–3x faster than typical agencies.",
            icon: "Zap"
          },
          {
            t: "Production-grade",
            d: "Testing, observability and security baked in.",
            icon: "ShieldCheck"
          },
          { t: "Design + Code", d: "One studio, one pen — no handoff gaps.", icon: "Layers" },
          { t: "Launch & evolve", d: "We partner long after launch day.", icon: "Rocket" }
        ]
      }
    },
    {
      id: "faq",
      type: "faq",
      active: true,
      order: 5,
      content: {
        eyebrow: "FAQ",
        title: "Things people ",
        titleItalic: "often ask",
        titleSuffix: ".",
        faqs: [
          {
            q: "How do you engage with clients?",
            a: "Fixed-scope projects, retainers, or embedded squads — chosen based on your stage and need."
          },
          {
            q: "What's your typical timeline?",
            a: "MVPs ship in 8–12 weeks. Large platforms run 3–9 months with continuous releases."
          },
          { q: "Do you sign NDAs?", a: "Yes — always, before any discovery work begins." },
          {
            q: "Can you work with our existing team?",
            a: "Absolutely. We routinely embed alongside in-house engineering and design teams."
          },
          {
            q: "Do you offer post-launch support?",
            a: "Yes — SLAs, monitoring, and feature evolution under retainer."
          }
        ]
      }
    }
  ]
};
const DEFAULT_PRODUCTS = {
  seo: {
    title: "Products — GURMITRAA",
    description: "Modern SaaS products engineered by GURMITRAA — for commerce, analytics, learning, healthcare and finance."
  },
  sections: [
    {
      id: "hero",
      type: "hero",
      active: true,
      order: 0,
      content: {
        eyebrow: "Products",
        title: "Software ",
        titleItalic: "products",
        titleSuffix: " for the next decade.",
        description: "We don't just build for clients — we ship our own SaaS products, engineered with the same craft we bring to every engagement."
      }
    },
    {
      id: "showcase",
      type: "showcase",
      active: true,
      order: 1,
      content: {
        eyebrow: "Product showcase",
        title: "Our ",
        titleItalic: "launched",
        titleSuffix: " products.",
        list: [
          {
            t: "Synapse AI",
            d: "Conversational intelligence platform for enterprise teams.",
            color: "from-orange to-red-500",
            icon: "Bot",
            imageUrl: "/images/synapse_studio.png"
          },
          {
            t: "Orbit Analytics",
            d: "Realtime product analytics with zero instrumentation.",
            color: "from-indigo-500 to-blue-700",
            icon: "BarChart3",
            imageUrl: "/images/orbit_analytics.png"
          },
          {
            t: "Lumen Commerce",
            d: "Headless commerce engine for boutique global brands.",
            color: "from-fuchsia-500 to-purple-700",
            icon: "ShoppingBag",
            imageUrl: "/images/lumen_commerce.png"
          },
          {
            t: "Mentora",
            d: "Cohort-based learning platform with live experiences.",
            color: "from-emerald-500 to-teal-700",
            icon: "GraduationCap",
            imageUrl: "/images/mentora_learn.png"
          }
        ]
      }
    },
    {
      id: "features",
      type: "features",
      active: true,
      order: 2,
      content: {
        eyebrow: "Product features",
        title: "Engineered with the ",
        titleItalic: "enterprise in mind",
        titleSuffix: ".",
        imageUrl: "/images/enterprise_features.png",
        list: [
          "Modular architecture",
          "Enterprise SSO",
          "Realtime collaboration",
          "Audit-grade security",
          "AI-native workflows",
          "API-first design",
          "Multi-tenant by default",
          "Global edge delivery"
        ],
        activeUsers: "12.4k",
        revenueMom: "+34%"
      }
    },
    {
      id: "industries",
      type: "industries",
      active: true,
      order: 3,
      content: {
        eyebrow: "Industries served",
        title: "Trusted across ",
        titleItalic: "verticals",
        titleSuffix: ".",
        list: [
          { t: "Fintech", icon: "Banknote" },
          { t: "Healthcare", icon: "HeartPulse" },
          { t: "Retail", icon: "ShoppingBag" },
          { t: "Education", icon: "GraduationCap" },
          { t: "Enterprise", icon: "Building2" },
          { t: "AI & SaaS", icon: "Bot" }
        ]
      }
    },
    {
      id: "workflow",
      type: "workflow",
      active: true,
      order: 4,
      content: {
        eyebrow: "Product workflow",
        title: "How our products ",
        titleItalic: "come alive",
        titleSuffix: ".",
        list: [
          "Research & discovery",
          "Strategic product design",
          "Engineering & QA",
          "Beta with design partners",
          "Public launch & growth"
        ]
      }
    },
    {
      id: "cta",
      type: "cta",
      active: true,
      order: 5,
      content: {
        title: "Want a ",
        titleItalic: "demo",
        titleSuffix: " or a custom build?",
        ctaText: "Request access",
        ctaLink: "/contact"
      }
    }
  ]
};
const DEFAULT_PORTFOLIO = {
  seo: {
    title: "Portfolio — GURMITRAA",
    description: "Selected work from GURMITRAA — case studies across fintech, SaaS, healthcare, ecommerce and AI."
  },
  sections: [
    {
      id: "hero",
      type: "hero",
      active: true,
      order: 0,
      content: {
        eyebrow: "Portfolio",
        title: "Selected work. ",
        titleItalic: "Real outcomes",
        titleSuffix: "."
      }
    },
    {
      id: "projects",
      type: "projects",
      active: true,
      order: 1,
      content: {
        filters: ["All", "Fintech", "SaaS", "Healthcare", "Ecommerce", "Mobile", "AI"],
        list: [
          { t: "Nimbus Banking", c: "Fintech", color: "from-indigo-500 to-blue-700", year: "2024", imageUrl: "/images/nimbus_banking.png" },
          { t: "Orbit Analytics", c: "SaaS", color: "from-orange to-red-500", year: "2024", imageUrl: "/images/orbit_analytics.png" },
          { t: "PulseCare", c: "Healthcare", color: "from-emerald-500 to-teal-700", year: "2023", imageUrl: "/images/pulsecare.png" },
          {
            t: "Lumen Commerce",
            c: "Ecommerce",
            color: "from-fuchsia-500 to-purple-700",
            year: "2024",
            imageUrl: "/images/lumen_commerce.png"
          },
          { t: "Voyage Travel", c: "Mobile", color: "from-amber-500 to-orange-600", year: "2023", imageUrl: "/images/voyage_travel.png" },
          { t: "Synapse Studio", c: "AI", color: "from-slate-700 to-navy-deep", year: "2025", imageUrl: "/images/synapse_studio.png" },
          { t: "Mentora Learn", c: "SaaS", color: "from-rose-500 to-pink-700", year: "2024", imageUrl: "/images/mentora_learn.png" },
          { t: "Vela Mobility", c: "Mobile", color: "from-cyan-500 to-blue-600", year: "2023", imageUrl: "/images/vela_mobility.png" },
          {
            t: "Hexa Health",
            c: "Healthcare",
            color: "from-teal-500 to-emerald-700",
            year: "2025",
            imageUrl: "/images/hexa_health.png"
          }
        ]
      }
    },
    {
      id: "case_studies",
      type: "case_studies",
      active: true,
      order: 2,
      content: {
        eyebrow: "Case studies",
        title: "Inside our ",
        titleItalic: "favorite launches",
        titleSuffix: ".",
        list: [
          {
            t: "Nimbus Banking — Rebuilt in 90 days",
            m: "2x revenue",
            d: "Replatformed legacy banking app to a modern React + Node stack with biometric auth.",
            color: "from-indigo-500 to-blue-700"
          },
          {
            t: "Orbit Analytics — From beta to series A",
            m: "+340% MAU",
            d: "Realtime analytics with WebSockets, ClickHouse and edge rendering.",
            color: "from-orange to-red-500"
          },
          {
            t: "PulseCare — HIPAA-grade telehealth",
            m: "99.99% uptime",
            d: "End-to-end telehealth with video, payments and clinician workflows.",
            color: "from-emerald-500 to-teal-700"
          }
        ]
      }
    },
    {
      id: "showreel",
      type: "showreel",
      active: true,
      order: 3,
      content: {
        eyebrow: "Video showcase",
        title: "Motion ",
        titleItalic: "reels",
        titleSuffix: " from selected work.",
        videoTitle: "GURMITRAA — Year in motion",
        videoSubtitle: "2025 Showreel",
        videoUrl: ""
      }
    },
    {
      id: "awards",
      type: "awards",
      active: true,
      order: 4,
      content: {
        eyebrow: "Awards & recognition",
        title: "Recognition for our ",
        titleItalic: "work",
        titleSuffix: ".",
        list: [
          { y: "2025", t: "Awwwards Site of the Day", c: "Orbit Analytics" },
          { y: "2024", t: "CSS Design Awards — Best UI", c: "Lumen Commerce" },
          { y: "2024", t: "FWA — Site of the Day", c: "Synapse Studio" },
          { y: "2023", t: "Webby Honoree — Mobile", c: "Voyage Travel" }
        ]
      }
    }
  ]
};
const DEFAULT_CONTACT = {
  seo: {
    title: "Contact — GURMITRAA",
    description: "Get in touch with GURMITRAA — start a project, request a demo, or join our team."
  },
  sections: [
    {
      id: "hero",
      type: "hero",
      active: true,
      order: 0,
      content: {
        eyebrow: "Contact",
        title: "Let's build something ",
        titleItalic: "together",
        titleSuffix: ".",
        description: "Tell us about your product, problem or possibility — and we'll come back with a discovery plan within a day."
      }
    },
    {
      id: "form_section",
      type: "form_section",
      active: true,
      order: 1,
      content: {
        title: "Project enquiry",
        email: "hello@gurmitraa.com",
        phone: "+91 98765 43210",
        address: "Bengaluru, India",
        socialLinks: ["Twitter", "Linkedin", "Github", "Instagram"]
      }
    },
    {
      id: "map",
      type: "map",
      active: true,
      order: 2,
      content: {
        eyebrow: "Find us",
        title: "Our ",
        titleItalic: "studio",
        titleSuffix: " in Bengaluru.",
        mapIframeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61048.03499251321!2d81.76260694968217!3d16.99901999182566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37a3f2440c9fff%3A0x86b24503e305ca21!2sRajamahendravaram%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1779865721084!5m2!1sen!2sin"
      }
    },
    {
      id: "faq",
      type: "faq",
      active: true,
      order: 3,
      content: {
        eyebrow: "FAQ",
        title: "Quick ",
        titleItalic: "answers",
        titleSuffix: ".",
        faqs: [
          { q: "How quickly will you respond?", a: "Within one business day, usually faster." },
          {
            q: "Where are you based?",
            a: "Bengaluru, India — serving clients across 20+ countries."
          },
          { q: "Do you sign NDAs?", a: "Always — before discovery begins." },
          { q: "What's the smallest engagement?", a: "A 2-week discovery sprint, fixed-scope." }
        ]
      }
    }
  ]
};
function Navbar() {
  const rootData = useLoaderData({ from: "__root__" });
  const global = rootData?.globalSettings || DEFAULT_GLOBAL;
  const logoText = global.logo || "GURMITRAA";
  const logoLetter = logoText.charAt(0).toUpperCase();
  const navLinks = global.navbar || DEFAULT_GLOBAL.navbar;
  const links = navLinks.filter((l) => !l.hidden).map((l) => ({ to: l.href, label: l.label }));
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  const isDarkHeader = !scrolled && pathname === "/";
  return /* @__PURE__ */ jsx(
    motion.header,
    {
      initial: { y: -40, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      className: `fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`,
      children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: `flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${scrolled ? "bg-white/85 backdrop-blur-md border border-white/50 shadow-[0_10px_30px_-10px_rgba(6,5,102,0.08)]" : "bg-transparent"}`,
            children: [
              /* @__PURE__ */ jsx(Link, { to: "/", className: "flex items-center gap-2 group", children: global.longLogoUrl ? /* @__PURE__ */ jsx("img", { src: global.longLogoUrl, alt: logoText, className: "h-11 w-auto object-contain rounded-[4px]" }) : global.logoUrl ? /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx("img", { src: global.logoUrl, alt: logoText, className: "h-8 w-8 object-contain rounded-lg" }),
                /* @__PURE__ */ jsx("span", { className: `font-display font-bold tracking-tight text-lg transition-colors ${isDarkHeader ? "text-white" : "text-navy-deep"}`, children: logoText })
              ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsxs("div", { className: "relative h-8 w-8 rounded-lg bg-gradient-to-br from-orange to-orange-glow grid place-items-center", children: [
                  /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-white text-sm", children: logoLetter }),
                  /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-lg bg-orange blur-xl opacity-50 group-hover:opacity-80 transition-opacity" })
                ] }),
                /* @__PURE__ */ jsx("span", { className: `font-display font-bold tracking-tight text-lg transition-colors ${isDarkHeader ? "text-white" : "text-navy-deep"}`, children: logoText })
              ] }) }),
              /* @__PURE__ */ jsx("nav", { className: "hidden lg:flex items-center gap-1", children: links.map((l) => {
                const active = pathname === l.to;
                return /* @__PURE__ */ jsxs(
                  Link,
                  {
                    to: l.to,
                    className: `relative px-4 py-2 text-sm font-medium transition-colors ${isDarkHeader ? "text-white/70 hover:text-white" : "text-navy-deep/70 hover:text-navy-deep"}`,
                    children: [
                      active && /* @__PURE__ */ jsx(
                        motion.span,
                        {
                          layoutId: "nav-active",
                          className: `absolute inset-0 rounded-full ${isDarkHeader ? "bg-white/10" : "bg-navy-deep/5"}`,
                          transition: { type: "spring", stiffness: 380, damping: 30 }
                        }
                      ),
                      /* @__PURE__ */ jsx("span", { className: "relative", children: l.label })
                    ]
                  },
                  l.to
                );
              }) }),
              /* @__PURE__ */ jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxs(
                Link,
                {
                  to: "/contact",
                  hash: "enquiry",
                  className: "group relative inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white overflow-hidden",
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "relative z-10", children: "Start a project" }),
                    /* @__PURE__ */ jsx("span", { className: "relative z-10 transition-transform group-hover:translate-x-1", children: "→" }),
                    /* @__PURE__ */ jsx("span", { className: "absolute inset-0 bg-gradient-to-r from-orange-glow to-orange opacity-0 group-hover:opacity-100 transition-opacity" })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setOpen((v) => !v),
                  className: `lg:hidden p-2 transition-colors ${isDarkHeader ? "text-white" : "text-navy-deep"}`,
                  "aria-label": "Menu",
                  children: open ? /* @__PURE__ */ jsx(X, { size: 22 }) : /* @__PURE__ */ jsx(Menu, { size: 22 })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -10 },
            className: `lg:hidden mt-2 rounded-2xl p-4 flex flex-col gap-1 ${isDarkHeader ? "bg-navy-deep/95 backdrop-blur-md text-white border border-white/10 shadow-xl" : "bg-white/95 backdrop-blur-md border border-border shadow-lg text-navy-deep"}`,
            children: links.map((l) => /* @__PURE__ */ jsx(
              Link,
              {
                to: l.to,
                className: `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${pathname === l.to ? "bg-orange text-white" : isDarkHeader ? "text-white/80 hover:bg-white/5" : "text-navy-deep/80 hover:bg-navy-deep/5"}`,
                children: l.label
              },
              l.to
            ))
          }
        ) })
      ] })
    }
  );
}
const SOCIAL_ICONS = {
  twitter: Twitter,
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube
};
function Footer() {
  const rootData = useLoaderData({ from: "__root__" });
  const global = rootData?.globalSettings || DEFAULT_GLOBAL;
  const logoText = global.logo || "GURMITRAA";
  const logoLetter = logoText.charAt(0).toUpperCase();
  return /* @__PURE__ */ jsxs("footer", { className: "relative overflow-hidden bg-mist border-t border-border text-navy-deep", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg-light opacity-50" }),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        "aria-hidden": true,
        animate: { x: [0, 60, 0], y: [0, -40, 0] },
        transition: { duration: 18, repeat: Infinity, ease: "easeInOut" },
        className: "absolute -top-40 -left-40 h-96 w-96 rounded-full bg-orange/10 blur-[120px]"
      }
    ),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        "aria-hidden": true,
        animate: { x: [0, -50, 0], y: [0, 60, 0] },
        transition: { duration: 22, repeat: Infinity, ease: "easeInOut" },
        className: "absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]"
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6 pt-24 pb-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-12 gap-12 pb-16 border-b border-border", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-5", children: [
          /* @__PURE__ */ jsx(Link, { to: "/", className: "flex items-center gap-2 mb-6", children: global.longLogoUrl ? /* @__PURE__ */ jsx("img", { src: global.longLogoUrl, alt: logoText, className: "h-14 w-auto object-contain rounded-[4px]" }) : global.logoUrl ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("img", { src: global.logoUrl, alt: logoText, className: "h-10 w-10 object-contain rounded-xl" }),
            /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-xl", children: logoText })
          ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-xl bg-gradient-to-br from-orange to-orange-glow grid place-items-center", children: /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-white", children: logoLetter }) }),
            /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-xl", children: logoText })
          ] }) }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground max-w-md leading-relaxed mb-6", children: "In... Innovate... Imagine... — Engineering the future of digital products with craft, intelligence, and obsession for detail." }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(MapPin, { size: 16, className: "text-orange" }),
              global.footer?.contactDetails?.address || "Bengaluru, India"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Mail, { size: 16, className: "text-orange" }),
              global.footer?.contactDetails?.email || "hello@gurmitraa.com"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Phone, { size: 16, className: "text-orange" }),
              global.footer?.contactDetails?.phone || "+91 98765 43210"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2", children: [
          /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold mb-4 text-sm uppercase tracking-widest text-orange", children: "Company" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-3 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/about", className: "hover:text-orange transition-colors", children: "About Us" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/portfolio", className: "hover:text-orange transition-colors", children: "Portfolio" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/contact", className: "hover:text-orange transition-colors", children: "Contact" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2", children: [
          /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold mb-4 text-sm uppercase tracking-widest text-orange", children: "Services" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-3 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/services", className: "hover:text-orange transition-colors", children: "Web Apps" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/services", className: "hover:text-orange transition-colors", children: "Mobile Apps" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/services", className: "hover:text-orange transition-colors", children: "Consulting" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/products", className: "hover:text-orange transition-colors", children: "Products" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-3", children: [
          /* @__PURE__ */ jsx("h4", { className: "font-display font-semibold mb-4 text-sm uppercase tracking-widest text-orange", children: "Social Profiles" }),
          /* @__PURE__ */ jsx("div", { className: "flex gap-3 mt-6", children: (global.footer?.socialLinks || DEFAULT_GLOBAL.footer.socialLinks).map((link, i) => {
            const Icon = SOCIAL_ICONS[link.platform.toLowerCase()] || Twitter;
            return /* @__PURE__ */ jsx(
              "a",
              {
                href: link.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "h-9 w-9 grid place-items-center rounded-full bg-card border border-border text-navy-deep hover:bg-orange hover:text-white hover:border-orange transition",
                children: /* @__PURE__ */ jsx(Icon, { size: 15 })
              },
              i
            );
          }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-xs text-muted-foreground/60", children: [
        /* @__PURE__ */ jsx("span", { children: global.footer?.copyright || `© ${(/* @__PURE__ */ new Date()).getFullYear()} GURMITRAA. All rights reserved.` }),
        /* @__PURE__ */ jsx("span", { className: "font-display tracking-[0.3em] text-muted-foreground/40", children: /* @__PURE__ */ jsx(Link, { to: "/admin", className: "hover:text-orange transition-colors", children: "Admin Panel" }) })
      ] })
    ] })
  ] });
}
function CursorFollower() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 300, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 300, damping: 30, mass: 0.5 });
  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return /* @__PURE__ */ jsx(
    motion.div,
    {
      "aria-hidden": true,
      style: { x: sx, y: sy },
      className: "pointer-events-none fixed top-0 left-0 z-[100] hidden md:block",
      children: /* @__PURE__ */ jsx("div", { className: "-translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-orange/30 blur-md" })
    }
  );
}
const FIREBASE_DB_URL = "https://gurumitraa-default-rtdb.firebaseio.com";
function deepMerge(target, source) {
  if (!source) return target;
  const result = { ...target };
  for (const key of Object.keys(source)) {
    const targetVal = target[key];
    const sourceVal = source[key];
    if (sourceVal === null || sourceVal === void 0) {
      continue;
    }
    if (Array.isArray(targetVal) && Array.isArray(sourceVal)) {
      result[key] = sourceVal.map((item, idx) => {
        const targetItem = targetVal[idx] || targetVal[0];
        if (item && typeof item === "object" && !Array.isArray(item) && targetItem && typeof targetItem === "object" && !Array.isArray(targetItem)) {
          return deepMerge(targetItem, item);
        }
        return item;
      });
    } else if (targetVal && typeof targetVal === "object" && sourceVal && typeof sourceVal === "object") {
      result[key] = deepMerge(targetVal, sourceVal);
    } else {
      result[key] = sourceVal;
    }
  }
  return result;
}
async function fetchWithTimeout(url, options = {}, timeoutMs = 3e3) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}
async function fetchGlobalSettings() {
  try {
    const res = await fetchWithTimeout(`${FIREBASE_DB_URL}/global.json`);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    return deepMerge(DEFAULT_GLOBAL, data);
  } catch (error) {
    console.warn("CMS: Failed to fetch global settings, falling back to defaults.", error);
    return DEFAULT_GLOBAL;
  }
}
async function fetchPageData(pageId) {
  let defaults;
  switch (pageId) {
    case "home":
      defaults = DEFAULT_HOME;
      break;
    case "about":
      defaults = DEFAULT_ABOUT;
      break;
    case "services":
      defaults = DEFAULT_SERVICES;
      break;
    case "products":
      defaults = DEFAULT_PRODUCTS;
      break;
    case "portfolio":
      defaults = DEFAULT_PORTFOLIO;
      break;
    case "contact":
      defaults = DEFAULT_CONTACT;
      break;
    default:
      defaults = { seo: { title: "", description: "" }, sections: [] };
  }
  try {
    const res = await fetchWithTimeout(`${FIREBASE_DB_URL}/pages/${pageId}.json`);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    return deepMerge(defaults, data);
  } catch (error) {
    console.warn(`CMS: Failed to fetch page data for ${pageId}, falling back to defaults.`, error);
    return defaults;
  }
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-navy-deep px-4 text-white", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "font-display text-8xl font-bold text-gradient-orange", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Lost in the matrix" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-white/60", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "mt-6 inline-flex rounded-full bg-orange px-5 py-2.5 text-sm font-semibold",
        children: "Go home"
      }
    )
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router2 = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: error.message }),
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => {
          router2.invalidate();
          reset();
        },
        className: "mt-6 inline-flex rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white",
        children: "Try again"
      }
    )
  ] }) });
}
const Route$8 = createRootRouteWithContext()({
  loader: async () => {
    const globalSettings = await fetchGlobalSettings();
    return { globalSettings };
  },
  head: ({ loaderData }) => {
    const global = loaderData?.globalSettings || DEFAULT_GLOBAL;
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: global.meta?.defaultTitle || "GURMITRAA — In. Innovate. Imagine." },
        {
          name: "description",
          content: global.meta?.defaultDescription || "GURMITRAA — Software product development, IT consulting, and digital solutions engineered for futuristic businesses."
        },
        { property: "og:title", content: global.meta?.defaultTitle || "GURMITRAA — In. Innovate. Imagine." },
        {
          property: "og:description",
          content: global.meta?.defaultDescription || "Premium software, mobile, and digital engineering from India to the world."
        },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: global.logo || "GURMITRAA" },
        { property: "og:image", content: "https://gurmitraa.vercel.app/og-image.png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: global.meta?.defaultTitle || "GURMITRAA — In. Innovate. Imagine." },
        {
          name: "twitter:description",
          content: global.meta?.defaultDescription || "Premium software, mobile, and digital engineering from India to the world."
        },
        { name: "twitter:image", content: "https://gurmitraa.vercel.app/og-image.png" }
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: global.favicon || "/favicon.ico" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: `https://fonts.googleapis.com/css2?family=${encodeURIComponent(global.fonts?.displayFont || "Space Grotesk")}:wght@400;500;600;700&family=${encodeURIComponent(global.fonts?.primaryFont || "Inter")}:wght@300;400;500;600;700&display=swap`
        }
      ]
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$8.useRouteContext();
  const { globalSettings } = Route$8.useLoaderData();
  const global = globalSettings || DEFAULT_GLOBAL;
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (isAdmin) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1e3);
    return () => clearTimeout(timer);
  }, [location.pathname, isAdmin]);
  useEffect(() => {
    if (loading && !isAdmin) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading, isAdmin]);
  const primaryColor = global.theme?.primaryColor || "#0b1120";
  const accentColor = global.theme?.accentColor || "#ff7a00";
  const backgroundColor = global.theme?.backgroundColor || "#ffffff";
  const foregroundColor = global.theme?.foregroundColor || "#0b1120";
  const navyDeepColor = primaryColor === "#0b1120" ? "#060a13" : primaryColor;
  useEffect(() => {
    if (global.analytics) {
      const containerId = "cms-analytics-container";
      let container = document.getElementById(containerId);
      if (!container) {
        container = document.createElement("div");
        container.id = containerId;
        container.style.display = "none";
        document.body.appendChild(container);
      }
      container.innerHTML = global.analytics;
      const scripts = container.getElementsByTagName("script");
      Array.from(scripts).forEach((oldScript) => {
        const newScript = document.createElement("script");
        Array.from(oldScript.attributes).forEach((attr) => {
          newScript.setAttribute(attr.name, attr.value);
        });
        newScript.textContent = oldScript.textContent;
        oldScript.parentNode?.replaceChild(newScript, oldScript);
      });
      return () => {
        document.getElementById(containerId)?.remove();
      };
    }
  }, [global.analytics]);
  return /* @__PURE__ */ jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsx(AnimatePresence, { mode: "wait", children: loading && !isAdmin && /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 1 },
        exit: {
          opacity: 0,
          y: -20,
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
        },
        className: "fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#070b13] text-white",
        children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid-bg opacity-30 pointer-events-none" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,122,0,0.12),transparent_70%)] pointer-events-none" }),
          /* @__PURE__ */ jsxs("div", { className: "relative flex flex-col items-center gap-6", children: [
            /* @__PURE__ */ jsxs(
              motion.div,
              {
                initial: { scale: 0.85, opacity: 0 },
                animate: {
                  scale: 1,
                  opacity: 1,
                  transition: { duration: 0.8, ease: "easeOut" }
                },
                className: "relative",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "absolute -inset-4 rounded-2xl bg-orange/20 blur-xl animate-pulse" }),
                  /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: "/PreLogo.png",
                      alt: global.logo || "Logo",
                      className: "h-20 w-20 object-contain relative z-10 rounded-[4px]"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "h-[2px] w-32 bg-white/10 rounded-full overflow-hidden relative", children: /* @__PURE__ */ jsx(
              motion.div,
              {
                initial: { left: "-100%" },
                animate: { left: "100%" },
                transition: {
                  repeat: Infinity,
                  duration: 1.2,
                  ease: "easeInOut"
                },
                className: "absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-orange to-transparent"
              }
            ) }),
            /* @__PURE__ */ jsx(
              motion.span,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 0.7, y: 0 },
                transition: { delay: 0.3, duration: 0.6 },
                className: "text-xs uppercase tracking-[0.4em] font-display text-white/70 pl-[0.4em]",
                children: global.logo || "GURMITRAA"
              }
            )
          ] })
        ]
      },
      "preloader"
    ) }),
    /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
      /* @__PURE__ */ jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: `
          :root {
            --navy: ${primaryColor};
            --navy-deep: ${navyDeepColor};
            --orange: ${accentColor};
            --orange-glow: ${accentColor}cc;
            --background: ${backgroundColor};
            --foreground: ${foregroundColor};
            --primary: ${accentColor};
            --primary-foreground: ${backgroundColor};
            --secondary: ${primaryColor};
            --secondary-foreground: ${backgroundColor};
            --border: ${backgroundColor === "#ffffff" ? "oklch(0.92 0.01 260)" : "rgba(255, 255, 255, 0.1)"};
            --card: ${backgroundColor === "#ffffff" ? "#ffffff" : "var(--background)"};
            --card-foreground: ${foregroundColor};
          }
          body {
            font-family: "${global.fonts?.primaryFont || "Inter"}", system-ui, sans-serif;
          }
          h1, h2, h3, h4, h5 {
            font-family: "${global.fonts?.displayFont || "Space Grotesk"}", system-ui, sans-serif;
          }
        `
          }
        }
      ),
      !isAdmin && /* @__PURE__ */ jsx(CursorFollower, {}),
      !isAdmin && /* @__PURE__ */ jsx(Navbar, {}),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: isAdmin ? "flex-1 flex flex-col min-h-screen bg-[#070b13] text-white" : "flex-1",
          children: /* @__PURE__ */ jsx(Outlet, {})
        }
      ),
      !isAdmin && /* @__PURE__ */ jsx(Footer, {})
    ] })
  ] });
}
const $$splitComponentImporter$7 = () => import("./services-Dcu6zBOz.js");
const Route$7 = createFileRoute("/services")({
  loader: async () => {
    const pageData = await fetchPageData("services");
    return {
      pageData
    };
  },
  head: ({
    loaderData
  }) => {
    const page = loaderData?.pageData || DEFAULT_SERVICES;
    const title = page.seo?.title || "Services — GURMITRAA";
    const description = page.seo?.description || "Web, mobile, product, consulting, cloud and ecommerce — full-stack digital services delivered with craft.";
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: description
      }, {
        property: "og:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }, {
        property: "og:image:width",
        content: "1200"
      }, {
        property: "og:image:height",
        content: "630"
      }, {
        property: "og:url",
        content: "https://gurmitraa.vercel.app/services"
      }, {
        property: "og:type",
        content: "website"
      }, {
        name: "twitter:card",
        content: "summary_large_image"
      }, {
        name: "twitter:title",
        content: title
      }, {
        name: "twitter:description",
        content: description
      }, {
        name: "twitter:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./products-DojTiMsp.js");
const Route$6 = createFileRoute("/products")({
  loader: async () => {
    const pageData = await fetchPageData("products");
    return {
      pageData
    };
  },
  head: ({
    loaderData
  }) => {
    const page = loaderData?.pageData || DEFAULT_PRODUCTS;
    const title = page.seo?.title || "Products — GURMITRAA";
    const description = page.seo?.description || "Modern SaaS products engineered by GURMITRAA — for commerce, analytics, learning, healthcare and finance.";
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: description
      }, {
        property: "og:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }, {
        property: "og:image:width",
        content: "1200"
      }, {
        property: "og:image:height",
        content: "630"
      }, {
        property: "og:url",
        content: "https://gurmitraa.vercel.app/products"
      }, {
        property: "og:type",
        content: "website"
      }, {
        name: "twitter:card",
        content: "summary_large_image"
      }, {
        name: "twitter:title",
        content: title
      }, {
        name: "twitter:description",
        content: description
      }, {
        name: "twitter:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./portfolio-4FSrmn7Q.js");
const Route$5 = createFileRoute("/portfolio")({
  loader: async () => {
    const pageData = await fetchPageData("portfolio");
    return {
      pageData
    };
  },
  head: ({
    loaderData
  }) => {
    const page = loaderData?.pageData || DEFAULT_PORTFOLIO;
    const title = page.seo?.title || "Portfolio — GURMITRAA";
    const description = page.seo?.description || "Selected work from GURMITRAA — case studies across fintech, SaaS, healthcare, ecommerce and AI.";
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: description
      }, {
        property: "og:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }, {
        property: "og:image:width",
        content: "1200"
      }, {
        property: "og:image:height",
        content: "630"
      }, {
        property: "og:url",
        content: "https://gurmitraa.vercel.app/portfolio"
      }, {
        property: "og:type",
        content: "website"
      }, {
        name: "twitter:card",
        content: "summary_large_image"
      }, {
        name: "twitter:title",
        content: title
      }, {
        name: "twitter:description",
        content: description
      }, {
        name: "twitter:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./contact-O63SAkHY.js");
const Route$4 = createFileRoute("/contact")({
  loader: async () => {
    const pageData = await fetchPageData("contact");
    return {
      pageData
    };
  },
  head: ({
    loaderData
  }) => {
    const page = loaderData?.pageData || DEFAULT_CONTACT;
    const title = page.seo?.title || "Contact — GURMITRAA";
    const description = page.seo?.description || "Get in touch with GURMITRAA — start a project, request a demo, or join our team.";
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: description
      }, {
        property: "og:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }, {
        property: "og:image:width",
        content: "1200"
      }, {
        property: "og:image:height",
        content: "630"
      }, {
        property: "og:url",
        content: "https://gurmitraa.vercel.app/contact"
      }, {
        property: "og:type",
        content: "website"
      }, {
        name: "twitter:card",
        content: "summary_large_image"
      }, {
        name: "twitter:title",
        content: title
      }, {
        name: "twitter:description",
        content: description
      }, {
        name: "twitter:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./cloudinary-demo-DepICQoY.js");
const Route$3 = createFileRoute("/cloudinary-demo")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
  head: () => ({
    meta: [{
      title: "Cloudinary Demo — GURMITRAA"
    }, {
      name: "description",
      content: "Interactive media uploader and optimization demo powered by Cloudinary."
    }],
    links: [{
      rel: "canonical",
      href: "/cloudinary-demo"
    }]
  })
});
const $$splitComponentImporter$2 = () => import("./admin-BorsbemQ.js");
const Route$2 = createFileRoute("/admin")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./about-DHwS8rH_.js");
const Route$1 = createFileRoute("/about")({
  loader: async () => {
    const pageData = await fetchPageData("about");
    return {
      pageData
    };
  },
  head: ({
    loaderData
  }) => {
    const page = loaderData?.pageData || DEFAULT_ABOUT;
    const title = page.seo?.title || "About — GURMITRAA";
    const description = page.seo?.description || "GURMITRAA is a software product development and IT consulting studio from India. Meet the team behind the craft.";
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: description
      }, {
        property: "og:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }, {
        property: "og:image:width",
        content: "1200"
      }, {
        property: "og:image:height",
        content: "630"
      }, {
        property: "og:url",
        content: "https://gurmitraa.vercel.app/about"
      }, {
        property: "og:type",
        content: "website"
      }, {
        name: "twitter:card",
        content: "summary_large_image"
      }, {
        name: "twitter:title",
        content: title
      }, {
        name: "twitter:description",
        content: description
      }, {
        name: "twitter:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-DhkNYCQs.js");
const Route = createFileRoute("/")({
  loader: async () => {
    const pageData = await fetchPageData("home");
    return {
      pageData
    };
  },
  head: ({
    loaderData
  }) => {
    const page = loaderData?.pageData || DEFAULT_HOME;
    const title = page.seo?.title || "GURMITRAA — Innovative Digital Solutions For Future Businesses";
    const description = page.seo?.description || "Software product development, mobile apps, IT consulting, and digital experiences engineered with craft. In. Innovate. Imagine.";
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: description
      }, {
        property: "og:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }, {
        property: "og:image:width",
        content: "1200"
      }, {
        property: "og:image:height",
        content: "630"
      }, {
        property: "og:url",
        content: "https://gurmitraa.vercel.app/"
      }, {
        property: "og:type",
        content: "website"
      }, {
        name: "twitter:card",
        content: "summary_large_image"
      }, {
        name: "twitter:title",
        content: title
      }, {
        name: "twitter:description",
        content: description
      }, {
        name: "twitter:image",
        content: "https://gurmitraa.vercel.app/og-image.png"
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ServicesRoute = Route$7.update({
  id: "/services",
  path: "/services",
  getParentRoute: () => Route$8
});
const ProductsRoute = Route$6.update({
  id: "/products",
  path: "/products",
  getParentRoute: () => Route$8
});
const PortfolioRoute = Route$5.update({
  id: "/portfolio",
  path: "/portfolio",
  getParentRoute: () => Route$8
});
const ContactRoute = Route$4.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$8
});
const CloudinaryDemoRoute = Route$3.update({
  id: "/cloudinary-demo",
  path: "/cloudinary-demo",
  getParentRoute: () => Route$8
});
const AdminRoute = Route$2.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$8
});
const AboutRoute = Route$1.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$8
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$8
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AdminRoute,
  CloudinaryDemoRoute,
  ContactRoute,
  PortfolioRoute,
  ProductsRoute,
  ServicesRoute
};
const routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  DEFAULT_ABOUT as D,
  Route$7 as R,
  DEFAULT_CONTACT as a,
  DEFAULT_GLOBAL as b,
  DEFAULT_HOME as c,
  DEFAULT_PORTFOLIO as d,
  DEFAULT_PRODUCTS as e,
  DEFAULT_SERVICES as f,
  Route$6 as g,
  Route$5 as h,
  Route$4 as i,
  Route$1 as j,
  Route as k,
  deepMerge as l,
  router as r
};
