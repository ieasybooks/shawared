import type { UiLang } from "@shawared/contracts";
import { usePathname } from "expo-router";
import { StyleSheet, View } from "react-native";
import { IconButton, IconLink } from "../../components/ui/controls";
import { MenuButton, MenuItem } from "../../components/ui/Menu";
import { t } from "../../lib/i18n";
import { pathInLang, paths } from "../../lib/routes";
import { useSettings } from "../../lib/settings";

const LANGS: { value: UiLang; label: string }[] = [
  { value: "ar", label: "العربية" },
  { value: "en", label: "English" },
];

/** Appearance and language, as two icon buttons, and with `about` a link to the About page. Frosted over the girih band. */
export function SettingsButtons({ size = 38, about = false }: { size?: number; about?: boolean }) {
  return (
    <View style={styles.row}>
      {about && <AboutLink size={size} />}
      <LanguageMenu size={size} />
      <ThemeToggle size={size} />
    </View>
  );
}

/** An "i" that opens About Shawared, which leads on to the privacy policy, the terms of use and support. */
function AboutLink({ size }: { size: number }) {
  const { lang, href, palette } = useSettings();
  const pathname = usePathname();
  const bare = pathInLang(pathname, "ar");
  return (
    <IconLink
      icon="info"
      label={t(lang, "aboutShawared")}
      href={href(paths.about)}
      current={bare === paths.about}
      size={size}
      iconSize={size * 0.5}
      color={palette.fg}
      glass
    />
  );
}

/** One button: a moon by day, a sun by night. */
function ThemeToggle({ size }: { size: number }) {
  const { theme, setTheme, lang, palette } = useSettings();
  const night = theme === "night";
  return (
    <IconButton
      icon={night ? "sun" : "moon"}
      label={t(lang, night ? "toDay" : "toNight")}
      onPress={() => setTheme(night ? "day" : "night")}
      size={size}
      iconSize={size * 0.5}
      color={palette.fg}
      glass
    />
  );
}

/** A globe that opens the list of languages, each written in its own script. */
function LanguageMenu({ size }: { size: number }) {
  const { lang, setLang, palette } = useSettings();
  return (
    <MenuButton icon="globe" label={t(lang, "language")} size={size} iconSize={size * 0.5} color={palette.fg} glass single>
      {LANGS.map((o) => (
        <MenuItem key={o.value} lang={o.value} label={o.label} checked={o.value === lang} onPress={() => setLang(o.value)} />
      ))}
    </MenuButton>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
});
