import { space } from "@shawared/design";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { Icon } from "../../components/ui/Icon";
import { t } from "../../lib/i18n";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";
import { recordingSite } from "./recordingSite";

/**
 * The recording as it was published, at the end of the poem's introduction. It leaves the app,
 * so a recitation that is playing pauses first rather than playing over the video.
 */
export function RecordingLink({ url, onOpen }: { url: string; onOpen: () => void }) {
  const { palette, lang } = useSettings();
  const type = useType();
  const site = recordingSite(url);
  const label = site ? t(lang, "originalRecordingOn", { site: t(lang, site) }) : t(lang, "originalRecording");
  return (
    // A row hugs its child, so the link spans its words only (tests/links.spec.ts).
    <View style={styles.line}>
      <Pressable
        accessibilityRole="link"
        onPress={() => {
          onOpen();
          void Linking.openURL(url);
        }}
        style={styles.link}
      >
        <Text style={[type.label, { color: palette.muted, textDecorationLine: "underline", textDecorationColor: palette.line2 }]}>
          {label}
        </Text>
        <Icon name="link" size={12} color={palette.muted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: "row", flexShrink: 1, minWidth: 0 },
  link: { flexDirection: "row", alignItems: "center", gap: space.s, flexShrink: 1, minWidth: 0, minHeight: 32 },
});
