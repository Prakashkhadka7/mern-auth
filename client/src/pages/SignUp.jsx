import { Suspense, lazy, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "@/components/AuthLayout";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { notify } from "@/lib/notify";
import { request } from "@/lib/request";

const OAuth = lazy(() => import("../components/OAuth"));

export default function SignUp() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { state } = useLocation();

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await request("/api/auth/signup", { method: "POST", body: form });
      notify.success("Account created", "Sign in with your new password to continue.");
      navigate("/sign-in", { state: { ...state, email: form.email, username: form.username } });
    } catch (err) {
      const message = err.message === "User already exists"
        ? "That username or email is already taken. Try another, or sign in instead."
        : err.message;
      setError(message);
      notify.error("Account not created", message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      intro="Your pass fills in as you type."
      pass={{ name: form.username, email: form.email, seed: form.email }}
      caption="Each email address draws its own seal. This one is yours."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field id="username" label="Username" autoComplete="username" required maxLength={40} value={form.username} onChange={handleChange} />
        <Field id="email" label="Email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} />
        <Field id="password" label="Password" type="password" autoComplete="new-password" required minLength={8} hint="Use at least 8 characters." value={form.password} onChange={handleChange} />
        {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
        <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? "Creating account…" : "Create account"}</Button>
      </form>
      <div className="mt-3">
        <Suspense fallback={<div className="h-12" />}><OAuth /></Suspense>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/sign-in" state={state} className="font-semibold text-primary underline underline-offset-4">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
