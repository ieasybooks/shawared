import { useState } from "react";
import { View } from "react-native";
import { Icon } from "../../components/ui/Icon";
import { MenuButton, MenuItem, MenuSeparator } from "../../components/ui/Menu";
import { t } from "../../lib/i18n";
import { useSettings } from "../../lib/settings";
import { ProgressRing, useDownloadControl, type DownloadControl, type DownloadablePoem } from "../saved/DownloadButton";
import { toggleFav } from "../saved/actions";
import { NewPlaylistDialog, PlaylistChoices, useFavourite } from "../saved/SavedButtons";
import { useShare } from "../share/state";
import { useListening } from "./state";

/**
 * A poem's actions on phones, behind ⋯ beside its heart: the translation, sharing abyat as an
 * image, the favourite (the heart outside shows it too), a playlist, the download and the
 * introduction. Wide windows show them as buttons. While the recording downloads, ⋯ wears the
 * progress.
 */
export function PoemMenu({ poem, size, iconSize }: { poem: DownloadablePoem; size: number; iconSize: number }) {
  const { lang } = useSettings();
  const [naming, setNaming] = useState(false);
  const download = useDownloadControl(poem);
  return (
    <View>
      <MenuButton icon="more" label={t(lang, "more")} size={size} iconSize={iconSize}>
        <PoemChoices poemId={poem.id} download={download} onNewPlaylist={() => setNaming(true)} />
      </MenuButton>
      <ProgressRing size={size} progress={download?.progress ?? null} />
      <NewPlaylistDialog open={naming} poems={[poem.id]} onClose={() => setNaming(false)} />
      {download?.dialog}
    </View>
  );
}

function PoemChoices({ poemId, download, onNewPlaylist }: { poemId: string; download: DownloadControl | null; onNewPlaylist: () => void }) {
  const { hasTranslation, trOn, setTrOn, hasAbout, showIntro } = useListening();
  const share = useShare();
  const { palette, lang } = useSettings();
  const [playlists, setPlaylists] = useState(false);
  const favourite = useFavourite("poems", poemId);
  if (playlists)
    return (
      <>
        <MenuItem icon="back" label={t(lang, "back")} onPress={() => setPlaylists(false)} keepOpen />
        <MenuSeparator />
        <PlaylistChoices poemId={poemId} onNew={onNewPlaylist} />
      </>
    );
  return (
    <>
      {hasTranslation && (
        <>
          <MenuItem isSwitch icon="translation" label={t(lang, "translation")} checked={trOn} onPress={() => setTrOn(!trOn)} />
          <MenuSeparator />
        </>
      )}
      <MenuItem icon="share" label={t(lang, "shareVerses")} onPress={() => share.start()} />
      <MenuItem
        icon={favourite ? "heartFull" : "heart"}
        label={t(lang, favourite ? "removeFav" : "addFav")}
        onPress={() => void toggleFav("poems", poemId)}
      />
      <MenuItem
        icon="listAdd"
        label={t(lang, "addToPlaylist")}
        onPress={() => setPlaylists(true)}
        keepOpen
        end={<Icon name="chevron" size={16} color={palette.muted} />}
      />
      {download && <MenuItem icon={download.icon} label={download.label} onPress={download.press} />}
      {hasAbout && <MenuItem icon="info" label={t(lang, "about")} onPress={showIntro} />}
    </>
  );
}
