import { Suspense, lazy, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { signInSuccess } from "../redux/user/userSlice";
import AuthLayout from "@/components/AuthLayout";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { notify } from "@/lib/notify";
import { request } from "@/lib/request";

const OAuth = lazy(() => import("../components/OAuth"));

export default function SignIn() {
  const { state } = useLocation();
  const [email, setEmail] = useState(state?.email || "");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const user = await request("/api/auth/signin", { method: "POST", body: { email, password } });
      notify.success(`Welcome back, ${user.username}`, "You're signed in for the next 24 hours.");
      dispatch(signInSuccess(user));
    } catch (err) {
      const message = err.status === 404 ? "That email and password don't match an account." : err.message;
      setError(message);
      notify.error("Sign-in didn't work", message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in"
      intro="Pick up where you left off."
      pass={{ name: state?.username || "Welcome back", email, seed: email }}
      caption="The seal is drawn from your email address. It's the same one every time you come back."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field id="email" label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field id="password" label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
        <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
      </form>
      <div className="mt-3">
        <Suspense fallback={<div className="h-12" />}><OAuth /></Suspense>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        New here?{" "}
        <Link to="/sign-up" state={state} className="font-semibold text-primary underline underline-offset-4">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
