import { useState, type ReactNode } from "react";
import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { IconButton } from "../../components/ui/controls";
import { Dialog } from "../../components/ui/Dialog";
import type { IconName } from "../../components/ui/Icon";
import { canDownload, cancel, download, remove, useDownload } from "../../lib/downloads";
import { t } from "../../lib/i18n";
import { useSettings } from "../../lib/settings";

/** A poem, its recording's audio key, and the languages its text comes in. */
export type DownloadablePoem = { id: string; title: string; audio: string | undefined; langs: readonly string[] };

export type DownloadControl = {
  /** How far a download under way got (0 to 1, -1 before its size is known), or null. */
  progress: number | null;
  done: boolean;
  icon: IconName;
  label: string;
  /** Starts the download, stops it, or asks before removing it. */
  press: () => void;
  /** The question removing asks: render it wherever the control is. */
  dialog: ReactNode;
};

/**
 * Downloading a poem's recording to listen to offline: what to show for it now and what a tap
 * does. Null on the web, which streams, and for a poem without a recording.
 */
export function useDownloadControl(poem: DownloadablePoem): DownloadControl | null {
  const { lang } = useSettings();
  const key = poem.audio;
  const { done, progress } = useDownload(key);
  const [asking, setAsking] = useState(false);
  if (!canDownload || !key) return null;
  const dialog = (
    <Dialog
      open={asking}
      title={t(lang, "removeDownload")}
      message={t(lang, "removeDownloadAsk", { title: poem.title })}
      confirm={t(lang, "delete")}
      onConfirm={() => remove(key)}
      onClose={() => setAsking(false)}
    />
  );
  if (progress !== null)
    return {
      progress,
      done,
      icon: "close",
      label: progress >= 0 ? t(lang, "downloadingPct", { p: Math.round(progress * 100) }) : t(lang, "downloading"),
      press: () => cancel(key),
      dialog,
    };
  return {
    progress,
    done,
    icon: done ? "downloaded" : "download",
    label: t(lang, done ? "removeDownload" : "download"),
    press: () => (done ? setAsking(true) : void download(poem.id, key, poem.langs)),
    dialog,
  };
}

/** The download control as a button, ringed with its progress while it downloads. */
export function DownloadButton({ poem, size = 38, iconSize = 21 }: { poem: DownloadablePoem; size?: number; iconSize?: number }) {
  const { palette } = useSettings();
  const control = useDownloadControl(poem);
  if (!control) return null;
  const downloading = control.progress !== null;
  return (
    <View>
      <IconButton
        icon={control.icon}
        label={control.label}
        pressed={downloading ? undefined : control.done}
        onPress={control.press}
        size={size}
        iconSize={downloading ? iconSize * 0.7 : iconSize}
        color={control.done ? palette.accent : palette.muted}
      />
      {downloading && <ProgressRing size={size} progress={control.progress!} />}
      {control.dialog}
    </View>
  );
}

/** A ring around a round button, filled as far as a download got; a quarter while its size is unknown. */
export function ProgressRing({ size, progress }: { size: number; progress: number }) {
  const { palette } = useSettings();
  const r = size / 2 - 3;
  const c = 2 * Math.PI * r;
  const shown = progress >= 0 ? progress : 0.25;
  return (
    <View pointerEvents="none" style={{ position: "absolute", top: 0, start: 0, width: size, height: size }}>
      <Svg width={size} height={size} style={{ transform: [{ rotate: "-90deg" }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={palette.line} strokeWidth={2} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={palette.accent}
          strokeWidth={2}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c * shown} ${c}`}
        />
      </Svg>
    </View>
  );
}
