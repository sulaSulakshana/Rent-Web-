import { describe, expect, it } from "vitest";
import { getGoogleMapsEmbedUrl } from "./google-maps";

describe("getGoogleMapsEmbedUrl", () => {
  it("preserves a valid Google Maps embed URL", () => {
    const embedUrl = "https://www.google.com/maps/embed?pb=example";

    expect(getGoogleMapsEmbedUrl(embedUrl, "Colombo")).toBe(embedUrl);
  });

  it("converts a Google Maps place URL to an embed URL", () => {
    expect(
      getGoogleMapsEmbedUrl(
        "https://www.google.com/maps/place/Colombo+Sri+Lanka/",
        null
      )
    ).toBe(
      "https://www.google.com/maps?q=Colombo+Sri+Lanka&output=embed"
    );
  });

  it("uses the business address for invalid or non-Google URLs", () => {
    expect(getGoogleMapsEmbedUrl("/maps", "Colombo, Sri Lanka")).toBe(
      "https://www.google.com/maps?q=Colombo%2C+Sri+Lanka&output=embed"
    );
    expect(
      getGoogleMapsEmbedUrl("https://example.com/maps/embed", "Colombo")
    ).toBe("https://www.google.com/maps?q=Colombo&output=embed");
  });

  it("returns null when no usable URL or address is configured", () => {
    expect(getGoogleMapsEmbedUrl("/maps", null)).toBeNull();
  });
});
