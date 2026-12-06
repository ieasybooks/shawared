import { space } from "@shawared/design";
import { Link } from "expo-router";
import { useState, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, View, type PressableStateCallbackType, type StyleProp, type ViewStyle } from "react-native";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";
import { Icon, type IconName } from "./Icon";
import { TextLink } from "./TextLink";
import { Tip, type TipText, useTip } from "./Tip";

// React Native Web adds `hovered` and `focused` to the pressable state.
export type PressState = PressableStateCallbackType & { hovered?: boolean; focused?: boolean };

export function IconButton({
  icon,
  label,
  onPress,
  size = 42,
  iconSize = 22,
  color,
  pressed: on,
  expanded,
  showPressedMark = true,
  style,
  glass,
  tip,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  size?: number;
  iconSize?: number;
  color?: string;
  pressed?: boolean;
  /** For a button that opens a menu: whether it's open. */
  expanded?: boolean;
  showPressedMark?: boolean;
  style?: StyleProp<ViewStyle>;
  /** Frosted, for the top of a page over the girih band. */
  glass?: boolean;
  /** What it does, shown while a mouse rests on it. */
  tip?: TipText | undefined;
}) {
  const { palette } = useSettings();
  const hint = useTip(!!tip);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      // A toggle is selected to iOS and Android, pressed to the web; a menu's button expanded to
      // all three. React Native Web drops accessibilityState.
      accessibilityState={{ ...(on === undefined ? {} : { selected: on }), ...(expanded === undefined ? {} : { expanded }) }}
      {...(on === undefined ? {} : { "aria-pressed": on })}
      {...(expanded === undefined ? {} : { "aria-expanded": expanded, "aria-haspopup": "menu" })}
      {...hint.handlers}
      onPress={onPress}
      style={(s: PressState) => [
        styles.icon,
        { width: size, height: size, borderRadius: size / 2 },
        glass && { backgroundColor: palette.glass, borderWidth: 1, borderColor: palette.glassLine },
        (s.hovered || s.pressed) && { backgroundColor: palette.fold },
        style,
      ]}
    >
      <Icon name={icon} size={iconSize} color={color ?? palette.muted} />
      {(on || expanded) && showPressedMark && <View style={[styles.onDot, { backgroundColor: palette.accent }]} />}
      {tip && hint.shown && <Tip tip={tip} />}
    </Pressable>
  );
}

/** An icon that opens a page: a link, round like `IconButton`, marked when its page is open. */
export function IconLink({
  icon,
  label,
  href,
  current,
  size = 42,
  iconSize = 22,
  color,
  glass,
}: {
  icon: IconName;
  label: string;
  href: string;
  current?: boolean;
  size?: number;
  iconSize?: number;
  color?: string;
  glass?: boolean;
}) {
  const { palette } = useSettings();
  // Link asChild needs one flat style object, so the hover shade comes from state.
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={label}
        aria-current={current ? "page" : undefined}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        style={StyleSheet.flatten([
          styles.icon,
          { width: size, height: size, borderRadius: size / 2 },
          glass && { backgroundColor: palette.glass, borderWidth: 1, borderColor: palette.glassLine },
          hovered && { backgroundColor: palette.fold },
        ])}
      >
        <Icon name={icon} size={iconSize} color={color ?? palette.muted} />
        {current && <View style={[styles.onDot, { backgroundColor: palette.accent }]} />}
      </Pressable>
    </Link>
  );
}

/** A button with words: outlined, or with `strong` filled in ink, for the action a pair leads with. */
export function Button({
  label,
  onPress,
  strong,
  icon,
  disabled,
}: {
  label: string;
  onPress: () => void;
  strong?: boolean;
  icon?: IconName;
  disabled?: boolean;
}) {
  const { palette } = useSettings();
  const type = useType();
  const fill = disabled ? palette.line : strong ? palette.fg : "transparent";
  const ink = disabled ? palette.muted : strong ? palette.bg : palette.fg;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={(s: PressState) => [
        styles.button,
        { backgroundColor: fill, borderColor: strong || disabled ? fill : palette.line },
        !strong && !disabled && (s.hovered || s.pressed) && { backgroundColor: palette.fold },
        strong && !disabled && s.pressed && styles.pressed,
      ]}
    >
      {icon && <Icon name={icon} size={18} color={ink} />}
      <Text style={[strong ? type.controlStrong : type.control, { color: ink }]}>{label}</Text>
    </Pressable>
  );
}

