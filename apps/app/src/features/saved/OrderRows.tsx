import type { Catalog, CatalogPerson, CatalogPoem } from "@shawared/contracts";
import { space } from "@shawared/design";
import { StyleSheet, Text, View } from "react-native";
import { IconButton } from "../../components/ui/controls";
import { CoverTile } from "../../components/ui/Girih";
import { nameOf } from "../../lib/catalog";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";
import { personFacts } from "../people/PersonRow";
import { playlistFacts, playlistName } from "./labels";
import { playlistContent, type Playlist } from "./model";

// What a row shows while the reader puts things in order (`ReorderList`): short, not a link, with
// ✕ at its end to take it out.

function Remove({ label, onPress }: { label: string; onPress: () => void }) {
  return <IconButton icon="close" label={label} onPress={onPress} size={38} iconSize={18} />;
}

export function OrderPoem({ poem, catalog, remove, onRemove }: { poem: CatalogPoem; catalog: Catalog; remove: string; onRemove: () => void }) {
  const { palette, lang, start } = useSettings();
  const type = useType();
  return (
    <>
      <View style={styles.texts}>
        <Text numberOfLines={1} style={[type.listTitle, styles.rtl, { color: palette.fg, textAlign: start }]}>
          {poem.title}
        </Text>
        <Text numberOfLines={1} style={[type.label, { color: palette.muted, textAlign: start }]}>
          {nameOf(catalog.poets[poem.poet], lang)}
        </Text>
      </View>
      <Remove label={remove} onPress={onRemove} />
    </>
  );
}

export function OrderPerson({ person, remove, onRemove }: { person: CatalogPerson; remove: string; onRemove: () => void }) {
  const { palette, lang, start } = useSettings();
  const type = useType();
  return (
    <>
      <View style={styles.texts}>
        <Text numberOfLines={1} style={[lang === "ar" ? type.nameAr : type.heading, styles.auto, { color: palette.fg, textAlign: start }]}>
          {nameOf(person, lang)}
        </Text>
        <Text numberOfLines={1} style={[type.label, { color: palette.muted, textAlign: start }]}>
          {personFacts(person, lang)}
        </Text>
      </View>
      <Remove label={remove} onPress={onRemove} />
    </>
  );
}

export function OrderPlaylist({ playlist, catalog, remove, onRemove }: { playlist: Playlist; catalog: Catalog; remove: string; onRemove: () => void }) {
  const { palette, lang, start } = useSettings();
  const type = useType();
  const { ids, seconds } = playlistContent(playlist, catalog);
  const name = playlistName(playlist, lang);
  return (
    <>
      <View style={styles.inline}>
        <CoverTile size={44} name={name} radius={10} />
        <View style={styles.texts}>
          <Text numberOfLines={1} style={[type.heading, styles.auto, { color: palette.fg, textAlign: start }]}>
            {name}
          </Text>
          <Text numberOfLines={1} style={[type.label, { color: palette.muted, textAlign: start }]}>
            {playlistFacts(ids.length, seconds, lang)}
          </Text>
        </View>
      </View>
      <Remove label={remove} onPress={onRemove} />
    </>
  );
}

const styles = StyleSheet.create({
  texts: { flex: 1, minWidth: 0, gap: space.s },
  inline: { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: space.l },
  rtl: { writingDirection: "rtl" },
  auto: { writingDirection: "auto" },
});
