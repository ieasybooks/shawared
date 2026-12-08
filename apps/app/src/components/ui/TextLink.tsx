import { Link } from "expo-router";
import { usePrefetch } from "../../lib/prefetch";
import type { ReactNode } from "react";
import { Platform, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

/**
 * A link that is its text: it takes the width of what it says, never its container's, in a
 * column, a row or a centred box alike. (Rows and cards are links of their own, tapped anywhere.)
 */
export function TextLink({
  href,
  children,
  label,
  style,
  current,
}: {
  href: string;
  children: ReactNode;
  label?: string | undefined;
  /** For the link itself: how its texts sit (gap, alignment). */
  style?: StyleProp<ViewStyle>;
  /** The page it leads to is the one open. */
  current?: boolean;
}) {
  const prefetch = usePrefetch(href);
  // With asChild, React Native Web's Pressable reads anchor attributes from hrefAttrs.
  const webProps = Platform.OS === "web" && /^https?:\/\//.test(href) ? { hrefAttrs: { target: "_blank", rel: "noopener noreferrer" } } : {};
  return (
    // A row hugs its children: the link inside gets its text's width wherever the row sits.
    <View style={styles.line}>
      <Link href={href} asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={label}
          {...prefetch}
          {...webProps}
          aria-current={current ? "page" : undefined}
          // Link asChild needs one flat style object.
          style={StyleSheet.flatten([styles.link, style])}
        >
          {children}
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: "row", flexShrink: 1, minWidth: 0 },
  link: { flexShrink: 1, minWidth: 0 },
});
