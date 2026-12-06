import type { UiLang } from "@shawared/contracts";
import { space } from "@shawared/design";
import { createContext, use, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type HostInstance,
  type LayoutChangeEvent,
  type ViewStyle,
} from "react-native";
import { t } from "../../lib/i18n";
import { useSettings } from "../../lib/settings";
import { typeFor, useType } from "../../lib/type";
import { IconButton, type PressState } from "./controls";
import { Dir } from "./Dir";
import { Icon, type IconName } from "./Icon";

const PAD = 4;
const BORDER = 1;
const FRAME = 2 * (PAD + BORDER);

type Rect = { x: number; y: number; w: number; h: number };
type MenuValue = { single: boolean; closeThen: (action: () => void) => void };
const Ctx = createContext<MenuValue>({ single: false, closeThen: (action) => action() });

/**
 * A list of choices over the page, hanging from the control that opened it (`trigger`) and
 * growing from its end toward the middle of the screen, above it when there's more room there.
 * A tap beside it, the back button, Escape and a screen reader's escape close it, and so does
 * a choice (`MenuItem`). With `single`, the choices are options of which one is chosen.
 */
export function Menu({
  trigger,
  label,
  visible,
  onClose,
  single = false,
  children,
}: {
  trigger: RefObject<HostInstance | null>;
  label: string;
  visible: boolean;
  onClose: () => void;
  single?: boolean;
  children: ReactNode;
}) {
  const { rtl } = useSettings();
  // iOS drops a modal (a question, say) that opens while another is still closing, so there a
  // choice acts once the menu is gone. Elsewhere it acts at once.
  const pending = useRef<(() => void) | null>(null);
  const done = () => {
    const action = pending.current;
    pending.current = null;
    action?.();
  };
  const closeThen = (action: () => void) => {
    onClose();
    if (Platform.OS === "ios") pending.current = action;
    else action();
  };
  // React Native Web's Modal hears Escape only once it has faded in; a menu closes at once.
  useEffect(() => {
    if (Platform.OS !== "web" || !visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible, onClose]);
  // Each opening measures afresh.
  const [opening, setOpening] = useState(0);
  useEffect(() => {
    if (visible) setOpening((n) => n + 1);
  }, [visible]);
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose} onDismiss={done}>
      <Dir dir={rtl ? "rtl" : "ltr"} style={styles.overlay} onAccessibilityEscape={onClose}>
        <Ctx value={{ single, closeThen }}>
          <Choices key={opening} trigger={trigger} label={label} single={single} onClose={onClose}>
            {children}
          </Choices>
        </Ctx>
      </Dir>
    </Modal>
  );
}

