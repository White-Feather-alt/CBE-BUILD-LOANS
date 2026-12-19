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
const VISIBLE_MS = 5000;
const EXIT_MS = 350;
const GAP_MS = 3000;
const POLL_MS = 45_000;

function StarRating({ rating }: { rating: 4 | 5 }) {
  return (
    <div
      className="flex items-center gap-0.5 text-[11px] leading-none text-amber-300"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, idx) => (
        <span key={idx} className={idx < rating ? "opacity-100" : "opacity-30"}>
          ★
        </span>
      ))}
    </div>
  );
}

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
      timeoutId = window.setTimeout(() => setPhase("exiting"), VISIBLE_MS);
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
      ? "translate-y-4 opacity-0 pointer-events-none"
      : phase === "visible"
        ? "translate-y-0 opacity-100"
        : phase === "exiting"
          ? "-translate-y-4 opacity-0 pointer-events-none"
          : "translate-y-3 opacity-0 pointer-events-none";

  const surfaceClass =
    current.kind === "approval"
      ? "border-fuchsia-300/40 bg-gradient-to-br from-purple-900/85 via-violet-950/85 to-indigo-950/85 text-white ring-1 ring-purple-300/30 shadow-[0_14px_36px_rgba(76,29,149,0.45)]"
      : "border-purple-300/30 bg-gradient-to-br from-violet-950/80 via-purple-900/75 to-slate-950/85 text-white ring-1 ring-white/15 shadow-[0_12px_32px_rgba(59,7,100,0.38)]";

  return (
    <aside
      aria-live="polite"
      aria-atomic="true"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="fixed bottom-12 left-4 z-40 w-[calc(100vw-2rem)] max-w-[272px] sm:bottom-14 sm:left-5 sm:w-[292px]"
    >
      <div
        className={`relative rounded-2xl border p-3 backdrop-blur-xl transition-all duration-300 ease-out motion-reduce:transition-none ${motionClass} ${surfaceClass}`}
      >
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={t(FLOATING_COPY.dismissLabel, activeLang)}
          className="absolute right-2 top-2 rounded-md px-1.5 py-0.5 text-xs font-semibold text-purple-100/70 transition hover:bg-white/10 hover:text-white"
        >
          ×
        </button>

        {current.kind === "approval" ? (
          <div className="pr-5">
            <StarRating rating={current.rating} />
            <p className="mt-1.5 text-[11px] font-extrabold tracking-tight text-purple-100">
              {t(FLOATING_COPY.congratulations, activeLang)}
            </p>
            <p className="mt-0.5 text-[13px] font-extrabold text-white">
              {current.fullName}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-purple-200">
              {t(FLOATING_COPY.qualifiedForPrefix, activeLang)}{" "}
              {formatETB(current.loanAmount, 0)}{" "}
              {t(FLOATING_COPY.qualifiedForSuffix, activeLang)}
            </p>
          </div>
        ) : (
          <div className="pr-5">
            <StarRating rating={current.rating} />
            <p className="mt-1.5 text-[11.5px] leading-snug text-purple-50/95">
              “{t(current.quote, activeLang)}”
            </p>
            <p className="mt-1.5 text-[11px] font-bold text-purple-200">
              — {t(current.name, activeLang)}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}