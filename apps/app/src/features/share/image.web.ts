// The image of picked abyat on the web: the card drawn by the browser itself (SnapDOM paints the
// page's own HTML and fonts, so the Arabic joins as on the page), then shared where the browser
// can share files, copied where it can copy images, and downloaded anywhere.
import { snapdom } from "@zumer/snapdom";
import type { HostInstance } from "react-native";

export type CardImage = { uri: string; file: File };

/** What an image can do in this browser. Sharing files is the phones' and some desktops'. */
export function imageActions() {
  return {
    share: typeof navigator.canShare === "function" && navigator.canShare({ files: [new File([], "x.png", { type: "image/png" })] }),
    copy: typeof ClipboardItem !== "undefined" && typeof navigator.clipboard?.write === "function",
    download: true,
  };
}

/** Draws the card into a PNG of `size` pixels, named `name`. */
export async function makeImage(card: HostInstance, size: { width: number; height: number }, name: string): Promise<CardImage> {
  await document.fonts.ready;
  const blob = await snapdom.toBlob(card as unknown as HTMLElement, { format: "png", dpr: 1, ...size });
  return { uri: URL.createObjectURL(blob), file: new File([blob], name, { type: "image/png" }) };
}

/**
 * The browser's share sheet. It only opens while the tap that asked for it is fresh, so the
 * image is made before, when the preview opens. Resolves to whether the image went somewhere.
 */
export async function shareImage(image: CardImage, _title: string): Promise<boolean> {
  try {
    await navigator.share({ files: [image.file] });
    return true;
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError") return false;
    throw e;
  }
}

export async function copyImage(image: CardImage) {
  await navigator.clipboard.write([new ClipboardItem({ "image/png": image.file })]);
}

export function downloadImage(image: CardImage) {
  const a = document.createElement("a");
  a.href = image.uri;
  a.download = image.file.name;
  a.click();
}

export function releaseImage(image: CardImage) {
  URL.revokeObjectURL(image.uri);
}
