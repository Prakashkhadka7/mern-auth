import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Mirrors server/controllers/auth.controller.js and server/utils/verifyUser.js.
const STEPS = [
  {
    title: "They enter an email and password",
    text: "The browser sends them once, to your own API.",
    code: `POST /api/auth/signin

{
  "email": "ada@company.com",
  "password": "••••••••••••"
}`,
  },
  {
    title: "The password is checked against a hash",
    text: "The database holds a bcrypt hash, never the password itself.",
    code: `stored   $2a$10$N9qo8uLOickgx2ZM…
typed    ••••••••••••

bcrypt.compareSync(typed, stored)
→ true`,
  },
  {
    title: "A session is issued",
    text: "The signed token sits in a cookie that page scripts can't read.",
    code: `200 OK
Set-Cookie: access_token=eyJhbGciOi…;
            HttpOnly;
            Expires=(24 hours from now)`,
  },
  {
    title: "Every change is checked again",
    text: "The API compares the session's owner with the account being changed.",
    code: `POST /api/user/update/:id

session owner ≠ :id
→ 401 "You can update only
       your account!"`,
  },
];

export default function SignInTrace() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid overflow-hidden rounded-2xl border bg-card md:grid-cols-2">
      <ol className="divide-y">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`relative flex w-full gap-4 p-5 text-left transition-colors focus-visible:ring-inset focus-visible:ring-offset-0 sm:px-7 ${i === active ? "bg-secondary" : "hover:bg-secondary/50"}`}
            >
              <span className={`font-mono leading-6 ${i === active ? "text-primary" : "text-muted-foreground"}`}>{i + 1}</span>
              <span>
                <span className="block font-semibold">{step.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{step.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="flex min-h-64 items-center bg-pass p-6 text-pass-foreground sm:p-9">
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={active}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.08 } }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-full whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed sm:text-sm"
          >
            {STEPS[active].code}
          </motion.pre>
        </AnimatePresence>
      </div>
    </div>
  );
}
