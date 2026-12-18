import { motion } from "framer-motion";
import Pass from "./Pass";

export default function AuthLayout({ title, intro, pass, caption, children }) {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-10 sm:px-6 md:grid-cols-2 md:py-16 lg:gap-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mx-auto w-full max-w-md"
      >
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        <p className="mb-8 mt-3 text-muted-foreground">{intro}</p>
        {children}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.12 }}
        className="hidden md:block"
      >
        <Pass {...pass} className="-rotate-3" />
        <p className="mt-12 max-w-sm text-sm text-muted-foreground">{caption}</p>
      </motion.div>
    </div>
  );
}
