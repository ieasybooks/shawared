import type { CatalogPoem } from "@shawared/contracts";
import { space } from "@shawared/design";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Chip } from "../../components/ui/controls";
import { Dialog } from "../../components/ui/Dialog";
import { StateView } from "../../components/ui/StateView";
import { useCatalog } from "../../lib/content";
import { t } from "../../lib/i18n";
import { paths } from "../../lib/routes";
import { useSaved, useSavedLoaded } from "./storage";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";
import { useHydrated } from "../../lib/viewport";
import { ListPage, PageFrame } from "../library/Page";
import { CoverTile } from "../../components/ui/Girih";
import { PoemRow } from "../library/PoemCard";
import { move, removePlaylist, removePoem, rename } from "./actions";
import { playlistFacts, playlistName } from "./labels";
import { PlayAll } from "./PlayAll";
import { OrderPoem } from "./OrderRows";
import { ReorderList } from "./Reorder";
import { NAME_MAX, playlistContent, type Saved } from "./model";

type Row = { k: "poem"; poem: CatalogPoem; index: number } | { k: "order"; poems: CatalogPoem[] };

/**
 * It lives on the device, so its id comes in the address's query, read once the page is live.
 */
export function PlaylistScreen() {
  const { lang, palette, start, href } = useSettings();
  const type = useType();
  const hydrated = useHydrated();
  const params = useLocalSearchParams<{ id?: string }>();
  const id = hydrated && typeof params.id === "string" ? params.id : undefined;
  const select = useCallback((s: Saved) => s.playlists.find((p) => p.id === id), [id]);
  const playlist = useSaved(select);
  const loaded = useSavedLoaded();
  const catalog = useCatalog();
  const [editing, setEditing] = useState(false);
  const [dialog, setDialog] = useState<"rename" | "delete" | null>(null);
  const { poems, ids, seconds } = useMemo(
    () => (catalog.data && playlist ? playlistContent(playlist, catalog.data) : { poems: [], ids: [], seconds: 0 }),
    [catalog.data, playlist],
  );
  // The list draws a row again only when its item changes, so reordering makes new items. In
  // reorder mode the poems are one item, so they move within it.
  const rows = useMemo<Row[]>(
    () => (editing ? (poems.length ? [{ k: "order", poems }] : []) : poems.map((poem, index) => ({ k: "poem", poem, index }))),
    [poems, editing],
  );

  if (!catalog.data || !loaded || !id || !playlist)
    return (
      <PageFrame back title={playlist ? playlistName(playlist, lang) : t(lang, "playlists")}>
        {catalog.data && loaded && hydrated ? (
          <StateView message={t(lang, "playlistMissing")} />
        ) : (
          <StateView error={catalog.error} onRetry={catalog.retry} />
        )}
      </PageFrame>
    );

  const name = playlistName(playlist, lang);
  const facts = playlistFacts(poems.length, seconds, lang);
  const header = (
    <View style={styles.header}>
      <View style={styles.top}>
        <CoverTile size={112} name={name} radius={14} />
        <View style={styles.flex}>
          <Text style={[type.label, { color: palette.muted, textAlign: start }]}>{facts}</Text>
        </View>
      </View>
      <View style={styles.actions}>
        {poems.length > 0 && !editing && <PlayAll ids={ids} />}
        {poems.length > 1 || editing ? (
          <Chip icon={editing ? "check" : "edit"} onPress={() => setEditing(!editing)} active={editing}>
            {t(lang, editing ? "done" : "edit")}
          </Chip>
        ) : null}
        {!editing && <Chip onPress={() => setDialog("rename")}>{t(lang, "rename")}</Chip>}
        {!editing && (
          <Chip icon="trash" onPress={() => setDialog("delete")}>
            {t(lang, "deletePlaylist")}
          </Chip>
        )}
      </View>
    </View>
  );
  return (
    <>
      <ListPage
        back
        title={name}
        header={header}
        data={rows}
        keyOf={(r) => (r.k === "order" ? "order" : r.poem.id)}
        renderItem={(r) =>
          r.k === "order" ? (
            <ReorderList
              items={r.poems}
              keyOf={(p) => p.id}
              labelOf={(p) => p.title}
              onMove={(poemId, to) => void move(playlist.id, poemId, to)}
              renderRow={(p) => (
                <OrderPoem
                  poem={p}
                  catalog={catalog.data!}
                  remove={t(lang, "removeFromPlaylist")}
                  onRemove={() => void removePoem(playlist.id, p.id)}
                />
              )}
            />
          ) : (
            <PoemRow poem={r.poem} catalog={catalog.data!} show="poet" list={ids} first={r.index === 0} last={r.index === ids.length - 1} />
          )
        }
        estimatedItemSize={86}
        empty={t(lang, "playlistEmpty")}
      />
      <Dialog
        open={dialog === "rename"}
        title={t(lang, "rename")}
        input={{ label: t(lang, "playlistName"), initial: playlist.name, maxLength: NAME_MAX }}
        confirm={t(lang, "save")}
        onConfirm={(text) => void rename(playlist.id, text)}
        onClose={() => setDialog(null)}
      />
      <Dialog
        open={dialog === "delete"}
        title={t(lang, "deletePlaylist")}
        message={t(lang, "deletePlaylistAsk", { name })}
        confirm={t(lang, "delete")}
        onConfirm={() => {
          void removePlaylist(playlist.id);
          if (router.canGoBack()) router.back();
          else router.replace(href(paths.library));
        }}
        onClose={() => setDialog(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  header: { gap: space.xl },
  top: { flexDirection: "row", alignItems: "center", gap: space.xl },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: space.s, alignItems: "center" },
  flex: { flex: 1, minWidth: 0, gap: space.s },
  rtl: { writingDirection: "rtl" },
});
