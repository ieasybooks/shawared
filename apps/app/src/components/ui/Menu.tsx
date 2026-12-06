import { space } from "@shawared/design";
import { useState, type ReactNode, type RefObject } from "react";
import {
  Modal,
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
import { useType } from "../../lib/type";
import type { PressState } from "./controls";
import { Dir } from "./Dir";
import { Icon, type IconName } from "./Icon";

/**
 * A list of choices over the page, hanging from the control that opened it (`trigger`) and
 * growing from its end toward the middle of the screen. A tap beside it, the back button and
 * Escape close it. Render it only while it's open.
 */
export function Menu({
  trigger,
  label,
  onClose,
  children,
}: {
  trigger: RefObject<HostInstance | null>;
  label: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const { lang, palette, rtl } = useSettings();
  const [position, setPosition] = useState<ViewStyle | null>(null);

  // The modal covers the window. Measure again when it resizes, including on rotation.
  const place = ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
    trigger.current?.measureInWindow((x, y, w, h) => {
      const end = Math.max(space.m, rtl ? x : layout.width - x - w);
      const top = y + h + space.s;
      setPosition({ end, top, maxWidth: layout.width - end - space.m, maxHeight: Math.max(0, layout.height - top - space.m) });
    });
  };

  return (
    <Modal transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <Dir dir={rtl ? "rtl" : "ltr"} style={styles.overlay} onLayout={place}>
        <Pressable accessibilityLabel={t(lang, "close")} onPress={onClose} style={StyleSheet.absoluteFill} />
        {position && (
          <View
            accessibilityRole="menu"
            accessibilityLabel={label}
            style={[styles.menu, position, { backgroundColor: palette.raise, borderColor: palette.line, shadowColor: palette.shadow }]}
          >
            <ScrollView keyboardShouldPersistTaps="handled">{children}</ScrollView>
          </View>
        )}
      </Dir>
    </Modal>
  );
}

/**
 * One choice in a `Menu`: an action, or with `checked` one that's on or off (a playlist the
 * poem is in, a language), ticked when on. `end` holds what follows the label, such as the
 * chevron of a choice that opens more.
 */
export function MenuItem({
  icon,
  label,
  onPress,
  checked,
  role = "menuitem",
  end,
}: {
  icon?: IconName;
  label: string;
  onPress: () => void;
  checked?: boolean;
  /** A setting the menu switches (the translation) is a switch. */
  role?: "menuitem" | "switch";
  end?: ReactNode;
}) {
  const { palette, start } = useSettings();
  const type = useType();
  return (
    <Pressable
      accessibilityRole={role}
      {...(checked === undefined ? {} : { accessibilityState: { checked }, "aria-checked": checked })}
      onPress={onPress}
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

/** A hairline between groups of choices. */
export function MenuSeparator() {
  const { palette } = useSettings();
  return <View style={[styles.separator, { backgroundColor: palette.line }]} />;
}

const styles = StyleSheet.create({
  overlay: { flex: 1 },
  menu: {
    position: "absolute",
    minWidth: 220,
    borderWidth: 1,
    borderRadius: 14,
    padding: 6,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 28,
    elevation: 12,
  },
  item: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: space.m,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  label: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
  separator: { height: 1, marginVertical: space.xs, marginHorizontal: 6 },
});
