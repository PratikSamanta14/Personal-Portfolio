import { useEffect, useState } from "react";

interface DeviceCapabilities {
  isMounted: boolean;
  isMobile: boolean;
  isFinePointer: boolean;
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    isMounted: false,
    isMobile: false,
    isFinePointer: false,
    prefersReducedMotion: false,
    supportsWebGL: true,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const webgl = detectWebGL();

    const update = () => {
      setCaps({
        isMounted: true,
        isMobile: mobileQuery.matches,
        isFinePointer: pointerQuery.matches,
        prefersReducedMotion: motionQuery.matches,
        supportsWebGL: webgl,
      });
    };

    update();

    motionQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);
    pointerQuery.addEventListener("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
      pointerQuery.removeEventListener("change", update);
    };
  }, []);

  return caps;
}
