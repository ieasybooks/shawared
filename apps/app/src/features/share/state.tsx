import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Platform } from "react-native";
import { useListening } from "../listening/state";
import { limitFor, shapeFor, toggle as toggled, type Shape } from "./selection";

type ShareValue = {
  /** The abyat picked for the image, in poem order; null while the reader isn't picking. */
  picked: number[] | null;
  /** How many the image holds. */
  limit: number;
  /** Whether each half carries its translation, as on the page. */
  translated: boolean;
  shape: Shape;
  /** Starts picking, with `n` already picked when it starts from a bayt. */
  start: (n?: number) => void;
  toggle: (n: number) => void;
  /** Stops picking and closes the image. */
  stop: () => void;
  /** Whether the image is open over the page. */
  showing: boolean;
  show: () => void;
  /** Back from the image to the picked abyat. */
  hide: () => void;
};

const Ctx = createContext<ShareValue | null>(null);

/** Sharing abyat as an image, on a poem's page: picking them, and the image made from them. */
export function ShareProvider({ children }: { children: ReactNode }) {
  const { trOn } = useListening();
  const [picked, setPicked] = useState<number[] | null>(null);
  const [showing, setShowing] = useState(false);
  const limit = limitFor(trOn);
  const start = useCallback((n?: number) => setPicked(n === undefined ? [] : [n]), []);
  const toggle = useCallback((n: number) => setPicked((p) => (p ? toggled(p, n, limit) : p)), [limit]);
  const stop = useCallback(() => {
    setShowing(false);
    setPicked(null);
  }, []);
  // On the web Escape stops picking; with the image open, it closes the image first (its Modal).
  useEffect(() => {
    if (Platform.OS !== "web" || picked === null || showing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && stop();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [picked, showing, stop]);
  const value = useMemo<ShareValue>(
    () => ({
      picked,
      limit,
      translated: trOn,
      shape: shapeFor(picked?.length ?? 0, trOn),
      start,
      toggle,
      stop,
      showing: showing && !!picked?.length,
      show: () => setShowing(true),
      hide: () => setShowing(false),
    }),
    [picked, limit, trOn, start, toggle, stop, showing],
  );
  return <Ctx value={value}>{children}</Ctx>;
}

export function useShare() {
  const v = use(Ctx);
  if (!v) throw new Error("useShare outside ShareProvider");
  return v;
}
