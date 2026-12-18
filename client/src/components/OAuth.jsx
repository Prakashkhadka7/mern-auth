import { useState } from "react";
import { GoogleAuthProvider, signInWithPopup, getAuth } from "firebase/auth";
import { app } from "../firebase";
import { useDispatch } from "react-redux";
import { signInSuccess } from "../redux/user/userSlice";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { notify } from "@/lib/notify";
import { request } from "@/lib/request";

const CANCELLED = ["auth/popup-closed-by-user", "auth/cancelled-popup-request"];

function explain(error) {
  if (error.code === "auth/popup-blocked") return "Your browser blocked the Google window. Allow pop-ups for this site and try again.";
  if (error.code?.startsWith("auth/")) return "Google sign-in isn't available right now. Use your email and password instead.";
  return error.message;
}

export default function OAuth() {
  const [busy, setBusy] = useState(false);
  const dispatch = useDispatch();

  const handleGoogleClick = async () => {
    setBusy(true);
    try {
      const { user } = await signInWithPopup(getAuth(app), new GoogleAuthProvider());
      const data = await request("/api/auth/google", {
        method: "POST",
        body: { idToken: await user.getIdToken() },
      });
      notify.success(`Welcome, ${data.username}`, "You're signed in with Google.");
      dispatch(signInSuccess(data));
    } catch (error) {
      if (!CANCELLED.includes(error.code)) notify.error("Google sign-in didn't work", explain(error));
      setBusy(false);
    }
  };

  return (
    <Button type="button" variant="outline" size="lg" onClick={handleGoogleClick} disabled={busy} className="w-full [&_svg]:size-5">
      <FcGoogle /> {busy ? "Waiting for Google…" : "Continue with Google"}
    </Button>
  );
}
