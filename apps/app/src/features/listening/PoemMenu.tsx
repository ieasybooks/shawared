import { useRef, useState } from "react";
import { View, type HostInstance } from "react-native";
import { IconButton } from "../../components/ui/controls";
import { Icon } from "../../components/ui/Icon";
import { Menu, MenuItem, MenuSeparator } from "../../components/ui/Menu";
import { t } from "../../lib/i18n";
import { useSettings } from "../../lib/settings";
import { ProgressRing, useDownloadControl, type DownloadablePoem } from "../saved/DownloadButton";
import { NewPlaylistDialog, PlaylistChoices } from "../saved/SavedButtons";
import { useListening } from "./state";

/**
 * A poem's actions on phones, behind ⋯ beside its heart: the translation, a playlist, the
 * download and the introduction. Wide windows show them as buttons. "Add to a playlist" opens
 * the playlists in the same menu; while the recording downloads, ⋯ wears the progress.
 */
export function PoemMenu({ poem, size, iconSize }: { poem: DownloadablePoem; size: number; iconSize: number }) {
  const { hasTranslation, trOn, setTrOn, hasAbout, showIntro } = useListening();
  const { palette, lang } = useSettings();
  const anchor = useRef<HostInstance>(null);
  const [shown, setShown] = useState<"actions" | "playlists" | null>(null);
  const [naming, setNaming] = useState(false);
  const download = useDownloadControl(poem);
  const close = () => setShown(null);
  const closeThen = (action: () => void) => () => {
    close();
    action();
  };
  return (
    <>
      <View ref={anchor} collapsable={false}>
        <IconButton
          icon="more"
          label={t(lang, "more")}
          onPress={() => setShown("actions")}
          pressed={shown !== null}
          size={size}
          iconSize={iconSize}
        />
        {download && download.progress !== null && <ProgressRing size={size} progress={download.progress} />}
      </View>
      {shown && (
        <Menu trigger={anchor} label={t(lang, shown === "actions" ? "more" : "addToPlaylist")} onClose={close}>
          {shown === "actions" ? (
            <>
              {hasTranslation && (
                <>
                  <MenuItem
                    role="switch"
                    icon="translation"
                    label={t(lang, "translation")}
                    checked={trOn}
                    onPress={closeThen(() => setTrOn(!trOn))}
                  />
                  <MenuSeparator />
                </>
              )}
              <MenuItem
                icon="listAdd"
                label={t(lang, "addToPlaylist")}
                onPress={() => setShown("playlists")}
                end={<Icon name="chevron" size={16} color={palette.muted} />}
              />
              {download && <MenuItem icon={download.icon} label={download.label} onPress={closeThen(download.press)} />}
              {hasAbout && <MenuItem icon="info" label={t(lang, "about")} onPress={closeThen(showIntro)} />}
            </>
          ) : (
            <>
              <MenuItem icon="back" label={t(lang, "addToPlaylist")} onPress={() => setShown("actions")} />
              <MenuSeparator />
              <PlaylistChoices poemId={poem.id} onNew={closeThen(() => setNaming(true))} />
            </>
          )}
        </Menu>
      )}
      <NewPlaylistDialog open={naming} poemId={poem.id} onClose={() => setNaming(false)} />
      {download?.dialog}
    </>
  );
}
