import { space } from "@shawared/design";
import { useEffect, useRef, useState } from "react";
import { Image, Modal, Pressable, StyleSheet, Text, View, type HostInstance, type LayoutChangeEvent } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button, IconButton, Nuqta } from "../../components/ui/controls";
import { Dir } from "../../components/ui/Dir";
import { useEscape } from "../../components/ui/escape";
import { abyatCount, t } from "../../lib/i18n";
import { responsive, useLayout } from "../../lib/responsive";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";
import { useListening } from "../listening/state";
import { copyImage, downloadImage, imageActions, makeImage, releaseImage, shareImage, type CardImage } from "./image";
import { imageSize, imageTitle, ShareCard } from "./ShareCard";
import { useShare } from "./state";

/** The page left showing above the sheet on phones, around the dialog on wide windows. */
const MARGIN = 48;
const MAX_WIDTH = 420;

/**
 * The image of the picked abyat, over the page: a sheet from the bottom on phones, a dialog on
 * wide windows. It's made as this opens, from the card drawn out of sight, because a browser lets
 * a page share only straight after a tap. Then Share (the apps, and browsers that can share
 * files), Copy image and Download (the web). Shared, the reader is back on the poem; ✕ goes back
 * to the picked abyat.
 */
export function SharePreview() {
  const share = useShare();
  if (!share.showing || !share.picked) return null;
  return <Preview picked={share.picked} />;
}

