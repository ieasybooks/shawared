import { space } from "@shawared/design";
import { StyleSheet, Text, View } from "react-native";
import { Button, Nuqta } from "../../components/ui/controls";
import { pickedOf, t } from "../../lib/i18n";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";
import { useShare } from "./state";

/**
 * The bar while the reader picks abyat for an image: how many are picked, Cancel and Next. On
 * phones it takes the explanation strip's place above the player; on wide windows it floats over
 * the bottom of the verses (`floating`). Once the image is full it says so.
 */
export function ShareBar({ floating = false }: { floating?: boolean }) {
  const share = useShare();
  const { palette, lang, start } = useSettings();
  const type = useType();
  const count = share.picked?.length ?? 0;
  const full = count >= share.limit;
  return (
    <View
      style={[
        styles.bar,
        floating
          ? [styles.floating, { backgroundColor: palette.raise, borderColor: palette.line, shadowColor: palette.shadow }]
          : [styles.strip, { backgroundColor: palette.fold, borderTopColor: palette.line }],
      ]}
    >
      <View style={styles.text}>
        <View style={styles.head}>
          <Nuqta />
          <Text style={[type.caption, { color: full ? palette.accentInk : palette.muted, textAlign: start }]}>
            {t(lang, full ? "imageFull" : "shareVerses")}
          </Text>
        </View>
        <Text accessibilityLiveRegion="polite" style={[type.controlStrong, { color: palette.fg, textAlign: start }]}>
          {count ? pickedOf(count, share.limit, lang) : t(lang, "pickUpTo", { n: share.limit })}
        </Text>
      </View>
      <Button label={t(lang, "cancel")} onPress={share.stop} />
      <Button label={t(lang, "nextStep")} onPress={share.show} strong disabled={!count || count > share.limit} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: "row", alignItems: "center", gap: space.m },
  strip: { borderTopWidth: 1, paddingVertical: space.l, paddingHorizontal: space.xl },
  floating: {
    position: "absolute",
    bottom: space.xl,
    alignSelf: "center",
    minWidth: 440,
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: space.l,
    paddingStart: 20,
    paddingEnd: space.l,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 28,
    elevation: 12,
  },
  text: { flex: 1, minWidth: 0, gap: space.s },
  head: { flexDirection: "row", alignItems: "center", gap: space.m },
});
