import { space } from "@shawared/design";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Platform, Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { IconButton } from "../../components/ui/controls";
import { Dialog } from "../../components/ui/Dialog";
import { Icon } from "../../components/ui/Icon";
import { MenuButton, MenuItem, MenuSeparator } from "../../components/ui/Menu";
import { t } from "../../lib/i18n";
import { ease } from "../../lib/motion";
import { useSaved } from "./storage";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";
import { newPlaylist, toggleFav, togglePoem } from "./actions";
import { playlistName } from "./labels";
import { isFavourite, NAME_MAX, type FavouriteKind, type Saved } from "./model";

export function useFavourite(kind: FavouriteKind, id: string): boolean {
  const select = useCallback((s: Saved) => isFavourite(s, kind, id), [kind, id]);
  return useSaved(select);
}

export function FavouriteButton({ kind, id, size, iconSize }: { kind: FavouriteKind; id: string; size: number; iconSize: number }) {
  const { palette, lang } = useSettings();
  const on = useFavourite(kind, id);
  // A heart the reader fills grows into place, without a bounce; one that loads filled stays still.
  const pop = useRef(new Animated.Value(1)).current;
  const pressed = useRef(false);
  useEffect(() => {
    if (!on || !pressed.current) return;
    pressed.current = false;
    pop.setValue(0.85);
    Animated.timing(pop, { toValue: 1, duration: 180, easing: ease, useNativeDriver: Platform.OS !== "web" }).start();
  }, [on, pop]);
  return (
    <Animated.View style={{ transform: [{ scale: pop }] }}>
      <IconButton
        icon={on ? "heartFull" : "heart"}
        label={t(lang, on ? "removeFav" : "addFav")}
        pressed={on}
        onPress={() => {
          pressed.current = true;
          void toggleFav(kind, id);
        }}
        size={size}
        iconSize={iconSize}
        color={on ? palette.accent : palette.muted}
      />
    </Animated.View>
  );
}

export function FavouriteChip({ kind, id }: { kind: "poets" | "reciters"; id: string }) {
  const { palette, lang } = useSettings();
  const type = useType();
  const on = useFavourite(kind, id);
  const color = on ? palette.fg : palette.muted;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t(lang, on ? "removeFav" : "addFav")}
      aria-pressed={on}
      accessibilityState={{ selected: on }}
      onPress={() => void toggleFav(kind, id)}
      style={[styles.chip, { borderColor: on ? palette.accent : palette.line }, on && { borderWidth: 1.5 }]}
    >
      <Icon name={on ? "heartFull" : "heart"} size={14} color={on ? palette.accent : palette.muted} />
      <Text style={[type.label, { color }]}>{t(lang, on ? "favourite" : "addFav")}</Text>
    </Pressable>
  );
}

const selectPlaylists = (s: Saved) => s.playlists;

export function PlaylistMenu({ poemId, size, iconSize }: { poemId: string; size: number; iconSize: number }) {
  const { palette, lang } = useSettings();
  const inAny = useSaved(useCallback((s: Saved) => s.playlists.some((p) => p.poems.includes(poemId)), [poemId]));
  const [naming, setNaming] = useState(false);
  return (
    <>
      <MenuButton
        icon="listAdd"
        label={t(lang, "addToPlaylist")}
        size={size}
        iconSize={iconSize}
        color={inAny ? palette.accent : palette.muted}
      >
        <PlaylistChoices poemId={poemId} onNew={() => setNaming(true)} />
      </MenuButton>
      <NewPlaylistDialog open={naming} poems={[poemId]} onClose={() => setNaming(false)} />
    </>
  );
}

/** The reader's playlists, ticked when the poem is in one; "New playlist" stays below them as they scroll. */
export function PlaylistChoices({ poemId, onNew }: { poemId: string; onNew: () => void }) {
  const { palette, lang } = useSettings();
  const playlists = useSaved(selectPlaylists);
  return (
    <>
      {playlists.length > 0 && (
        <>
          <ScrollView style={styles.playlists} nestedScrollEnabled>
            {playlists.map((p) => (
              <MenuItem
                key={p.id}
                label={playlistName(p, lang)}
                checked={p.poems.includes(poemId)}
                onPress={() => void togglePoem(p.id, poemId)}
                keepOpen
              />
            ))}
          </ScrollView>
          <MenuSeparator />
        </>
      )}
      <MenuItem label={t(lang, "newPlaylist")} onPress={onNew} end={<Icon name="plus" size={18} color={palette.fg} />} />
    </>
  );
}

/** Names a new playlist, which starts with `poems` in it. */
export function NewPlaylistDialog({
  open,
  poems,
  onMade,
  onClose,
}: {
  open: boolean;
  poems: string[];
  onMade?: (id: string) => void;
  onClose: () => void;
}) {
  const { lang } = useSettings();
  return (
    <Dialog
      open={open}
      title={t(lang, "newPlaylist")}
      input={{ label: t(lang, "playlistName"), initial: "", maxLength: NAME_MAX }}
      confirm={t(lang, "create")}
      onConfirm={async (name) => {
        const id = await newPlaylist(name, poems);
        onMade?.(id);
      }}
      onClose={onClose}
    />
  );
}

const styles = StyleSheet.create({
  playlists: { maxHeight: 280 },
  chip: {
    minHeight: 28,
    flexDirection: "row",
    alignItems: "center",
    gap: space.s,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 11,
  },
});