function Preview({ picked }: { picked: readonly number[] }) {
  const share = useShare();
  const { bundle } = useListening();
  const { palette, lang, rtl, start } = useSettings();
  const type = useType();
  const layout = useLayout();
  const insets = useSafeAreaInsets();
  const card = useRef<HostInstance>(null);
  const [image, setImage] = useState<CardImage | null>(null);
  const [failed, setFailed] = useState(false);
  // What a button just did, said on it for a moment: the image copied, or a share or copy that failed.
  const [said, setSaid] = useState<"imageCopied" | "shareFailed" | "copyFailed" | null>(null);
  const [room, setRoom] = useState<{ w: number; h: number } | null>(null);
  // The sheet without the image (its head, buttons and padding, however they wrap): the image takes what's left.
  const [chrome, setChrome] = useState<number | null>(null);
  const size = imageSize(share.shape);
  const name = `shawared-${bundle.poem.id}-${picked.join("-")}.png`;
  const about = `${abyatCount(picked.length, lang)} · ${imageTitle(bundle, lang).text}`;

  const open = useRef(true);
  useEffect(
    () => () => {
      open.current = false;
    },
    [],
  );
  const make = () => {
    setFailed(false);
    if (!card.current) return;
    makeImage(card.current, size, name).then(
      (made) => (open.current ? setImage(made) : releaseImage(made)),
      () => open.current && setFailed(true),
    );
  };
  useEffect(() => () => void (image && releaseImage(image)), [image]);
  useEffect(() => {
    if (!said) return;
    const id = setTimeout(() => setSaid(null), 2000);
    return () => clearTimeout(id);
  }, [said]);

  const aspect = size.height / size.width;
  const shown = room && chrome !== null ? Math.max(0, Math.min(room.w - 2 * space.xl, MAX_WIDTH, (room.h - MARGIN - chrome) / aspect)) : 0;
  const frameH = Math.round(shown * aspect);
  const [can] = useState(imageActions);
  useEscape(true, share.hide);
  const send = () =>
    image &&
    shareImage(image, t(lang, "shareVerses")).then(
      (sent) => sent && share.stop(),
      () => setSaid("shareFailed"),
    );
  const copy = () =>
    image &&
    copyImage(image).then(
      () => setSaid("imageCopied"),
      () => setSaid("copyFailed"),
    );

  return (
    <Modal transparent animationType="fade" statusBarTranslucent onRequestClose={share.hide}>
      <View
        style={[styles.overlay, layout.style(frame.overlay)]}
        onLayout={({ nativeEvent: { layout: l } }: LayoutChangeEvent) => setRoom({ w: l.width, h: l.height })}
      >
        <Pressable
          accessibilityLabel={t(lang, "close")}
          onPress={share.hide}
          style={[StyleSheet.absoluteFill, { backgroundColor: palette.shadow }]}
        />
        <View style={styles.offstage} pointerEvents="none" aria-hidden>
          <ShareCard ref={card} picked={picked} shape={share.shape} onReady={make} />
        </View>
        <Dir
          dir={rtl ? "rtl" : "ltr"}
          role="dialog"
          aria-modal
          aria-label={t(lang, "imageOf")}
          onLayout={({ nativeEvent: { layout: l } }: LayoutChangeEvent) => {
            const without = Math.round(l.height) - frameH;
            if (chrome === null || Math.abs(without - chrome) > 1) setChrome(without);
          }}
          style={[
            styles.sheet,
            layout.style(frame.sheet),
            { backgroundColor: palette.raise, borderColor: palette.line, paddingBottom: layout.value(space.xl + insets.bottom, space.xl) },
          ]}
        >
          <View style={styles.head}>
            <View style={styles.titles}>
              <View style={styles.title}>
                <Nuqta />
                <Text style={[type.bodyStrong, { color: palette.fg, textAlign: start }]}>{t(lang, "imageOf")}</Text>
              </View>
              <Text numberOfLines={1} style={[type.caption, { color: palette.muted, textAlign: start }]}>
                {about}
              </Text>
            </View>
            <IconButton icon="close" label={t(lang, "close")} onPress={share.hide} size={40} iconSize={18} />
          </View>
          {
            <View style={[styles.frame, { width: shown, height: frameH, borderColor: palette.line, backgroundColor: palette.bg }]}>
              {image ? (
                <Image source={{ uri: image.uri }} accessibilityLabel={about} style={StyleSheet.absoluteFill} />
              ) : (
                <View style={styles.waiting}>
                  <Text style={[type.label, { color: palette.muted, textAlign: "center" }]}>
                    {t(lang, failed ? "imageFailed" : "makingImage")}
                  </Text>
                  {failed && <Button label={t(lang, "retry")} onPress={make} />}
                </View>
              )}
            </View>
          }
          <View style={styles.actions}>
            {can.share && (
              <Button
                icon="share"
                label={t(lang, said === "shareFailed" ? said : "share")}
                onPress={() => void send()}
                strong
                disabled={!image}
              />
            )}
            {can.copy && (
              <Button
                icon={said === "imageCopied" ? "check" : "copy"}
                label={t(lang, said === "imageCopied" || said === "copyFailed" ? said : "copyImage")}
                onPress={() => void copy()}
                strong={!can.share}
                disabled={!image}
              />
            )}
            {can.download && (
              <Button icon="download" label={t(lang, "downloadImage")} onPress={() => image && downloadImage(image)} disabled={!image} />
            )}
          </View>
        </Dir>
      </View>
    </Modal>
  );
}

const frame = {
  overlay: responsive(
    { justifyContent: "flex-end" as const, alignItems: "stretch" as const },
    { justifyContent: "center" as const, alignItems: "center" as const },
  ),
  sheet: responsive(
    { borderTopLeftRadius: 22, borderTopRightRadius: 22, borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottomWidth: 0 },
    { borderTopLeftRadius: 22, borderTopRightRadius: 22, borderBottomLeftRadius: 22, borderBottomRightRadius: 22, borderBottomWidth: 1 },
  ),
};

const styles = StyleSheet.create({
  overlay: { flex: 1 },
  // Out of sight, but laid out and painted, so it can be drawn into the image.
  offstage: { position: "absolute", top: 0, left: -10000 },
  sheet: {
    alignItems: "center",
    gap: space.xl,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    paddingTop: space.l,
    paddingHorizontal: space.xl,
  },
  head: { alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: space.m },
  titles: { flex: 1, minWidth: 0, gap: space.s },
  title: { flexDirection: "row", alignItems: "center", gap: space.m },
  frame: { borderWidth: 1, borderRadius: 10, overflow: "hidden" },
  waiting: { flex: 1, alignItems: "center", justifyContent: "center", gap: space.l, padding: space.xl },
  actions: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: space.s },
});
