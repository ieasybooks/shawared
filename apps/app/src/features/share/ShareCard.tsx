import type { PoemBundle, UiLang } from "@shawared/contracts";
import { palettes } from "@shawared/design";
import { useRef, useState, type Ref } from "react";
import { StyleSheet, Text, View, type HostInstance, type TextStyle } from "react-native";
import { Nuqta } from "../../components/ui/controls";
import { Dir } from "../../components/ui/Dir";
import { CoverTile, GirihStrip } from "../../components/ui/Girih";
import { Icon } from "../../components/ui/Icon";
import { Half } from "../../components/ui/Measure";
import { useSettings } from "../../lib/settings";
import { shareVerseType, typeFor, useType } from "../../lib/type";
import { translatedTitle, translationOf, useListening } from "../listening/state";
import { ASPECT, withGaps, type Shape } from "./selection";

/** The image is drawn this wide and saved at twice that, 1080 pixels, the width the apps share at. */
const CARD_WIDTH = 540;
const CARD_SCALE = 2;
/** 60 pixels in the image: a little larger than the poem page on a phone the image fills. */
const VERSE_MAX = 30;
const VERSE_MIN = 22;
const NO_TRANSLATION = { pair: null, sentence: null };

/** The poem's title as the image names it: translated where the reader's language has it, else the Arabic in «». */
export function imageTitle(bundle: PoemBundle, lang: UiLang): { text: string; arabic: boolean } {
  const translated = translatedTitle(bundle.sources, lang);
  return translated ? { text: translated, arabic: false } : { text: `«${bundle.poem.title}»`, arabic: true };
}

export const imageSize = (shape: Shape) => ({
  width: CARD_WIDTH * CARD_SCALE,
  height: Math.round(CARD_WIDTH * ASPECT[shape]) * CARD_SCALE,
});

/**
 * The picture of the picked abyat, drawn as the page draws them, with their translations when
 * the page shows them, always on the day's paper and at its own size whatever the system's text
 * size. The verses take the largest size up to VERSE_MAX that fits the shape; `onReady` says when
 * they have it.
 */
export function ShareCard({
  picked,
  shape,
  ref,
  onReady,
}: {
  picked: readonly number[];
  shape: Shape;
  ref: Ref<HostInstance>;
  onReady: () => void;
}) {
  const { bundle, ordered, trOn } = useListening();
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
    <View
      ref={ref}
      testID="share-card"
      collapsable={false}
      style={[styles.card, { height: imageSize(shape).height / CARD_SCALE, backgroundColor: ink.bg }]}
    >
      <View style={styles.band}>
        <GirihStrip height={12} />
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
            const { pair, sentence } = trOn ? translationOf(ordered, n) : NO_TRANSLATION;
            const half = (h: 1 | 2) => (
              <View style={{ gap: Math.round(size * 0.2) }}>
                <Half
                  text={h === 1 ? bayt.sadr : bayt.ajuz}
                  kashida={poem.kashida[`${n}.${h}`]}
                  measure={poem.measure}
                  style={verseStyle}
                  side={pair || sentence ? "center" : h === 1 ? "start" : "end"}
                  fixed
                />
                {pair && (
                  <Text allowFontScaling={false} style={trStyle}>
                    {pair[h - 1]}
                  </Text>
                )}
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
                {sentence && (
                  <Text allowFontScaling={false} style={trStyle}>
                    {sentence}
                  </Text>
                )}
              </View>
            );
          })}
        </Dir>
      </View>
      <Dir dir={lang === "ar" ? "rtl" : "ltr"} style={[styles.foot, { borderTopColor: ink.line }]}>
        <View style={styles.who}>
          <Text
            numberOfLines={2}
            allowFontScaling={false}
            style={[(title.arabic ? typeFor("ar") : type).shareTitle, { color: ink.fg, textAlign: start }]}
          >
            {title.text}
          </Text>
          <Text numberOfLines={1} allowFontScaling={false} style={[type.sharePoet, { color: ink.muted, textAlign: start }]}>
            {poet.name}
          </Text>
        </View>
        <Dir dir="ltr" style={styles.brand}>
          <Text allowFontScaling={false} style={[type.shareSite, { color: ink.muted }]}>
            shawared.com
          </Text>
          <CoverTile size={46} radius={10} />
        </Dir>
      </Dir>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: CARD_WIDTH, paddingTop: 44, paddingHorizontal: 44, paddingBottom: 32, gap: 24, overflow: "hidden" },
  band: { position: "absolute", top: 0, left: 0, right: 0 },
  room: { flex: 1, justifyContent: "center" },
  between: { alignItems: "center", justifyContent: "center" },
  foot: { flexDirection: "row", alignItems: "center", gap: 16, borderTopWidth: 1, paddingTop: 16 },
  who: { flex: 1, minWidth: 0, gap: 8 },
  brand: { flexDirection: "row", alignItems: "center", gap: 12 },
});
