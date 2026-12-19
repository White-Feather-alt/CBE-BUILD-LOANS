import { useEffect, useMemo, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { formatETB } from "../lib/loan";
import { t, useLang } from "../lib/i18n";
import {
  buildMixedCarouselCards,
  FLOATING_COPY,
  resolveLang,
  type ApprovedLoanNotification,
  type CarouselCard,
} from "../lib/floating-notifications";

type Phase = "entering" | "visible" | "exiting" | "gap";

const ENTER_MS = 350;
const HOLD_MS = 3000;
const EXIT_MS = 350;
const GAP_MS = 180;
const POLL_MS = 45_000;

export function FloatingNotificationCarousel() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { lang } = useLang();
  const activeLang = resolveLang(lang);

  const [approvals, setApprovals] = useState<ApprovedLoanNotification[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("entering");
  const [dismissed, setDismissed] = useState(false);
  const [paused, setPaused] = useState(false);

  const seenApprovalKeysRef = useRef<Set<string>>(new Set());

  const isExcludedRoute =
    pathname.startsWith("/testimonials") || pathname.startsWith("/admin");

  useEffect(() => {
    if (isExcludedRoute) return;

    let cancelled = false;

    const loadApprovals = async () => {
      try {
        const res = await fetch("/api/public/approved-notifications", {
          credentials: "same-origin",
        });
        if (!res.ok) return;
        const payload = (await res.json()) as {
          notifications?: ApprovedLoanNotification[];
        };
        if (cancelled || !Array.isArray(payload.notifications)) return;

        // Deduplicate against previously seen approval IDs in this session
        const deduped: ApprovedLoanNotification[] = [];
        for (const item of payload.notifications) {
          if (!item?.id) continue;
          if (seenApprovalKeysRef.current.has(item.id)) {
            deduped.push(item);
          } else {
            seenApprovalKeysRef.current.add(item.id);
            deduped.unshift(item);
          }
        }

        setApprovals(deduped);
      } catch {
        // Silent fallback: predefined testimonials still run
      }
    };

    void loadApprovals();
    const timer = window.setInterval(() => {
      void loadApprovals();
    }, POLL_MS);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [isExcludedRoute]);

  const cards = useMemo<CarouselCard[]>(
    () => buildMixedCarouselCards(approvals),
    [approvals]
  );

  useEffect(() => {
    if (activeIndex >= cards.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, cards.length]);

  useEffect(() => {
    if (isExcludedRoute || dismissed || paused || cards.length === 0) return;

    let timeoutId: number;

    if (phase === "entering") {
      timeoutId = window.setTimeout(() => setPhase("visible"), ENTER_MS);
    } else if (phase === "visible") {
      timeoutId = window.setTimeout(() => setPhase("exiting"), HOLD_MS);
    } else if (phase === "exiting") {
      timeoutId = window.setTimeout(() => setPhase("gap"), EXIT_MS);
    } else {
      timeoutId = window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % cards.length);
        setPhase("entering");
      }, GAP_MS);
    }

    return () => window.clearTimeout(timeoutId);
  }, [isExcludedRoute, dismissed, paused, phase, cards.length, activeIndex]);

  if (isExcludedRoute || dismissed || cards.length === 0) {
    return null;
  }

  const current = cards[activeIndex % cards.length];

  const motionClass =
    phase === "entering"
      ? "translate-y-4 opacity-0"
      : phase === "visible"
        ? "translate-y-0 opacity-100"
        : phase === "exiting"
          ? "-translate-y-4 opacity-0"
          : "translate-y-4 opacity-0 pointer-events-none";

  return (
    <aside
      aria-live="polite"
      aria-atomic="true"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="fixed bottom-4 left-4 z-40 w-[calc(100vw-2rem)] max-w-xs sm:bottom-5 sm:left-5 sm:w-80"
    >
      <div
        className={`relative rounded-2xl border p-3.5 shadow-xl backdrop-blur-md transition-all duration-300 ease-out motion-reduce:transition-none ${motionClass} ${
          current.kind === "approval"
            ? "border-emerald-500/40 bg-card/95 text-card-foreground ring-1 ring-emerald-500/20"
            : "border-border bg-card/95 text-card-foreground"
        }`}
      >
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={t(FLOATING_COPY.dismissLabel, activeLang)}
          className="absolute right-2.5 top-2.5 rounded-lg px-1.5 py-0.5 text-xs font-semibold text-foreground/50 transition hover:bg-foreground/10 hover:text-foreground"
        >
          ×
        </button>

        {current.kind === "approval" ? (
          <div className="pr-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <span>🎉</span>
              <span>{t(FLOATING_COPY.approvalBadge, activeLang)}</span>
            </div>
            <p className="mt-2 text-xs font-extrabold tracking-tight text-foreground">
              {t(FLOATING_COPY.congratulations, activeLang)}
            </p>
            <p className="mt-0.5 text-sm font-extrabold text-foreground">
              {current.fullName}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              {t(FLOATING_COPY.qualifiedForPrefix, activeLang)}{" "}
              {formatETB(current.loanAmount, 0)}{" "}
              {t(FLOATING_COPY.qualifiedForSuffix, activeLang)}
            </p>
          </div>
        ) : (
          <div className="pr-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-bold text-primary">
              <span aria-hidden="true">“</span>
              <span>{t(FLOATING_COPY.testimonialBadge, activeLang)}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-foreground/85">
              “{t(current.quote, activeLang)}”
            </p>
            <p className="mt-2 text-xs font-bold text-foreground">
              — {t(current.name, activeLang)}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}