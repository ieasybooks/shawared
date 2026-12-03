import { describe, expect, it } from "vitest";
import { recordingSite } from "./recordingSite";

describe("recordingSite", () => {
  it("names the sites the recordings come from", () => {
    expect(recordingSite("https://www.youtube.com/watch?v=HZNJvvQM1Zc")).toBe("youtube");
    expect(recordingSite("https://youtu.be/HZNJvvQM1Zc")).toBe("youtube");
    expect(recordingSite("https://audio.islamweb.net/audio/info/411008?tab=nasheedv")).toBe("islamweb");
    expect(recordingSite("https://islamhouse.com/ar/audios/115305/")).toBe("islamhouse");
  });

  it("leaves other addresses unnamed", () => {
    expect(recordingSite("https://example.com/youtube.com")).toBeNull();
    expect(recordingSite("https://notyoutube.com/watch")).toBeNull();
    expect(recordingSite("not a url")).toBeNull();
  });
});
