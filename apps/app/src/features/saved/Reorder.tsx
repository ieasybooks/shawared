import { space } from "@shawared/design";
import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AccessibilityInfo, Animated, PanResponder, Platform, StyleSheet, View, type HostInstance, type ViewStyle } from "react-native";
import { Icon } from "../../components/ui/Icon";
import { t } from "../../lib/i18n";
import { ease } from "../../lib/motion";
import { useSettings } from "../../lib/settings";
import { useListScroll } from "../library/Page";

const web = Platform.OS === "web";
const native = !web;
/** Within this far of the list's top or bottom, a dragged row scrolls the list. */
const EDGE = 64;
/** Pixels a frame, at the very edge. */
const SPEED = 14;
const SETTLE = { duration: 180, easing: ease, useNativeDriver: native };

type Drag = {
  key: string;
  order: string[];
  ys: number[];
  hs: number[];
  from: number;
  to: number;
  /** The finger's travel, and where it is in the window. */
  travel: number;
  y: number;
  /** The list's scroll when the drag began, and now. */
  start: number;
  offset: number;
  bounds: { top: number; bottom: number } | null;
  frame: number;
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const sum = (hs: number[], from: number, to: number) => hs.slice(from, to).reduce((a, b) => a + b, 0);

/**
 * Rows the reader puts in order: dragged by the grip at their start, which also moves them a
 * step at a time with the arrow keys (the web) or a screen reader's actions (the apps). The rows
 * make room as one passes, and the list scrolls when it is dragged to its edge. `onMove` puts
 * `key` where `to` is; the rows settle once `items` comes back in the new order.
 */
export function ReorderList<T>({
  items,
  keyOf,
  labelOf,
  onMove,
  renderRow,
}: {
  items: readonly T[];
  keyOf: (item: T) => string;
  /** What the row is called, for its grip's label. */
  labelOf: (item: T) => string;
  onMove: (key: string, to: string) => void;
  /** What follows the grip: the row's texts and its own buttons. */
  renderRow: (item: T, index: number) => ReactNode;
}) {
  const { palette, lang } = useSettings();
  const scroll = useListScroll();
  const [lifted, setLifted] = useState<string | null>(null);
  const layouts = useRef(new Map<string, { y: number; h: number }>()).current;
  const shifts = useRef(new Map<string, Animated.Value>()).current;
  const grips = useRef(new Map<string, HostInstance>()).current;
  const drag = useRef<Drag | null>(null);
  const refocus = useRef<string | null>(null);
  const latest = useRef({ items, keyOf, labelOf, onMove, lang, scroll });
  latest.current = { items, keyOf, labelOf, onMove, lang, scroll };

  const shift = (key: string) => {
    let v = shifts.get(key);
    if (!v) shifts.set(key, (v = new Animated.Value(0)));
    return v;
  };

  // The new order is drawn: rows stand where they are, unshifted, and the moved one is set down.
  const order = items.map(keyOf).join("\n");
  useLayoutEffect(() => {
    if (drag.current) return;
    for (const v of shifts.values()) v.setValue(0);
    setLifted(null);
    const key = refocus.current;
    refocus.current = null;
    if (key && web) grips.get(key)?.focus();
  }, [order, shifts, grips]);

  const controls = useMemo(() => {
    const announce = (key: string) => {
      const { items: now, keyOf: k, labelOf: label, lang: l } = latest.current;
      const keys = now.map(k);
      const item = now[keys.indexOf(key)];
      if (item !== undefined)
        AccessibilityInfo.announceForAccessibility(t(l, "movedTo", { title: label(item), n: keys.indexOf(key) + 1, count: keys.length }));
    };

    /** Moves the rows aside to make room at `d.to`, and the dragged row with the finger. */
    const place = (d: Drag) => {
      const last = d.order.length - 1;
      const h = d.hs[d.from]!;
      const min = -d.ys[d.from]!;
      const max = d.ys[last]! + d.hs[last]! - (d.ys[d.from]! + h);
      const dy = clamp(d.travel + d.offset - d.start, min, max);
      shift(d.key).setValue(dy);
      const centre = d.ys[d.from]! + dy + h / 2;
      let to = d.from;
      d.order.forEach((_, i) => {
        const mid = d.ys[i]! + d.hs[i]! / 2;
        // Reaching a row's middle passes it, so a row held against either end takes that place.
        if (i > d.from && centre >= mid) to = Math.max(to, i);
        if (i < d.from && centre <= mid) to = Math.min(to, i);
      });
      if (to === d.to) return;
      d.to = to;
      d.order.forEach((key, i) => {
        if (i === d.from) return;
        const toValue = d.from < to && i > d.from && i <= to ? -h : d.from > to && i >= to && i < d.from ? h : 0;
        Animated.timing(shift(key), { toValue, ...SETTLE }).start();
      });
    };

    const tick = () => {
      const d = drag.current;
      const list = latest.current.scroll;
      if (!d) return;
      if (d.bounds && list) {
        const near = d.y - d.bounds.top < EDGE ? -(1 - (d.y - d.bounds.top) / EDGE) : d.bounds.bottom - d.y < EDGE ? 1 - (d.bounds.bottom - d.y) / EDGE : 0;
        const next = clamp(d.offset + clamp(near, -1, 1) * SPEED, 0, list.max());
        if (near && next !== d.offset) {
          d.offset = next;
          list.scrollTo(next);
          place(d);
        }
      }
      d.frame = requestAnimationFrame(tick);
    };

    const begin = (key: string, y: number) => {
      const { items: now, keyOf: k, scroll: list } = latest.current;
      const order = now.map(k);
      const at = list?.offset() ?? 0;
      const d: Drag = {
        key,
        order,
        ys: order.map((x) => layouts.get(x)?.y ?? 0),
        hs: order.map((x) => layouts.get(x)?.h ?? 0),
        from: order.indexOf(key),
        to: order.indexOf(key),
        travel: 0,
        y,
        start: at,
        offset: at,
        bounds: null,
        frame: 0,
      };
      if (d.from < 0) return;
      drag.current = d;
      setLifted(key);
      list?.hold(true);
      void list?.bounds().then((b) => {
        if (drag.current === d) d.bounds = b;
      });
      d.frame = requestAnimationFrame(tick);
    };

    const move = (travel: number, y: number) => {
      const d = drag.current;
      if (!d) return;
      d.travel = travel;
      d.y = y;
      place(d);
    };

    const end = () => {
      const d = drag.current;
      if (!d) return;
      cancelAnimationFrame(d.frame);
      latest.current.scroll?.hold(false);
      const { from, to, hs, key, order } = d;
      const toValue = from < to ? sum(hs, from + 1, to + 1) : from > to ? -sum(hs, to, from) : 0;
      // Set down in its new place, then stored; until the order comes back the rows stay as they are.
      Animated.timing(shift(key), { toValue, ...SETTLE }).start(() => {
        drag.current = null;
        if (to === from) return setLifted(null);
        latest.current.onMove(key, order[to]!);
        announce(key);
      });
    };

    /** One step up (-1) or down (1), from the keyboard or a screen reader. */
    const step = (key: string, by: -1 | 1) => {
      const { items: now, keyOf: k, onMove: moveTo } = latest.current;
      const keys = now.map(k);
      const to = keys[keys.indexOf(key) + by];
      if (!to || drag.current) return;
      refocus.current = key;
      moveTo(key, to);
      announce(key);
    };

    return { begin, move, end, step };
  }, [layouts, shifts]);

  return (
    <View style={lifted ? styles.dragging : undefined}>
      {items.map((item, index) => {
        const key = keyOf(item);
        const up = lifted === key;
        return (
          <Animated.View
            key={key}
            onLayout={(e) => layouts.set(key, { y: e.nativeEvent.layout.y, h: e.nativeEvent.layout.height })}
            style={[
              styles.row,
              { borderTopColor: index === 0 || up ? "transparent" : palette.line, transform: [{ translateY: shift(key) }] },
              up && [styles.lifted, { backgroundColor: palette.raise, boxShadow: `0 10px 24px ${palette.shadow}` }],
            ]}
          >
            <Grip
              id={key}
              label={t(lang, "moveItem", { title: labelOf(item) })}
              controls={controls}
              register={(view) => {
                if (view) grips.set(key, view);
                else grips.delete(key);
              }}
            />
            {renderRow(item, index)}
          </Animated.View>
        );
      })}
    </View>
  );
}

type Controls = {
  begin: (key: string, y: number) => void;
  move: (travel: number, y: number) => void;
  end: () => void;
  step: (key: string, by: -1 | 1) => void;
};

/** Grips with a touch or a mouse at once, so the list doesn't take the gesture for a scroll. */
function Grip({ id, label, controls, register }: { id: string; label: string; controls: Controls; register: (view: HostInstance | null) => void }) {
  const { palette, lang } = useSettings();
  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onStartShouldSetPanResponderCapture: () => true,
        onPanResponderTerminationRequest: () => false,
        onShouldBlockNativeResponder: () => true,
        onPanResponderGrant: (_, g) => controls.begin(id, g.y0),
        onPanResponderMove: (_, g) => controls.move(g.dy, g.moveY),
        onPanResponderRelease: () => controls.end(),
        onPanResponderTerminate: () => controls.end(),
      }),
    [controls, id],
  );
  return (
    <View
      ref={register}
      accessible
      accessibilityLabel={label}
      accessibilityActions={[
        { name: "moveUp", label: t(lang, "moveUp") },
        { name: "moveDown", label: t(lang, "moveDown") },
      ]}
      onAccessibilityAction={(e) => controls.step(id, e.nativeEvent.actionName === "moveUp" ? -1 : 1)}
      // The web: a focused grip moves with the arrow keys.
      {...(web
        ? {
            focusable: true,
            // React Native Web hands over the browser's keyboard event.
            onKeyDown: (e: { preventDefault: () => void }) => {
              const { key } = e as unknown as KeyboardEvent;
              if (key !== "ArrowUp" && key !== "ArrowDown") return;
              e.preventDefault();
              controls.step(id, key === "ArrowUp" ? -1 : 1);
            },
          }
        : {})}
      {...responder.panHandlers}
      style={[styles.grip, web && (gripWeb as ViewStyle)]}
    >
      <Icon name="grip" size={20} color={palette.muted} />
    </View>
  );
}

// No touch scrolling or text selection from the grip; a hand that grabs, for the mouse.
const gripWeb = { cursor: "grab", touchAction: "none", userSelect: "none" };

const styles = StyleSheet.create({
  dragging: web ? ({ userSelect: "none" } as ViewStyle) : {},
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs,
    borderTopWidth: 1,
    minHeight: 44,
    paddingVertical: space.m,
    // The lifted row's card reaches a little past its texts.
    paddingHorizontal: space.s,
    marginHorizontal: -space.s,
  },
  lifted: { zIndex: 1, borderRadius: 12, elevation: 6 },
  grip: { width: 36, height: 44, alignItems: "center", justifyContent: "center", borderRadius: 10, marginStart: -space.s },
});
