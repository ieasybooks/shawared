import type { PoemBundle, UiLang } from "@shawared/contracts";
import { palettes, tile } from "@shawared/design";
import { useRef, useState, type Ref } from "react";
import { StyleSheet, Text, View, type HostInstance, type TextStyle } from "react-native";
import { Nuqta } from "../../components/ui/controls";
import { Dir } from "../../components/ui/Dir";
import { CoverTile } from "../../components/ui/Girih";
import { TilePattern } from "../../components/ui/girihPattern";
import { Icon } from "../../components/ui/Icon";
import { Measure, shownWords } from "../../components/ui/Measure";
import { useSettings } from "../../lib/settings";
import { shareVerseType, typeFor, useType } from "../../lib/type";
import { useListening } from "../listening/state";
import { ASPECT, withGaps, type Shape } from "./selection";

/** The image is drawn this wide and saved at twice that, 1080 pixels, the width the apps share at. */
export const CARD_WIDTH = 540;
export const CARD_SCALE = 2;
/** 60 pixels in the image: a little larger than the poem page on a phone the image fills. */
const VERSE_MAX = 30;
const VERSE_MIN = 22;

/** The poem's title as the image names it: its translation on English pages when it has one, else the Arabic in «». */
export function imageTitle(bundle: PoemBundle, lang: UiLang): { text: string; arabic: boolean } {
  const translated = lang === "en" ? bundle.sources.find((s) => s.title)?.title : undefined;
  return translated ? { text: translated, arabic: false } : { text: `«${bundle.poem.title}»`, arabic: true };
}

/** The card's size in pixels, by shape. */
export const imageSize = (shape: Shape) => ({
  width: CARD_WIDTH * CARD_SCALE,
  height: Math.round(CARD_WIDTH * ASPECT[shape]) * CARD_SCALE,
});

/**
 * The picture of the picked abyat, always on the day's paper: each set to the poem's measure
 * with its kashida, as on the page, the sadr at the start and the ajuz at the end; a rhombus
 * between abyat that follow each other and ⋯ where some are left out; translations under the
 * halves when the page shows them. Under them the poem's title and poet, and the site with the
 * cover tile. The verses take the largest size up to VERSE_MAX that fits the shape; `onReady`
 * says when they have it.
 */
export function ShareCard({
  picked,
  shape,
  translated,
  ref,
  onReady,
}: {
  picked: number[];
  shape: Shape;
  translated: boolean;
  ref: Ref<HostInstance>;
  onReady: () => void;
}) {
  const { bundle, ordered } = useListening();
  const { lang, start } = useSettings();
  const type = useType();
  const [size, setSize] = useState(VERSE_MAX);
  const room = useRef(0);
  const used = useRef(0);
  const ready = useRef(false);
  const fit = () => {
    if (ready.current || !room.current || !used.current) return;
    if (used.current > room.current && size > VERSE_MIN)
      setSize(Math.max(VERSE_MIN, Math.min(size - 1, Math.floor((size * room.current) / used.current))));
    else {
      ready.current = true;
      onReady();
    }
  };

  const { verse, translation } = shareVerseType(size);
  const { poem, poet } = bundle;
  const title = imageTitle(bundle, lang);
  const ink = palettes.day;
  const verseStyle: TextStyle = { ...verse, color: ink.fg };
  const trStyle: TextStyle = { ...translation, color: ink.muted, textAlign: "center", writingDirection: "ltr" };

  return (
    <View ref={ref} collapsable={false} style={[styles.card, { height: imageSize(shape).height / CARD_SCALE, backgroundColor: ink.bg }]}>
      <View style={styles.band}>
        <TilePattern cell={12} faded={false} />
      </View>
      <View
        style={styles.room}
        onLayout={(e) => {
          room.current = e.nativeEvent.layout.height;
          fit();
        }}
      >
        <Dir
          dir="rtl"
          lang="ar"
          onLayout={(e) => {
            used.current = e.nativeEvent.layout.height;
            fit();
          }}
        >
          {withGaps(picked).map(({ n, afterGap }, i) => {
            const bayt = poem.abyat.find((b) => b.n === n)!;
            const tr = translated ? ordered.find((s) => s.abyat[n]?.translation)?.abyat[n]?.translation : undefined;
            const pair = Array.isArray(tr) ? tr : null;
            const sentence = typeof tr === "string" ? tr : null;
            const half = (h: 1 | 2) => (
              <View style={{ gap: Math.round(size * 0.2) }}>
                <View style={[styles.line, { justifyContent: pair || sentence ? "center" : h === 1 ? "flex-start" : "flex-end" }]}>
                  <Measure measure={poem.measure} size={size}>
                    {shownWords(h === 1 ? bayt.sadr : bayt.ajuz, poem.kashida[`${n}.${h}`]).map((w, k) => (
                      <Text key={k} style={verseStyle}>
                        {w}
                      </Text>
                    ))}
                  </Measure>
                </View>
                {pair && <Text style={trStyle}>{pair[h - 1]}</Text>}
              </View>
            );
            return (
              <View key={n} style={{ gap: pair ? Math.round(size * 0.4) : 0 }}>
                {i > 0 && (
                  <View style={[styles.between, { height: Math.round(size * 1.1) }]}>
                    {afterGap ? (
                      <Icon name="more" size={Math.round(size * 0.7)} color={ink.muted} />
                    ) : (
                      <Nuqta size={Math.round(size * 0.2)} color={ink.line2} />
                    )}
                  </View>
                )}
                {half(1)}
                {half(2)}
                {sentence && <Text style={trStyle}>{sentence}</Text>}
              </View>
            );
          })}
        </Dir>
      </View>
      <Dir dir={lang === "ar" ? "rtl" : "ltr"} style={[styles.foot, { borderTopColor: ink.line }]}>
        <View style={styles.who}>
          <Text numberOfLines={2} style={[(title.arabic ? typeFor("ar") : type).shareTitle, { color: ink.fg, textAlign: start }]}>
            {title.text}
          </Text>
          <Text numberOfLines={1} style={[type.sharePoet, { color: ink.muted, textAlign: start }]}>
            {poet.name}
          </Text>
        </View>
        <Dir dir="ltr" style={styles.brand}>
          <Text style={[type.shareSite, { color: ink.muted }]}>shawared.com</Text>
          <CoverTile size={46} radius={10} />
        </Dir>
      </Dir>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: CARD_WIDTH, paddingTop: 44, paddingHorizontal: 44, paddingBottom: 32, gap: 24, overflow: "hidden" },
  band: { position: "absolute", top: 0, left: 0, right: 0, height: 12, backgroundColor: tile.bg, overflow: "hidden" },
  room: { flex: 1, justifyContent: "center" },
  line: { flexDirection: "row" },
  between: { alignItems: "center", justifyContent: "center" },
  foot: { flexDirection: "row", alignItems: "center", gap: 16, borderTopWidth: 1, paddingTop: 16 },
  who: { flex: 1, minWidth: 0, gap: 8 },
  brand: { flexDirection: "row", alignItems: "center", gap: 12 },
});
