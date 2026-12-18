import { useDispatch } from "react-redux";
import { signOut } from "@/redux/user/userSlice";
import { confirmAction, notify } from "@/lib/notify";
import { request } from "@/lib/request";

export function useSignOut() {
  const dispatch = useDispatch();

  return async () => {
    const confirmed = await confirmAction({
      title: "Sign out?",
      text: "You'll need to sign in again to open your profile on this device.",
      confirmText: "Sign out",
      cancelText: "Stay signed in",
    });
    if (!confirmed) return;
    try {
      await request("/api/auth/signout");
      dispatch(signOut());
      notify.success("Signed out", "Your session on this device has ended.");
    } catch (error) {
      notify.error("You're still signed in", error.message);
    }
  };
}
