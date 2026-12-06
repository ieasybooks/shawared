import { space } from "@shawared/design";
import { StyleSheet, Text, View } from "react-native";
import { Button, Nuqta } from "../../components/ui/controls";
import { pickedOf, t } from "../../lib/i18n";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";
import { useShare } from "./state";

/**
 * The bar while the reader picks abyat for an image, above the player: how many are picked,
 * Cancel and Next. On phones it takes the explanation strip's place. Once the image is full it
 * says so.
 */
export function ShareBar() {
  const share = useShare();
  const { palette, lang, start } = useSettings();
  const type = useType();
  const count = share.picked?.length ?? 0;
  return (
    <View style={[styles.bar, { backgroundColor: palette.fold, borderTopColor: palette.line }]}>
      <View style={styles.text}>
        <View style={styles.head}>
          <Nuqta />
          <Text style={[type.caption, { color: share.full ? palette.accentInk : palette.muted, textAlign: start }]}>
            {t(lang, share.full ? "imageFull" : "shareVerses")}
          </Text>
        </View>
        <Text accessibilityLiveRegion="polite" style={[type.controlStrong, { color: palette.fg, textAlign: start }]}>
          {count ? pickedOf(count, share.limit, lang) : t(lang, "pickUpTo", { n: share.limit })}
        </Text>
      </View>
      <Button label={t(lang, "cancel")} onPress={share.stop} />
      <Button label={t(lang, "nextStep")} onPress={share.show} strong disabled={!count} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.m,
    borderTopWidth: 1,
    paddingVertical: space.l,
    paddingHorizontal: space.xl,
  },
  text: { flex: 1, minWidth: 0, gap: space.s },
  head: { flexDirection: "row", alignItems: "center", gap: space.m },
});
