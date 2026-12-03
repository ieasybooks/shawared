import { space } from "@shawared/design";
import { LegendList, type LegendListRef } from "@legendapp/list/react-native";
import { useIsFocused } from "expo-router";
import { Activity, createContext, Fragment, useContext, useMemo, useRef, useState, type ReactElement, type ReactNode } from "react";
import { Platform, ScrollView, StyleSheet, Text, View, type HostInstance } from "react-native";
import { Nuqta } from "../../components/ui/controls";
import { useSettings } from "../../lib/settings";
import { useType } from "../../lib/type";
import { Only, responsive, useLayout } from "../../lib/responsive";
import { useHydrated } from "../../lib/viewport";
import { GirihBand } from "../../components/ui/Girih";
import { Sidebar } from "../navigation/Sidebar";
import { TopBar, WideToolbar } from "../navigation/TopBar";
import { MiniPlayer } from "../player/MiniPlayer";
import { GlobalPlayerBar } from "../player/PlayerBar";

/** The page's list, for a row dragged in it (`features/saved/Reorder`): where it is, and scrolling it. */
export type ListScroll = {
  /** The list's top and bottom in the window. */
  bounds: () => Promise<{ top: number; bottom: number } | null>;
  /** How far it is scrolled, and how far it can be. */
  offset: () => number;
  max: () => number;
  scrollTo: (offset: number) => void;
  /** Holds the list still while a finger drags in it. The web needs nothing: the grip takes no touch scrolling. */
  hold: (held: boolean) => void;
};

const ListScrollContext = createContext<ListScroll | null>(null);

/** The list of the page this is drawn in, or null outside a `ListPage`. */
export const useListScroll = () => useContext(ListScrollContext);

/**
 * A page whose body is a long list, rendered only as far as it is on screen.
 *
 * Phones get the top bar (back, the title, the settings); wide windows get the site header,
 * with back and the title at the top of the page. Pages opened from another (`back`) are
 * outside the tabs, so they carry the mini player themselves. The list is a column at most
 * `maxWidth` wide, centred.
 */
export function ListPage<T>({
  title,
  back,
  lead,
  header,
  footer,
  data,
  renderItem,
  keyOf,
  empty,
  maxWidth = 760,
  estimatedItemSize = 80,
  headerGap = space.l,
}: {
  title?: string;
  /** Opened from another page: a back button. */
  back?: boolean;
  /** In the phone's top bar instead of a title (the wordmark at home). */
  lead?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  data: readonly T[];
  /** `index` is the item's place in `data`: lists leave the first item's top rule off. */
  renderItem: (item: T, index: number) => ReactElement;
  keyOf: (item: T) => string;
  empty?: string;
  maxWidth?: number;
  estimatedItemSize?: number;
  /** Gap after the header. A trailing 44px control row already supplies its own breathing room. */
  headerGap?: number;
}) {
  const { palette, start } = useSettings();
  const type = useType();
  const layout = useLayout();
  const hydrated = useHydrated();
  const focused = useIsFocused();
  const listRef = useRef<LegendListRef>(null);
  const boxRef = useRef<HostInstance>(null);
  const [held, setHeld] = useState(false);
  const scroll = useMemo<ListScroll>(
    () => ({
      bounds: () =>
        new Promise((resolve) => {
          const box = boxRef.current;
          if (!box) resolve(null);
          else box.measureInWindow((_x, y, _w, h) => resolve({ top: y, bottom: y + h }));
        }),
      offset: () => listRef.current?.getState().scroll ?? 0,
      max: () => {
        const state = listRef.current?.getState();
        return state ? Math.max(0, state.contentLength - state.scrollLength) : 0;
      },
      scrollTo: (offset) => void listRef.current?.scrollToOffset({ offset, animated: false }),
      hold: Platform.OS === "web" ? () => {} : setHeld,
    }),
    [],
  );
  // The virtual list positions rows across its full width and ignores padding on itself.
  const column = [styles.column, { maxWidth: maxWidth + 2 * space.xl }];
  const rowOf = (item: T, at: number) => <View style={column}>{renderItem(item, at)}</View>;
  const top = (
    <View testID="list-header" style={[column, styles.head, layout.style(headTop), { paddingBottom: headerGap }]}>
      {title && (
        <Only on="wide">
          <View style={styles.titleRow}>
            <Text accessibilityRole="header" style={[type.pageTitle, styles.title, { color: palette.fg, textAlign: start }]}>
              {title}
            </Text>
          </View>
        </Only>
      )}
      {header}
    </View>
  );
  const none = empty ? (
    <View style={[column, styles.empty]}>
      <Text style={[type.control, styles.center, { color: palette.muted }]}>{empty}</Text>
    </View>
  ) : null;
  const foot = (
    <>
      {footer && <View style={column}>{footer}</View>}
      <View testID="list-footer" style={styles.foot} />
    </>
  );
  // Clear, so the girih band at the top of the page shows through.
  const style = { flex: 1, backgroundColor: "transparent" };

  // The virtual list draws rows only once it has measured itself, which a page rendered ahead
  // of time never does. So the server, and the browser while it picks the page up, draw every
  // row of the page's data (a short slice), and the virtual list takes over right after.
  const list = !hydrated ? (
    <ScrollView style={style}>
      {top}
      {data.length ? data.map((item, i) => <Fragment key={keyOf(item)}>{rowOf(item, i)}</Fragment>) : none}
      {foot}
    </ScrollView>
  ) : (
    <LegendList
      ref={listRef}
      style={style}
      data={data}
      keyExtractor={keyOf}
      renderItem={({ item, index }) => rowOf(item, index)}
      estimatedItemSize={estimatedItemSize}
      recycleItems={false}
      ListHeaderComponent={top}
      ListEmptyComponent={none}
      ListFooterComponent={foot}
      {...(Platform.OS === "web" ? {} : { keyboardShouldPersistTaps: "handled" as const, scrollEnabled: !held })}
    />
  );
  return (
    <PageFrame title={title} back={back} lead={lead}>
      {/* A hidden web route measures every row at zero. Pause the list's layout effects
          until the route returns, preserving its rows and scroll position for Back. */}
      <ListScrollContext value={scroll}>
        <View ref={boxRef} style={styles.listBox}>
          {Platform.OS === "web" && hydrated ? <Activity mode={focused ? "visible" : "hidden"}>{list}</Activity> : list}
        </View>
      </ListScrollContext>
    </PageFrame>
  );
}

