import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { closeDialog, dismissToast, getSnapshot, subscribe } from "@/lib/notify";

const ICONS = {
  success: <CircleCheck className="text-[#8fd6c3]" />,
  error: <CircleAlert className="text-stamp" />,
  info: <Info className="text-[#8fd6c3]" />,
};

function Toast({ toast }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => dismissToast(toast.id), toast.type === "error" ? 8000 : 5000);
    return () => clearTimeout(timer);
  }, [paused, toast.id, toast.type]);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="pointer-events-auto flex w-full items-start gap-3 rounded-xl bg-pass py-3 pl-4 pr-2 text-pass-foreground shadow-xl [&_svg]:size-5"
    >
      <span className="mt-0.5 shrink-0">{ICONS[toast.type]}</span>
      <div className="min-w-0 flex-1 py-px">
        <p className="break-words font-semibold">{toast.title}</p>
        {toast.text && <p className="text-sm text-pass-foreground/80">{toast.text}</p>}
      </div>
      <button
        type="button"
        onClick={() => dismissToast(toast.id)}
        aria-label="Dismiss notification"
        className="rounded-md p-1.5 text-pass-foreground/70 hover:bg-white/10 hover:text-pass-foreground"
      >
        <X />
      </button>
    </motion.li>
  );
}

function ConfirmDialog({ dialog }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-text"
      onCancel={(e) => {
        e.preventDefault();
        closeDialog(false);
      }}
      onClick={(e) => e.target === ref.current && closeDialog(false)}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-pass/60 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95"
    >
      <div className="p-6">
        <h2 id="confirm-title" className="text-xl">{dialog.title}</h2>
        <p id="confirm-text" className="mt-2 text-muted-foreground">{dialog.text}</p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="outline" size="lg" onClick={() => closeDialog(false)}>
            {dialog.cancelText}
          </Button>
          <Button variant={dialog.destructive ? "destructive" : "default"} size="lg" onClick={() => closeDialog(true)}>
            {dialog.confirmText}
          </Button>
        </div>
      </div>
    </dialog>
  );
}

export default function Notifications() {
  const { toasts, dialog } = useSyncExternalStore(subscribe, getSnapshot);

  return (
    <>
      <ul
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2 sm:left-auto sm:right-6 sm:bottom-6 sm:w-96"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <Toast key={toast.id} toast={toast} />
          ))}
        </AnimatePresence>
      </ul>
      {dialog && <ConfirmDialog dialog={dialog} />}
    </>
  );
}
