import { useEffect, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Crosshair,
  ExternalLink,
  Mail,
  Globe,
  MousePointer2,
  Shield,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";

const PRODUCTS = [
  {
    id: "applyflow",
    name: "ApplyFlow",
    subtitle: "The Deterministic Engine for Workday® Applications.",
    short:
      "Bypass the 'Workday Tax.' Turn 15 minutes of manual entry into 30 seconds of automated mapping for any professional role.",
    tagline:
      "Bypass the 'Workday Tax.' Turn 15 minutes of manual entry into 30 seconds of automated mapping for any professional role. Built for Senior Professionals, Specialists, and Leaders across Tech, Finance, Operations, and Healthcare.",
    features: [
      {
        label: "Multi-Resume Profiles",
        detail: "Manage & Swap Multiple Resume Profiles. Seamlessly toggle between different versions of your professional history to match any job description in a single click.",
        icon: Users,
      },
      {
        label: "Sovereign Data Architecture",
        detail: "100% Local-First. Your resume data stays encrypted in your browser storage. No external databases, no telemetry.",
        icon: Shield,
      },
      {
        label: "Deterministic Field Mapping",
        detail: "Precise injection using Workday-native data-automation-id selectors. Reliable automation without AI hallucinations.",
        icon: Crosshair,
      },
      {
        label: "Human-in-the-Loop",
        detail: "We handle the tedious mapping; you maintain final review and submission control.",
        icon: MousePointer2,
      },
    ],
    cost: "$19.00 One-Time (Personal License)",
    disclaimer:
      "ApplyFlow is a product of Tessera Labs, a division of Tessera Applications LLC. This tool is an independent utility and is not affiliated with, sponsored by, or endorsed by Workday, Inc. or any other job platform. Trademarks are property of their respective owners.",
    ctaLabel: "Get ApplyFlow",
    ctaHref: "#",
    secondaryCtaHref: "#",
    icon: MousePointer2,
    accent: "from-indigo-500/20 to-teal-500/15",
    legal: {
      privacy: {
        title: "Privacy Policy — ApplyFlow",
        sections: [
          {
            heading: "No Server-Side Data Storage",
            body: "Tessera Labs does not collect, transmit, or store any of your personal data on our servers. All resume and profile data entered into ApplyFlow lives exclusively in your browser's local storage and never leaves your device.",
          },
          {
            heading: "What We Don't Collect",
            body: "We do not collect names, email addresses, browsing history, application data, or any personally identifiable information. There are no analytics SDKs, tracking pixels, or third-party scripts embedded in ApplyFlow.",
          },
          {
            heading: "License Verification",
            body: "To validate your license, ApplyFlow may perform a lightweight check against our licensing server using only your license key. No personal data is transmitted during this process.",
          },
          {
            heading: "Contact",
            body: "Questions? Reach us at admin@tessera-labs.io",
          },
        ],
      },
      terms: {
        title: "Terms of Service — ApplyFlow",
        sections: [
          {
            heading: "Acceptable Use",
            body: "ApplyFlow is a personal productivity utility. You may use it to automate the filling of job application forms on platforms you are authorized to access. You are solely responsible for ensuring your use complies with the Terms of Service of any third-party platform.",
          },
          {
            heading: "License",
            body: "A Personal License grants one individual the right to use ApplyFlow on their own devices for personal job-seeking purposes. Redistribution, resale, or use on behalf of others is prohibited.",
          },
          {
            heading: "No Warranty",
            body: 'ApplyFlow is provided "as is." Tessera Labs makes no guarantees that the extension will work on all platforms or that automated fills will be error-free. Always review your application before submitting.',
          },
          {
            heading: "Trademark Notice",
            body: "Workday® is a registered trademark of Workday, Inc. ApplyFlow is not affiliated with, endorsed by, or sponsored by Workday, Inc.",
          },
        ],
      },
      refund: {
        title: "Refund Policy — ApplyFlow",
        sections: [
          {
            heading: "14-Day Guarantee",
            body: "We offer a 14-day no-questions-asked refund policy from the date of purchase. If you are not satisfied for any reason, contact us within 14 days and we will issue a full refund.",
          },
          {
            heading: "How to Request",
            body: "Email admin@tessera-labs.io with your order ID and the subject line 'Refund Request.' We process refunds within 3 business days.",
          },
          {
            heading: "After 14 Days",
            body: "Refunds requested after the 14-day window are handled on a case-by-case basis at our discretion.",
          },
        ],
      },
      support: {
        title: "Support — ApplyFlow",
        sections: [
          {
            heading: "Get Help",
            body: "For technical issues, setup questions, or feedback, email us at admin@tessera-labs.io. We aim to respond within 1 business day.",
          },
          {
            heading: "Common Issues",
            body: "If the extension stops filling a field correctly, the target platform may have updated its form schema. Check for an extension update first, then contact support if the issue persists.",
          },
          {
            heading: "Feature Requests",
            body: "We love hearing from users. If you'd like support for a new job platform, send us a message and we'll evaluate it for an upcoming release.",
          },
        ],
      },
    },
  },
  { id: "signalstack", comingSoon: true },
  { id: "vaultnote", comingSoon: true },
];


export default function App() {
  const [selected, setSelected] = useState(null);
  const [legalPage, setLegalPage] = useState(null);
  const [showContact, setShowContact] = useState(false);
  const { scrollYProgress } = useScroll();
  const headerBg = useTransform(
    scrollYProgress,
    [0, 0.08],
    ["rgba(15, 23, 42, 0)", "rgba(15, 23, 42, 0.85)"]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (legalPage) {
          setLegalPage(null);
        } else {
          setSelected(null);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [legalPage]);

  useEffect(() => {
    if (selected || legalPage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected, legalPage]);

  return (
    <LayoutGroup id="studio-grid">
      <div className="relative flex min-h-screen flex-col">
        <motion.header
          style={{ backgroundColor: headerBg }}
          className="sticky top-0 z-40 border-b border-white/5 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <a
              href="#"
              aria-label="Tessera Labs home"
              className="inline-flex items-center gap-1 whitespace-nowrap text-lg font-semibold tracking-tight text-white"
            >
              <span className="inline-flex items-center justify-center rounded-md bg-gradient-brand px-2.5 py-1.5 text-sm font-bold leading-none text-white shadow-lg shadow-indigo-500/25 sm:rounded-lg sm:px-3 sm:py-2 sm:text-base">
                Tessera
              </span>
              <span>Labs</span>
            </a>
            <div className="flex items-center gap-4">
              <span
                className="cursor-not-allowed text-sm font-medium text-slate-500"
              >
                About
              </span>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowContact((v) => {
                      if (!v) setTimeout(() => setShowContact(false), 10000);
                      return !v;
                    });
                  }}
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  Contact
                </button>
                <AnimatePresence>
                  {showContact && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 rounded-lg border border-white/10 bg-slate-900/95 px-4 py-2.5 shadow-lg backdrop-blur-md"
                    >
                      <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-slate-500">
                        Email
                      </p>
                      <a
                        href="mailto:admin@tessera-labs.io"
                        className="whitespace-nowrap text-sm text-slate-300 transition-colors hover:text-white"
                      >
                        admin@tessera-labs.io
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.header>

        <main className="mx-auto max-w-6xl flex-1 px-4 pb-6 pt-1 sm:px-6 sm:pt-2">
          <section className="mb-4 text-center sm:mb-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-3xl"
            >
              <h1 className="bg-gradient-to-br from-white via-slate-100 to-slate-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:whitespace-nowrap md:text-4xl">
                Sovereign Tools for the Modern Web.
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">
                We build focused utilities with privacy, speed, and craft at
                the center—no bloat, no dark patterns. Explore the grid below
                for what we ship next.
              </p>
            </motion.div>
          </section>

          <section aria-label="Products">
            <h2 className="sr-only">Products</h2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {PRODUCTS.map((item) => (
                <li key={item.id} className="list-none">
                  {item.comingSoon ? (
                    <ComingSoonCard dimmed={!!selected} />
                  ) : (
                    <ProductCard
                      product={item}
                      onOpen={() => setSelected(item)}
                      dimmed={!!selected && selected.id !== item.id}
                      isExpanded={selected?.id === item.id}
                    />
                  )}
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="border-t border-white/10 bg-slate-950/50 py-5 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-center text-xs text-slate-500">
              © 2026 Tessera Applications LLC. Tessera Labs is the innovation studio of Tessera Applications LLC. All rights reserved.
            </p>
            <p className="mt-3 text-center text-xs leading-relaxed text-slate-600">
              ApplyFlow is a product of Tessera Labs, a division of Tessera Applications LLC. This tool is an independent utility and is not affiliated with, sponsored by, or endorsed by Workday, Inc. or any other job platform. Trademarks are property of their respective owners.
            </p>
          </div>
        </footer>

        {/* Product Modal */}
        <AnimatePresence>
          {selected && (
            <>
              <motion.button
                type="button"
                aria-label="Close modal"
                className="fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => { setSelected(null); setLegalPage(null); }}
              />
              <div className="pointer-events-none fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center sm:p-6">
                <motion.div
                  layoutId={`card-${selected.id}`}
                  className="pointer-events-auto glass-panel relative flex w-full max-w-lg flex-col overflow-hidden rounded-2xl sm:max-w-3xl lg:max-w-4xl"
                  transition={{
                    type: "spring",
                    bounce: 0.12,
                    duration: 0.55,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => { setSelected(null); setLegalPage(null); }}
                    className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                    aria-label="Close"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div
                    className={`shrink-0 bg-gradient-to-br ${selected.accent} px-6 pb-6 pt-10`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-indigo-300">
                        <selected.icon className="h-6 w-6" />
                      </span>
                      <div>
                        <h2 className="text-2xl font-bold text-white">
                          {selected.name}
                        </h2>
                        <p className="mt-0.5 text-xs font-medium text-teal-400">
                          {selected.subtitle}
                        </p>
                        <p className="mt-1 text-sm text-slate-300">
                          {selected.tagline}
                        </p>
                        <span
                          className="mt-3 inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-gradient-brand px-4 py-2 text-xs font-semibold text-white opacity-50"
                        >
                          Get ApplyFlow (Coming Soon)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-6">
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {selected.features.map((f) => {
                        const Icon = f.icon;
                        return (
                          <li
                            key={f.label}
                            className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
                          >
                            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" />
                            <div>
                              <span className="text-sm font-medium text-slate-100">
                                {f.label}
                              </span>
                              <p className="mt-0.5 text-xs text-slate-400">
                                {f.detail}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-lg font-semibold text-white">
                          {selected.cost}
                        </p>
                        <p className="text-xs font-medium text-teal-400">
                          Lifetime Access — No Subscriptions
                        </p>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-500 sm:max-w-sm sm:text-right">
                        {selected.disclaimer}
                      </p>
                    </div>
                    {selected.legal && (
                      <nav className="mt-4 flex flex-wrap gap-4 border-t border-white/5 pt-4 text-xs text-slate-500">
                        {[
                          { key: "privacy", label: "Privacy Policy" },
                          { key: "terms", label: "Terms of Service" },
                          { key: "refund", label: "Refund Policy" },
                          { key: "support", label: "Support" },
                        ].map(({ key, label }) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setLegalPage(key)}
                            className="transition-colors hover:text-white"
                          >
                            {label}
                          </button>
                        ))}
                      </nav>
                    )}
                  </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>

        {/* Legal Modal (product-specific) */}
        <AnimatePresence>
          {legalPage && selected?.legal?.[legalPage] && (
            <>
              <motion.button
                type="button"
                aria-label="Close legal modal"
                className="fixed inset-0 z-[80] bg-slate-950/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setLegalPage(null)}
              />
              <div className="pointer-events-none fixed inset-0 z-[90] flex items-end justify-center p-4 sm:items-center sm:p-6">
                <motion.div
                  className="pointer-events-auto glass-panel relative flex max-h-[min(90vh,640px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl sm:max-w-xl"
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.97 }}
                  transition={{ type: "spring", bounce: 0.12, duration: 0.45 }}
                >
                  <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-6 py-4">
                    <h2 className="text-lg font-semibold text-white">
                      {selected.legal[legalPage].title}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setLegalPage(null)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                      aria-label="Close"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6">
                    <div className="space-y-6">
                      {selected.legal[legalPage].sections.map((s) => (
                        <div key={s.heading}>
                          <h3 className="mb-1.5 text-sm font-semibold text-slate-100">
                            {s.heading}
                          </h3>
                          <p className="text-sm leading-relaxed text-slate-400">
                            {s.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}

function ComingSoonCard({ dimmed }) {
  return (
    <article
      className={`glass-panel flex min-h-[220px] items-center justify-center rounded-2xl transition-opacity ${
        dimmed ? "opacity-40" : ""
      }`}
      aria-label="Coming soon"
    >
      <p className="text-sm font-medium tracking-wide text-slate-500">
        Coming Soon
      </p>
    </article>
  );
}

function ProductCard({ product, onOpen, dimmed, isExpanded }) {
  const Icon = product.icon;
  return (
    <motion.article
      layoutId={`card-${product.id}`}
      layout
      transition={{
        type: "spring",
        bounce: 0.12,
        duration: 0.55,
      }}
      className={`glass-panel glass-panel-hover group relative cursor-pointer overflow-hidden rounded-2xl ${
        dimmed ? "pointer-events-none opacity-40" : ""
      } ${isExpanded ? "pointer-events-none opacity-0" : ""}`}
      onClick={onOpen}
      whileHover={{
        y: -6,
        filter: "drop-shadow(0 0 24px rgba(99, 102, 241, 0.45))",
      }}
      whileTap={{ scale: 0.985 }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${product.accent} opacity-80 transition-opacity group-hover:opacity-100`}
      />
      <div className="relative flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-indigo-300">
            <Icon className="h-5 w-5" />
          </span>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">{product.name}</h3>
          {product.subtitle && (
            <p className="mt-0.5 text-xs font-medium text-teal-400">
              {product.subtitle}
            </p>
          )}
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-300">
            {product.short}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-400/90">
          View details
          <MousePointer2 className="h-3.5 w-3.5" />
        </span>
      </div>
    </motion.article>
  );
}