/**
 * A page's frame. Phones: the top bar above, and the mini player below on pages outside the
 * tabs (the tabs' own bar carries it on theirs). Wide windows: the sidebar at the start, and the
 * page's column beside it, with the girih band and the toolbar at its top and the player bar
 * along its bottom.
 */
export function PageFrame({
  title,
  back,
  lead,
  children,
}: {
  title?: string | undefined;
  back?: boolean | undefined;
  lead?: ReactNode;
  children: ReactNode;
}) {
  const { palette } = useSettings();
  const layout = useLayout();
  return (
    <View style={[styles.frame, layout.style(frameDir), { backgroundColor: palette.bg }]}>
      <Only on="wide">
        <Sidebar />
      </Only>
      <View style={styles.pageColumn}>
        <Only on="wide">
          <GirihBand />
          <WideToolbar back={back} about={!!lead && !title} />
        </Only>
        <Only on="phone">
          <TopBar back={back} title={title} lead={lead} />
        </Only>
        {children}
        <Only on="wide">
          <GlobalPlayerBar />
        </Only>
        {back && (
          <Only on="phone">
            <MiniPlayer docked />
          </Only>
        )}
      </View>
    </View>
  );
}

const frameDir = responsive({ flexDirection: "column" as const }, { flexDirection: "row" as const });

/**
 * The opening lines of a person's or a meter's page, under its title: the name in Arabic
 * (in full, or under an English title), then short facts.
 */
export function DetailFacts({ arabic, children }: { arabic?: string | null | undefined; children?: ReactNode }) {
  const { palette, start } = useSettings();
  const type = useType();
  if (!arabic && !children) return null;
  return (
    <View style={styles.facts}>
      {arabic && <Text style={[type.nameAr, styles.rtl, { color: palette.muted, textAlign: start }]}>{arabic}</Text>}
      {children}
    </View>
  );
}

export function SectionHead({ title, count, action }: { title: string; count?: string; action?: ReactNode }) {
  const { palette } = useSettings();
  const type = useType();
  return (
    <View style={styles.section}>
      <Nuqta size={8} />
      <Text style={[type.heading, { color: palette.fg }]}>{title}</Text>
      {count && <Text style={[type.label, { color: palette.muted }]}>{count}</Text>}
      {action}
    </View>
  );
}

const headTop = responsive({ paddingTop: space.s }, { paddingTop: space.xs });
const styles = StyleSheet.create({
  frame: { flex: 1 },
  pageColumn: { flex: 1, minWidth: 0, minHeight: 0 },
  listBox: { flex: 1, minHeight: 0 },
  // Auto margins centre it in the list, whose header sits in a block rather than a flex box.
  column: { width: "100%", marginHorizontal: "auto", paddingHorizontal: space.xl },
  head: { gap: space.l },
  titleRow: { flexDirection: "row", alignItems: "center", gap: space.s },
  title: { flex: 1 },
  // Spaced on its box: a text's own padding would undo its ink trim.
  empty: { paddingVertical: space.xxl },
  center: { textAlign: "center" },
  foot: { height: space.xxl },
  facts: { gap: space.m },
  rtl: { writingDirection: "rtl" },
  section: { flexDirection: "row", alignItems: "center", gap: space.l, paddingTop: space.l },
});