function Choices({
  trigger,
  label,
  single,
  onClose,
  children,
}: {
  trigger: RefObject<HostInstance | null>;
  label: string;
  single: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const { lang, palette, rtl } = useSettings();
  const [frame, setFrame] = useState<{ window: Rect; trigger: Rect } | null>(null);
  const [contentH, setContentH] = useState<number | null>(null);
  // Which way it opens is settled once, so it never jumps while the reader uses it.
  const [upwards, setUpwards] = useState<boolean | null>(null);

  // The modal covers the window, so its layout is the window's: measured again on rotation.
  const measure = ({ nativeEvent: { layout } }: LayoutChangeEvent) =>
    trigger.current?.measureInWindow((x, y, w, h) =>
      setFrame({ window: { x: 0, y: 0, w: layout.width, h: layout.height }, trigger: { x, y, w, h } }),
    );

  const room = frame && {
    above: frame.trigger.y - space.s - space.m,
    below: frame.window.h - frame.trigger.y - frame.trigger.h - space.s - space.m,
  };
  useEffect(() => {
    if (upwards !== null || !room || contentH === null) return;
    setUpwards(contentH + FRAME > room.below && room.above > room.below);
  }, [upwards, room, contentH]);

  let position: ViewStyle | null = null;
  if (frame && room) {
    const { window, trigger: at } = frame;
    const end = Math.max(space.m, rtl ? at.x : window.w - at.x - at.w);
    position = {
      end,
      maxWidth: window.w - end - space.m,
      maxHeight: Math.max(0, upwards ? room.above : room.below),
      ...(upwards ? { bottom: window.h - at.y + space.s } : { top: at.y + at.h + space.s }),
    };
  }

  return (
    <View style={styles.overlay} onLayout={measure}>
      <Pressable accessibilityLabel={t(lang, "close")} onPress={onClose} style={StyleSheet.absoluteFill} />
      {position && (
        <View
          accessibilityRole={single ? "radiogroup" : "menu"}
          accessibilityLabel={label}
          style={[
            styles.menu,
            position,
            { backgroundColor: palette.raise, borderColor: palette.line, shadowColor: palette.shadow },
            upwards === null && styles.placing,
          ]}
        >
          <ScrollView keyboardShouldPersistTaps="handled" onContentSizeChange={(_w, h) => setContentH(h)}>
            {children}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

/** An icon button that opens a menu hanging from it. */
export function MenuButton({
  icon,
  label,
  size,
  iconSize,
  color,
  glass,
  single,
  children,
}: {
  icon: IconName;
  label: string;
  size: number;
  iconSize: number;
  color?: string;
  glass?: boolean;
  single?: boolean;
  children: ReactNode;
}) {
  const anchor = useRef<HostInstance>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <View ref={anchor} collapsable={false}>
        <IconButton
          icon={icon}
          label={label}
          onPress={() => setOpen(true)}
          expanded={open}
          size={size}
          iconSize={iconSize}
          color={color}
          glass={glass}
        />
      </View>
      <Menu trigger={anchor} label={label} visible={open} onClose={() => setOpen(false)} single={single}>
        {children}
      </Menu>
    </>
  );
}

/**
 * One choice in a `Menu`, which closes it, then does `onPress`; with `keepOpen` the menu stays
 * (a playlist ticked in and out, a list opened in its place). With `checked` the choice is on or
 * off (a playlist the poem is in, the language, an order), ticked when on. `end` holds what
 * follows the label, such as the chevron of a choice that opens more; `lang` sets a label
 * written in another language.
 */
export function MenuItem({
  icon,
  label,
  onPress,
  keepOpen = false,
  checked,
  isSwitch = false,
  end,
  lang,
}: {
  icon?: IconName;
  label: string;
  onPress: () => void;
  keepOpen?: boolean;
  checked?: boolean;
  /** A setting the menu turns on and off, such as the translation. */
  isSwitch?: boolean;
  end?: ReactNode;
  lang?: UiLang;
}) {
  const { single, closeThen } = use(Ctx);
  const { palette, start } = useSettings();
  const readers = useType();
  const type = lang ? typeFor(lang) : readers;
  const role = isSwitch ? "switch" : single ? "radio" : "menuitem";
  return (
    <Pressable
      accessibilityRole={role}
      {...(checked === undefined ? {} : { accessibilityState: { checked }, "aria-checked": checked })}
      {...(lang ? { accessibilityLanguage: lang } : {})}
      onPress={keepOpen ? onPress : () => closeThen(onPress)}
      style={(s: PressState) => [styles.item, (s.hovered || s.pressed) && { backgroundColor: palette.fold }]}
    >
      {icon && <Icon name={icon} size={20} color={palette.muted} />}
      <Text
        numberOfLines={1}
        style={[
          checked ? type.controlStrong : type.control,
          styles.label,
          { color: checked === false ? palette.muted : palette.fg, textAlign: start },
        ]}
      >
        {label}
      </Text>
      {checked && <Icon name="check" size={18} color={palette.accent} />}
      {end}
    </Pressable>
  );
}

export function MenuSeparator() {
  const { palette } = useSettings();
  return <View style={[styles.separator, { backgroundColor: palette.line }]} />;
}

const styles = StyleSheet.create({
  overlay: { flex: 1 },
  menu: {
    position: "absolute",
    minWidth: 176,
    borderWidth: BORDER,
    borderRadius: 14,
    padding: PAD,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 28,
    elevation: 12,
  },
  placing: { opacity: 0 },
  item: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: space.m,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  label: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
  separator: { height: 1, marginVertical: space.xs, marginHorizontal: 12 },
});
