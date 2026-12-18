import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "../lib/supabase";

export const Route = createFileRoute("/admin-login")({ component: AdminLoginPage });

function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const { data: isAdmin } = await supabase.rpc("has_role", {
        _user_id: data.user.id,
        _role: "admin"
      });
      if (!isAdmin) {
        await supabase.auth.signOut();
        throw new Error("Account does not have admin privileges");
      }
      navigate({ to: "/_authenticated/admin" });
    } catch (err: any) {
      toast.error(err.message || "Sign-in failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <img src="/cbe-loans-logo.jpg" alt="CBE Admin" className="mx-auto mb-3 h-12 w-12 rounded-xl object-cover" />
        <h1 className="text-center text-xl font-bold">Operations Sign In</h1>
        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold">Email</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-input px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Password</label>
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-input px-3.5 py-2.5 text-sm outline-none focus:border-primary" />
          </div>
          <button disabled={loading} type="submit"
            className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground disabled:opacity-60">
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}