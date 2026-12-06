import { useEffect } from "react";
import { Platform } from "react-native";

/**
 * On the web, Escape closes what's over the page at once: React Native Web's Modal hears it only
 * once it has faded in. It's caught on its way down, because React Native Web's TextInput keeps
 * keys from bubbling up from a field, and it goes no further, so what lies beneath (the share
 * picking) keeps its own Escape.
 */
export function useEscape(open: boolean, close: () => void) {
  useEffect(() => {
    if (Platform.OS !== "web" || !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      close();
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [open, close]);
}
