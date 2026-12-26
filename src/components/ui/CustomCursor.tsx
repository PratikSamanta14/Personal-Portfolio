import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Crosshair } from "lucide-react";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

type CursorVariant = "default" | "interactive" | "core" | "hidden";

export function CustomCursor() {
  const { isMounted, isFinePointer, prefersReducedMotion } =
    useDeviceCapabilities();
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [action, setAction] = useState("");
  const [pressed, setPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 360, damping: 32, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 360, damping: 32, mass: 0.4 });

  const enabled = isMounted && isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("custom-cursor-active");
      return;
    }

    document.body.classList.add("custom-cursor-active");

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        setVariant("hidden");
        setAction("");
      } else if (target.closest("[data-cursor='core']")) {
        setVariant("core");
        setAction("CORE // ACTIVE");
      } else if (
        target.closest("a, button, [role='button'], [data-cursor='interactive']")
      ) {
        setVariant("interactive");
        setAction(
          target.closest("a") ? "OPEN // LINK" : "RUN // ACTION"
        );
      } else {
        setVariant("default");
        setAction("");
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  const isHidden = !visible || variant === "hidden";
  const ringSize =
    variant === "core" ? 54 : variant === "interactive" ? 46 : 26;

  return (
    <>
      <motion.div
        aria-hidden="true"
        data-custom-cursor="ring"
        className="pointer-events-none fixed top-0 left-0 z-[90] rounded-full border border-lime-300/60"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: pressed ? 0.84 : 1,
          borderRadius: variant === "interactive" ? 13 : "50%",
          opacity: isHidden ? 0 : 1,
          backgroundColor:
            variant === "interactive"
              ? "rgba(163, 230, 53, 0.12)"
              : "rgba(163, 230, 53, 0)",
          borderColor:
            variant === "interactive"
              ? "rgba(217, 249, 157, 0.95)"
              : "rgba(163, 230, 53, 0.6)",
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      >
        {variant === "interactive" && (
          <span className="absolute inset-[5px] rounded-[8px] border border-dashed border-lime-200/45" />
        )}
      </motion.div>

      <motion.div
        aria-hidden="true"
        data-custom-cursor="reticle"
        className="pointer-events-none fixed top-0 left-0 z-[91] flex h-[66px] w-[66px] items-center justify-center"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isHidden || variant === "default" ? 0 : 1,
          scale: pressed ? 0.9 : 1,
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      >
        <motion.div
          className="absolute inset-0 rounded-full border border-dashed border-lime-300/55"
          animate={{ rotate: variant === "interactive" ? 360 : 0 }}
          transition={
            variant === "interactive"
              ? { duration: 5, repeat: Infinity, ease: "linear" }
              : { duration: 0.2 }
          }
        />
        <Crosshair
          className={`h-4 w-4 ${
            variant === "core" ? "text-lime-100" : "text-lime-300"
          }`}
          strokeWidth={1.5}
        />
        {action && (
          <span className="absolute left-full ml-1.5 whitespace-nowrap rounded border border-lime-300/35 bg-[#050807]/90 px-1.5 py-1 font-mono text-[8px] tracking-[0.12em] text-lime-100 shadow-[0_0_14px_rgba(163,230,53,0.18)]">
            {action}
          </span>
        )}
      </motion.div>

      <motion.div
        aria-hidden="true"
        data-custom-cursor="dot"
        className="pointer-events-none fixed top-0 left-0 z-[91] h-1.5 w-1.5 rounded-full bg-lime-300"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: pressed ? 1.5 : variant === "interactive" ? 0.6 : 1,
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  );
}
