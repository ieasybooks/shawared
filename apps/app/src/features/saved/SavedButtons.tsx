import { space } from "@shawared/design";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Platform, Pressable, StyleSheet, Text, View, type HostInstance } from "react-native";
import { IconButton } from "../../components/ui/controls";
import { Dialog } from "../../components/ui/Dialog";
import { Icon } from "../../components/ui/Icon";
import { Menu, MenuItem, MenuSeparator } from "../../components/ui/Menu";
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

export function FavouriteButton({
  kind,
  id,
  size = 38,
  iconSize = 21,
}: {
  kind: FavouriteKind;
  id: string;
  size?: number;
  iconSize?: number;
}) {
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

/** The playlist button: a menu of the reader's playlists, ticking those the poem is in, and a new one. */
export function PlaylistMenu({ poemId, size = 38, iconSize = 21 }: { poemId: string; size?: number; iconSize?: number }) {
  const { palette, lang } = useSettings();
  const playlists = useSaved(selectPlaylists);
  const anchor = useRef<HostInstance>(null);
  const [open, setOpen] = useState(false);
  const [naming, setNaming] = useState(false);
  const inAny = playlists.some((p) => p.poems.includes(poemId));
  return (
    <>
      <View ref={anchor} collapsable={false}>
        <IconButton
          icon="listAdd"
          label={t(lang, "addToPlaylist")}
          onPress={() => setOpen(true)}
          pressed={open}
          size={size}
          iconSize={iconSize}
          color={inAny ? palette.accent : palette.muted}
        />
      </View>
      {open && (
        <Menu trigger={anchor} label={t(lang, "addToPlaylist")} onClose={() => setOpen(false)}>
          <PlaylistChoices
            poemId={poemId}
            onNew={() => {
              setOpen(false);
              setNaming(true);
            }}
          />
        </Menu>
      )}
      <NewPlaylistDialog open={naming} poemId={poemId} onClose={() => setNaming(false)} />
    </>
  );
}

/** The reader's playlists as menu choices, ticked when the poem is in one, then "New playlist". */
export function PlaylistChoices({ poemId, onNew }: { poemId: string; onNew: () => void }) {
  const { palette, lang } = useSettings();
  const playlists = useSaved(selectPlaylists);
  return (
    <>
      {playlists.map((p) => (
        <MenuItem
          key={p.id}
          label={playlistName(p, lang)}
          checked={p.poems.includes(poemId)}
          onPress={() => void togglePoem(p.id, poemId)}
        />
      ))}
      {playlists.length > 0 && <MenuSeparator />}
      <MenuItem label={t(lang, "newPlaylist")} onPress={onNew} end={<Icon name="plus" size={18} color={palette.fg} />} />
    </>
  );
}

/** Names a new playlist, which starts with the poem in it. */
export function NewPlaylistDialog({ open, poemId, onClose }: { open: boolean; poemId: string; onClose: () => void }) {
  const { lang } = useSettings();
  return (
    <Dialog
      open={open}
      title={t(lang, "newPlaylist")}
      input={{ label: t(lang, "playlistName"), initial: "", maxLength: NAME_MAX }}
      confirm={t(lang, "create")}
      onConfirm={(name) => newPlaylist(name, [poemId])}
      onClose={onClose}
    />
  );
}

const styles = StyleSheet.create({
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
