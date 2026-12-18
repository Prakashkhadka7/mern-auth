import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Seal from "./Seal";
import { hashText } from "@/lib/seal";
import { cn } from "@/lib/utils";

const MRZ_LENGTH = 34;

function mrz(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "<")
    .slice(0, MRZ_LENGTH)
    .padEnd(MRZ_LENGTH, "<");
}

export default function Pass({ name, email, seed, detailLabel = "Email", detail = email, className }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 18 });
  const sheenX = useMotionValue(70);
  const sheenY = useMotionValue(0);
  const sheen = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(190,240,225,0.2), transparent 55%)`;
  const code = hashText(seed).toString(16).toUpperCase().padStart(8, "0");

  const handleMove = (e) => {
    if (reduced || e.pointerType === "touch") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    rotateX.set((0.5 - y) * 9);
    rotateY.set((x - 0.5) * 11);
    sheenX.set(x * 100);
    sheenY.set(y * 100);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className={cn("[perspective:1100px]", className)} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <motion.div
        style={{ rotateX, rotateY }}
        className="pass relative overflow-hidden rounded-2xl bg-pass text-pass-foreground shadow-[0_30px_60px_-24px_hsl(var(--pass)/0.65)]"
      >
        <Seal seed={seed} className="pass-seal absolute -right-[16%] -top-[22%] w-[78%]" />
        <motion.div aria-hidden="true" className="absolute inset-0" style={{ background: sheen }} />
        <div className="relative flex h-full flex-col justify-between p-[6cqw]">
          <p className="pass-small font-semibold">Auth App</p>
          <div className="max-w-[68%]">
            <p className="pass-name line-clamp-2 break-words">{name || "Your name"}</p>
            <p className="pass-small mt-[2cqw] text-pass-foreground/75">{detailLabel}</p>
            <p className="pass-small truncate">{detail || "you@company.com"}</p>
          </div>
          <div aria-hidden="true" className="pass-mrz text-pass-foreground/85">
            {mrz(`ID<AUTHAPP<<${name || ""}`)}
            {"\n"}
            {mrz(`${code}<${email || ""}`)}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