/** The saffron rhombus: the brand's nuqta. */
export function Nuqta({ size = 6, color, style }: { size?: number; color?: string; style?: StyleProp<ViewStyle> }) {
  const { palette } = useSettings();
  return (
    <View style={[{ width: size, height: size, backgroundColor: color ?? palette.accent, transform: [{ rotate: "45deg" }] }, style]} />
  );
}

export function Chip({
  children,
  href,
  label,
  onPress,
  active,
  ghost,
  icon,
  lead,
  accent,
}: {
  children: ReactNode;
  href?: string;
  label?: string;
  onPress?: () => void;
  active?: boolean;
  ghost?: boolean;
  /** An icon after the label, such as "link" for a chip that leaves the app. */
  icon?: IconName;
  /** An icon before the label: the reciter's microphone, the length's clock. */
  lead?: IconName;
  /** Saffron: a chip that opens something (the introduction). */
  accent?: boolean;
}) {
  const { palette } = useSettings();
  const type = useType();
  const color = accent ? palette.accentInk : active || href ? palette.fg : palette.muted;
  const text = <Text style={[type.label, { color }]}>{children}</Text>;
  const body =
    icon || lead ? (
      <View style={styles.chipRow}>
        {lead && <Icon name={lead} size={14} color={color} />}
        {text}
        {icon && <Icon name={icon} size={12} color={color} />}
      </View>
    ) : (
      text
    );
  const frame = [
    styles.chip,
    {
      borderColor: ghost ? "transparent" : active || accent ? palette.accent : palette.line,
      backgroundColor: ghost ? "transparent" : href ? palette.raise : palette.fold,
    },
    ghost && { paddingHorizontal: space.xs },
    accent && !active && { backgroundColor: "transparent" },
    active && { borderWidth: 1.5 },
  ];
  if (href)
    return (
      <TextLink href={href} label={label} style={styles.chipTarget}>
        <View style={[frame, styles.linkedChip]}>{body}</View>
      </TextLink>
    );
  if (!onPress) return <View style={frame}>{body}</View>;
  return (
    <Pressable accessibilityRole="button" aria-selected={active} onPress={onPress} style={frame}>
      {body}
    </Pressable>
  );
}

/** A small bordered label, such as the root of a word. Always laid out for Arabic. */
export function Tag({ children }: { children: ReactNode }) {
  const { palette } = useSettings();
  const type = useType();
  return (
    <View style={[styles.tag, { borderColor: palette.line }]}>
      <Text style={[type.captionAr, { color: palette.muted }]}>{children}</Text>
    </View>
  );
}

/** The translation switch: a pill with a rhombus that fills when on. */
export function TogglePill({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  const { palette } = useSettings();
  const type = useType();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: on }}
      onPress={onPress}
      style={[styles.chip, styles.pill, { borderColor: on ? palette.accent : palette.line }]}
    >
      <View
        style={[styles.pillDot, { borderColor: on ? palette.accent : palette.muted, backgroundColor: on ? palette.accent : "transparent" }]}
      />
      <Text style={[type.label, { color: on ? palette.fg : palette.muted }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: { alignItems: "center", justifyContent: "center" },
  button: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space.m,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: space.xl,
  },
  pressed: { opacity: 0.88 },
  onDot: { position: "absolute", bottom: 4, width: 4, height: 4, transform: [{ rotate: "45deg" }] },
  // Pills keep one height in both languages; the text box inside is its ink, centred.
  chip: { minHeight: 28, justifyContent: "center", borderWidth: 1, borderRadius: 999, paddingHorizontal: 11, paddingVertical: space.xxs },
  // The 32px badge and its upper gap make one 44px link. The verse row supplies the lower gap.
  linkedChip: { minHeight: 32 },
  chipTarget: { paddingTop: space.l, justifyContent: "center" },
  chipRow: { flexDirection: "row", alignItems: "center", gap: space.xs + 1 },
  pill: { flexDirection: "row", alignItems: "center", gap: 7, paddingStart: 10, paddingEnd: 12 },
  pillDot: { width: 7, height: 7, borderWidth: 1.5, transform: [{ rotate: "45deg" }] },
  tag: { minHeight: 22, justifyContent: "center", borderWidth: 1, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 1 },
});
