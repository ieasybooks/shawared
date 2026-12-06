import { useFocusEffect } from "expo-router";
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { BackHandler, Platform } from "react-native";
import { useListening } from "../listening/state";
import { limitFor, shapeFor, toggle as toggled, type Shape } from "./selection";

type ShareValue = {
  /** The abyat picked for the image, in poem order; null while the reader isn't picking. */
  picked: readonly number[] | null;
  /** How many the image holds, and whether it holds them. */
  limit: number;
  full: boolean;
  shape: Shape;
  /** Starts picking; with `n`, picks it too, also when picking has started already. */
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
  const [picked, setPicked] = useState<readonly number[] | null>(null);
  const [showing, setShowing] = useState(false);
  const limit = limitFor(trOn);
  const start = useCallback(
    (n?: number) => setPicked((p) => (n === undefined ? (p ?? []) : p?.includes(n) ? p : toggled(p ?? [], n, limit))),
    [limit],
  );
  const toggle = useCallback((n: number) => setPicked((p) => (p ? toggled(p, n, limit) : p)), [limit]);
  const stop = useCallback(() => {
    setShowing(false);
    setPicked(null);
  }, []);
  // Turning the translation on makes room for fewer.
  useEffect(() => setPicked((p) => (p && p.length > limit ? p.slice(0, limit) : p)), [limit]);
  // While picking, and while the poem's page is in front, Escape on the web and back on Android
  // stop it. The image, a question or a menu over the page takes them first (components/ui/escape.ts).
  const picking = picked !== null;
  useFocusEffect(
    useCallback(() => {
      if (!picking || showing) return;
      if (Platform.OS === "android") {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => (stop(), true));
        return () => sub.remove();
      }
      if (Platform.OS !== "web") return;
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && stop();
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [picking, showing, stop]),
  );
  const value = useMemo<ShareValue>(
    () => ({
      picked,
      limit,
      full: (picked?.length ?? 0) >= limit,
      shape: shapeFor(picked?.length ?? 0, trOn),
      start,
      toggle,
      stop,
      showing,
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
