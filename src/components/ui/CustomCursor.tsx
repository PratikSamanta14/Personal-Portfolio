import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

type CursorVariant = "default" | "interactive" | "core" | "hidden";

export function CustomCursor() {
  const { isMounted, isFinePointer, prefersReducedMotion } =
    useDeviceCapabilities();
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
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
      } else if (target.closest("[data-cursor='core']")) {
        setVariant("core");
      } else if (
        target.closest("a, button, [role='button'], [data-cursor='interactive']")
      ) {
        setVariant("interactive");
      } else {
        setVariant("default");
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
    variant === "core" ? 52 : variant === "interactive" ? 40 : 26;

  return (
    <>
      <motion.div
        aria-hidden="true"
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
          opacity: isHidden ? 0 : 1,
          backgroundColor:
            variant === "interactive"
              ? "rgba(163, 230, 53, 0.08)"
              : "rgba(163, 230, 53, 0)",
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      />

      <motion.div
        aria-hidden="true"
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
