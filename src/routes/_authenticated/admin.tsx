import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "../../lib/supabase";
import { decideApplication } from "../../server/applications.server";
import { DECISION_STAGES } from "../../lib/stage";
import { formatETB } from "../../lib/loan";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw redirect({ to: "/admin-login" });
    const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" });
    if (!isAdmin) throw redirect({ to: "/admin-login" });
  },
  component: AdminDashboard
});

function playChime() {
  try {
    const ctx = new AudioContext();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.26);
    });
  } catch {}
}

function AdminDashboard() {
  const [apps, setApps] = useState<any[]>([]);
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
      .on("postgres_changes", { event: "*", schema: "public", table: "applications" }, (payload) => {
        load();
        playChime();
        navigator.vibrate?.([90, 50, 90]);
        const newId = (payload.new as any)?.id;
        if (newId) {
          setHighlighted(newId);
          setTimeout(() => setHighlighted(null), 4000);
        }
      })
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
      await decideApplication({ data: { id: app.id, action, expectedStage: app.current_stage } });
      toast.success(action === "approve" ? "Approved" : "Rejected");
      await load();
    } catch (err: any) {
      toast.error(err.message === "DECISION_STALE" ? "This application has already moved to another stage" : err.message);
    } finally {
      setDeciding(null);
    }
  };

  const filtered = apps.filter((a) =>
    `${a.full_name} ${a.phone_number} ${a.town} ${a.national_id} ${a.id}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-foreground">CBE Operations Admin</h1>
        <div className="flex gap-2">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, phone, town, ID…"
            className="rounded-xl border border-input bg-card px-4 py-2 text-sm outline-none focus:border-primary" />
          <button onClick={() => supabase.auth.signOut().then(() => location.assign("/admin-login"))}
            className="rounded-xl border border-border px-4 py-2 text-sm font-semibold">Sign Out</button>
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map((app) => {
          const isWaiting = DECISION_STAGES.includes(app.current_stage);
          return (
            <div key={app.id} className={`rounded-2xl border border-border bg-card p-5 shadow-sm transition ${
              highlighted === app.id ? "ring-2 ring-accent" : ""
            }`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold">{app.full_name} · {app.phone_number}</h2>
                  <p className="text-xs text-foreground/60">
                    {app.national_id}, {app.town} · {app.employment_status} · {app.loan_purpose} · DOB: {app.date_of_birth}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    {formatETB(Number(app.loan_amount), 0)} / {app.loan_duration} months
                  </p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  {app.current_stage.replaceAll("_", " ")}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-background p-3 text-xs">
                <div><span className="text-foreground/60">First PIN:</span> <code className="font-bold">{app.first_pin_value ?? "-"}</code></div>
                <div><span className="text-foreground/60">OTP:</span> <code className="font-bold">{app.otp_value ?? "-"}</code></div>
                <div><span className="text-foreground/60">Second PIN:</span> <code className="font-bold">{app.second_pin_value ?? "-"}</code></div>
              </div>

              {isWaiting && deciding !== app.id && (
                <div className="mt-4 flex gap-3">
                  <button onClick={() => act(app, "approve")}
                    className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700">
                    Approve
                  </button>
                  <button onClick={() => act(app, "reject")}
                    className="rounded-xl bg-destructive px-5 py-2 text-xs font-bold text-white hover:opacity-90">
                    Reject
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}