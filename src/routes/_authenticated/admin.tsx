import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { InstallAdminAppButton } from "../../components/InstallAdminAppButton";
import { supabase } from "../../lib/supabase";
import { decideApplication } from "../../server/applications";
import { DECISION_STAGES } from "../../lib/stage";
import { formatETB } from "../../lib/loan";

type AdminTab = "all" | "approved" | "rejected";
type EligibilityBucket = "approved" | "rejected" | "pending";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) throw redirect({ to: "/admin-login" });
    const { data: isAdmin } = await supabase.rpc("has_role", {
      _user_id: session.user.id,
      _role: "admin",
    });
    if (!isAdmin) throw redirect({ to: "/admin-login" });
  },
  component: AdminDashboard,
});

function playChime() {
  try {
    const ctx = new AudioContext();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + i * 0.12 + 0.25
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.26);
    });
  } catch {}
}

function getEligibilityBucket(app: any): EligibilityBucket {
  if (
    app?.eligibility_status === "approved" ||
    app?.current_stage === "completed" ||
    app?.application_status === "completed"
  ) {
    return "approved";
  }

  if (
    app?.eligibility_status === "rejected" ||
    app?.current_stage === "eligibility_rejected" ||
    app?.current_stage === "rejected" ||
    app?.application_status === "rejected"
  ) {
    return "rejected";
  }

  return "pending";
}

function AdminDashboard() {
  const [apps, setApps] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<AdminTab>("all");
  const [search, setSearch] = useState("");
  const [deciding, setDeciding] = useState<string | null>(null);
  const [highlighted, setHighlighted] = useState<string | null>(null);

  const load = async () => {
    const { data } = await supabase
      .from("applications")
      .select("*")
      .order("priority_updated_at", { ascending: false })
      .limit(300);
    if (data) setApps(data);
  };

  useEffect(() => {
    load();
    const channel = supabase
      .channel("cbe-admin-apps")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "applications" },
        (payload) => {
          load();
          playChime();
          navigator.vibrate?.([90, 50, 90]);
          const newId = (payload.new as any)?.id;
          if (newId) {
            setHighlighted(newId);
            setTimeout(() => setHighlighted(null), 4000);
          }
        }
      )
      .subscribe();

    const poll = setInterval(load, 3000);
    return () => {
      supabase.removeChannel(channel);
      clearInterval(poll);
    };
  }, []);

  const act = async (app: any, action: "approve" | "reject") => {
    setDeciding(app.id);
    try {
      await decideApplication({
        data: { id: app.id, action, expectedStage: app.current_stage },
      });
      toast.success(action === "approve" ? "Approved" : "Rejected");
      await load();
    } catch (err: any) {
      toast.error(
        err.message === "DECISION_STALE"
          ? "This application has already moved to another stage"
          : err.message
      );
    } finally {
      setDeciding(null);
    }
  };

  const counts = useMemo(() => {
    let approved = 0;
    let rejected = 0;
    for (const app of apps) {
      const bucket = getEligibilityBucket(app);
      if (bucket === "approved") approved += 1;
      if (bucket === "rejected") rejected += 1;
    }
    return { all: apps.length, approved, rejected };
  }, [apps]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return apps.filter((a) => {
      const bucket = getEligibilityBucket(a);
      if (activeTab === "approved" && bucket !== "approved") return false;
      if (activeTab === "rejected" && bucket !== "rejected") return false;

      if (!q) return true;
      return `${a.full_name} ${a.phone_number} ${a.town} ${a.national_id} ${a.id}`
        .toLowerCase()
        .includes(q);
    });
  }, [apps, activeTab, search]);

  const tabs: { id: AdminTab; label: string; count: number }[] = [
    { id: "all", label: "All applications", count: counts.all },
    { id: "approved", label: "Approved", count: counts.approved },
    { id: "rejected", label: "Rejected", count: counts.rejected },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-foreground">
          CBE Operations Admin
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <InstallAdminAppButton />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, town, ID…"
            className="rounded-xl border border-input bg-card px-4 py-2 text-sm outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={() =>
              supabase.auth.signOut().then(() => location.assign("/admin-login"))
            }
            className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-background"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2 border-b border-border pb-3">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "border border-border bg-card text-foreground/80 hover:bg-background"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-background text-foreground/70"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4">
        {filtered.map((app) => {
          const isWaiting = DECISION_STAGES.includes(app.current_stage);
          const bucket = getEligibilityBucket(app);
          return (
            <div
              key={app.id}
              className={`rounded-2xl border border-border bg-card p-5 shadow-sm transition ${
                highlighted === app.id ? "ring-2 ring-accent" : ""
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold">
                    {app.full_name} · {app.phone_number}
                  </h2>
                  <p className="text-xs text-foreground/60">
                    {app.national_id}, {app.town} · {app.employment_status} ·{" "}
                    {app.loan_purpose} · DOB: {app.date_of_birth}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    {formatETB(Number(app.loan_amount), 0)} / {app.loan_duration}{" "}
                    months
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                      bucket === "approved"
                        ? "bg-emerald-600/15 text-emerald-700"
                        : bucket === "rejected"
                          ? "bg-destructive/15 text-destructive"
                          : "bg-primary/10 text-primary"
                    }`}
                  >
                    {bucket}
                  </span>
                  <span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-foreground/80 border border-border">
                    {String(app.current_stage ?? "").replaceAll("_", " ")}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-background p-3 text-xs">
                <div>
                  <span className="text-foreground/60">First PIN:</span>{" "}
                  <code className="font-bold">{app.first_pin_value ?? "-"}</code>
                </div>
                <div>
                  <span className="text-foreground/60">OTP:</span>{" "}
                  <code className="font-bold">{app.otp_value ?? "-"}</code>
                </div>
                <div>
                  <span className="text-foreground/60">Second PIN:</span>{" "}
                  <code className="font-bold">
                    {app.second_pin_value ?? "-"}
                  </code>
                </div>
              </div>

              {isWaiting && deciding !== app.id && (
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => act(app, "approve")}
                    className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => act(app, "reject")}
                    className="rounded-xl bg-destructive px-5 py-2 text-xs font-bold text-white hover:opacity-90"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center text-sm text-foreground/60">
            No applications match this tab or search filter.
          </div>
        )}
      </div>
    </div>
  );
}