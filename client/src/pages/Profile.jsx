import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { deleteUserSuccess, signOut, updateUserSuccess } from "../redux/user/userSlice";
import Avatar from "@/components/Avatar";
import Field from "@/components/Field";
import Pass from "@/components/Pass";
import { Button } from "@/components/ui/button";
import { useSignOut } from "@/hooks/useSignOut";
import { confirmAction, notify } from "@/lib/notify";
import { request } from "@/lib/request";

const apiUrl = import.meta.env.VITE_API_URL || "";
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

const formatDate = (value) =>
  new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });

export default function Profile() {
  const { currentUser } = useSelector((state) => state.user);
  const [username, setUsername] = useState(currentUser.username);
  const [email, setEmail] = useState(currentUser.email);
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState(currentUser.profilePicture);
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  const dispatch = useDispatch();
  const handleSignOut = useSignOut();

  // Send only what changed, so an untouched password is never overwritten.
  const changes = {};
  if (username !== currentUser.username) changes.username = username;
  if (email !== currentUser.email) changes.email = email;
  if (photo !== currentUser.profilePicture) changes.profilePicture = photo;
  if (password) changes.password = password;
  const hasChanges = Object.keys(changes).length > 0;

  const handleFailure = (title, error) => {
    if (error.status === 401 || error.status === 403) {
      notify.info("Your session has ended", "Sign in again to carry on.");
      dispatch(signOut());
      return;
    }
    const taken = error.message.includes("E11000");
    notify.error(title, taken ? "That username or email is already taken." : error.message);
  };

  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return notify.error("That file isn't an image", "Choose a JPG, PNG or WebP.");
    if (file.size > MAX_PHOTO_BYTES) return notify.error("That photo is too large", "Choose one under 4 MB.");

    setUploading(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const { imageUrl } = await request(`${apiUrl}/api/images/upload`, { method: "POST", body });
      setPhoto(imageUrl);
      notify.info("Photo uploaded", "Save changes to use it on your profile.");
    } catch {
      notify.error("Photo not uploaded", "Try again, or choose a different image.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const user = await request(`/api/user/update/${currentUser._id}`, { method: "POST", body: changes });
      dispatch(updateUserSuccess(user));
      setPassword("");
      notify.success("Changes saved");
    } catch (error) {
      handleFailure("Changes not saved", error);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = await confirmAction({
      title: "Delete your account?",
      text: `This permanently removes the account for ${currentUser.email}. It can't be undone.`,
      confirmText: "Delete account",
      cancelText: "Keep account",
      destructive: true,
    });
    if (!confirmed) return;
    try {
      await request(`/api/user/delete/${currentUser._id}`, { method: "DELETE" });
      dispatch(deleteUserSuccess());
      notify.success("Account deleted", "Your account has been removed.");
    } catch (error) {
      handleFailure("Account not deleted", error);
    }
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="lg:sticky lg:top-28 lg:self-start">
        <Pass name={username} email={email} seed={email} />
        <dl className="mt-8 divide-y border-y text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-muted-foreground">Member since</dt>
            <dd className="font-semibold">{currentUser.createdAt ? formatDate(currentUser.createdAt) : "Unknown"}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-muted-foreground">Last updated</dt>
            <dd className="font-semibold">{currentUser.updatedAt ? formatDate(currentUser.updatedAt) : "Unknown"}</dd>
          </div>
        </dl>
      </motion.div>

      <div>
        <h1 className="text-3xl sm:text-4xl">Your profile</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="flex items-center gap-5">
            <Avatar src={photo} name={username} className="size-20 text-2xl" />
            <div>
              <Button type="button" variant="outline" disabled={uploading} onClick={() => fileRef.current.click()}>
                <Camera /> {uploading ? "Uploading…" : "Change photo"}
              </Button>
              <p className="mt-2 text-sm text-muted-foreground">JPG, PNG or WebP, up to 4 MB.</p>
            </div>
            <input ref={fileRef} type="file" accept="image/*" aria-label="Profile photo" className="hidden" onChange={handlePhoto} />
          </div>
          <Field id="username" label="Username" autoComplete="username" required maxLength={40} value={username} onChange={(e) => setUsername(e.target.value)} />
          <Field id="email" label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <Field id="password" label="New password" type="password" autoComplete="new-password" minLength={8} hint="Leave blank to keep your current password." value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button type="submit" size="lg" disabled={!hasChanges || busy || uploading}>{busy ? "Saving…" : "Save changes"}</Button>
        </form>

        <section className="mt-14 divide-y border-y">
          <div className="flex flex-wrap items-center justify-between gap-4 py-5">
            <div>
              <h2 className="text-lg">Sign out</h2>
              <p className="text-sm text-muted-foreground">Ends your session on this device.</p>
            </div>
            <Button variant="outline" onClick={handleSignOut}>Sign out</Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 py-5">
            <div>
              <h2 className="text-lg">Delete account</h2>
              <p className="text-sm text-muted-foreground">Permanently removes your account record.</p>
            </div>
            <Button variant="outline" className="border-destructive/50 text-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={handleDelete}>Delete account</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
