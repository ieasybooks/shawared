// The image of picked abyat in the apps: a PNG file drawn from the card's view, handed to the
// system's share sheet, which also saves it to the photos. The web's version is image.web.ts.
import * as Sharing from "expo-sharing";
import { PixelRatio, Platform, Share, type HostInstance } from "react-native";
import { captureRef } from "react-native-view-shot";

export type CardImage = { uri: string };

/** What an image can do here besides being shared: nothing; the share sheet has the rest. */
export const imageActions = () => ({ share: true, copy: false, download: false });

export async function makeImage(card: HostInstance, size: { width: number; height: number }, _name: string): Promise<CardImage> {
  // iOS draws the capture in points at the screen's scale; Android counts pixels.
  const scale = Platform.OS === "ios" ? PixelRatio.get() : 1;
  return {
    uri: await captureRef(card, { format: "png", quality: 1, result: "tmpfile", width: size.width / scale, height: size.height / scale }),
  };
}

/**
 * Opens the share sheet. Resolves to whether the image went somewhere: iOS tells; Android's
 * chooser doesn't, so there closing it counts as sharing.
 */
export async function shareImage(image: CardImage, title: string): Promise<boolean> {
  if (Platform.OS === "ios") return (await Share.share({ url: image.uri })).action === Share.sharedAction;
  await Sharing.shareAsync(image.uri, { mimeType: "image/png", dialogTitle: title });
  return true;
}

export async function copyImage(_image: CardImage) {}
export function downloadImage(_image: CardImage) {}
/** The file stays: an app it was shared with may still be reading it. The system clears its cache. */
export function releaseImage(_image: CardImage) {}
