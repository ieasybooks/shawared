import { space } from "@shawared/design";
import { useRef, useState } from "react";
import { AccessibilityInfo, Platform, findNodeHandle, Pressable, StyleSheet, Text, View, type HostInstance } from "react-native";
import { Icon } from "../../components/ui/Icon";
import { Menu, MenuItem } from "../../components/ui/Menu";
import { t } from "../../lib/i18n";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";

export type DirectoryOrder = "alphabetical" | "byPoemCount" | "byRecordingCount" | "byRhymeLetter";

type SortOptions<T extends DirectoryOrder> = {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (order: T) => void;
};

export function SortBar<T extends DirectoryOrder>({
  count,
  filter,
  ...sort
}: SortOptions<T> & {
  count: string;
  filter?: { label: string; onClear: () => void } | undefined;
}) {
  const { lang, palette, start } = useSettings();
  const type = useType();
  const trigger = useRef<HostInstance>(null);
  const countRef = useRef<HostInstance>(null);
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.bar}>
      <View style={styles.summary}>
        <Text
          ref={countRef}
          accessible
          {...(Platform.OS === "web" ? { tabIndex: -1 } : {})}
          accessibilityLiveRegion="polite"
          accessibilityLabel={filter ? `${count} · ${filter.label}` : count}
          style={[type.controlStrong, { color: palette.fg, textAlign: start }]}
        >
          {count}
        </Text>
        {filter && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t(lang, "clearFilter", { name: filter.label })}
            onPress={() => {
              filter.onClear();
              // The dismissed control must not leave keyboard or screen-reader focus behind.
              if (Platform.OS === "web") countRef.current?.focus();
              else {
                const node = findNodeHandle(countRef.current);
                if (node != null) AccessibilityInfo.setAccessibilityFocus(node);
              }
            }}
            style={styles.filterTarget}
          >
            <View style={[styles.filter, { borderColor: palette.accent, backgroundColor: palette.fold }]}>
              <Text style={[type.label, styles.filterText, { color: palette.fg, textAlign: start }]}>{filter.label}</Text>
              <Icon name="close" size={12} color={palette.muted} />
            </View>
          </Pressable>
        )}
      </View>
      <Pressable
        ref={trigger}
        collapsable={false}
        accessibilityRole="button"
        aria-expanded={open}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(true)}
        style={styles.sort}
      >
        <Text style={[type.label, { color: palette.muted }]}>{t(lang, sort.value)}</Text>
        <Icon name={open ? "up" : "down"} size={14} color={palette.muted} />
      </Pressable>
      <Menu trigger={trigger} label={sort.label} visible={open} onClose={() => setOpen(false)} single>
        {sort.options.map((option) => (
          <MenuItem key={option} label={t(lang, option)} checked={sort.value === option} onPress={() => sort.onChange(option)} />
        ))}
      </Menu>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: "row", alignItems: "center", gap: space.m, minHeight: 44 },
  summary: { flex: 1, minWidth: 0, flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: space.m },
  filterTarget: { minHeight: 44, maxWidth: "100%", justifyContent: "center" },
  filter: {
    minHeight: 28,
    flexDirection: "row",
    alignItems: "center",
    gap: space.s,
    paddingHorizontal: space.m,
    borderWidth: 1,
    borderRadius: 999,
  },
  filterText: { flexShrink: 1 },
  sort: { flexDirection: "row", alignItems: "center", gap: space.s, minHeight: 44 },
});
