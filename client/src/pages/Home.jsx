import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Pass from "@/components/Pass";
import Seal from "@/components/Seal";
import SignInTrace from "@/components/SignInTrace";

const ANSWERS = [
  ["Can your staff read my password?", "No. It's hashed with bcrypt before it's saved, so the original is never stored."],
  ["What if someone forgets to sign out?", "The session cookie expires by itself: after 24 hours with email, or one hour with Google."],
  ["Could another user change my details?", "No. Updates and deletions go through only when the session belongs to that account."],
  ["Can people leave when they want to?", "Yes. Anyone can delete their own account from their profile, without asking support."],
];

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Home() {
  const { currentUser } = useSelector((state) => state.user);
  const [name, setName] = useState("");
  const shownName = name || "Ada Lovelace";

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-12 sm:px-6 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:pb-28">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.09 }}>
          <motion.h1 variants={rise} className="text-[2.6rem] leading-[1.04] sm:text-6xl">
            {currentUser ? <>Good to see you, <span className="break-words text-primary">{currentUser.username}</span></> : "Every account deserves its own seal"}
          </motion.h1>
          <motion.p variants={rise} className="mt-6 max-w-md text-lg text-muted-foreground">
            {currentUser
              ? "Your pass is ready. Update your details, change your photo or manage your account from your profile."
              : "Sign-in with email or Google, protected sessions, and profiles people control themselves."}
          </motion.p>
          <motion.div variants={rise} className="mt-8 flex flex-wrap gap-3">
            {currentUser ? (
              <Button asChild size="lg"><Link to="/profile">Open your profile</Link></Button>
            ) : (
              <>
                <Button asChild size="lg"><Link to="/sign-up">Create account</Link></Button>
                <Button asChild size="lg" variant="outline"><a href="#how">See how it works</a></Button>
              </>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 16, delay: 0.15 }}
        >
          {currentUser ? (
            <Pass name={currentUser.username} email={currentUser.email} seed={currentUser.email} />
          ) : (
            <>
              <Pass name={shownName} seed={shownName} detailLabel="Status" detail="Sample pass" />
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                <label htmlFor="demo-name" className="font-semibold">Try a name</label>
                <input
                  id="demo-name"
                  value={name}
                  maxLength={32}
                  autoComplete="off"
                  placeholder="Ada Lovelace"
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 min-w-0 flex-1 basis-48 rounded-lg border border-input bg-card px-3.5 placeholder:text-muted-foreground"
                />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">The seal redraws with every letter. The name stays in your browser.</p>
            </>
          )}
        </motion.div>
      </section>

      <section id="how" className="scroll-mt-16 border-t bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl sm:text-4xl">Follow one sign-in</h2>
          <p className="mb-10 mt-3 max-w-xl text-muted-foreground">Four things happen between the button and the profile page. Select a step to see what is sent.</p>
          <SignInTrace />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <h2 className="text-3xl sm:text-4xl">What your customers will ask</h2>
        <dl className="divide-y border-y">
          {ANSWERS.map(([question, answer]) => (
            <div key={question} className="grid gap-2 py-6 sm:grid-cols-2 sm:gap-8">
              <dt className="font-semibold">{question}</dt>
              <dd className="text-muted-foreground">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      {!currentUser && (
        <section className="relative overflow-hidden bg-pass text-pass-foreground">
          <Seal seed={shownName} className="absolute -right-40 top-1/2 w-[38rem] -translate-y-1/2 opacity-25 sm:-right-16 sm:opacity-100" />
          <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
            <h2 className="max-w-md text-4xl sm:text-5xl">Get your own pass</h2>
            <p className="mb-8 mt-4 max-w-sm text-pass-foreground/80">All it takes is a username, an email and a password.</p>
            <Button asChild size="lg" className="bg-pass-foreground text-pass hover:bg-white"><Link to="/sign-up">Create account</Link></Button>
          </div>
        </section>
      )}
    </>
  );
}
