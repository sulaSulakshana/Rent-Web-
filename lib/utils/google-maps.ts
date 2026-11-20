function createEmbedUrl(query: string) {
  const url = new URL("https://www.google.com/maps");
  url.searchParams.set("q", query);
  url.searchParams.set("output", "embed");
  return url.toString();
}

function isGoogleMapsHost(hostname: string) {
  return (
    hostname === "google.com" ||
    hostname.endsWith(".google.com") ||
    hostname === "google.lk" ||
    hostname.endsWith(".google.lk")
  );
}

export function getGoogleMapsEmbedUrl(
  mapUrl: string | null | undefined,
  address: string | null | undefined
) {
  const input = mapUrl?.trim();
  const iframeSource = input?.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
  const candidate = iframeSource || input;
  let parsedUrl: URL | null = null;

  if (candidate) {
    try {
      parsedUrl = new URL(candidate);
    } catch (error) {
      if (!(error instanceof TypeError)) {
        throw error;
      }
    }
  }

  if (
    parsedUrl?.protocol === "https:" &&
    isGoogleMapsHost(parsedUrl.hostname.toLowerCase())
  ) {
    if (/^\/maps\/embed(?:\/|$)/.test(parsedUrl.pathname)) {
      return parsedUrl.toString();
    }

    const query =
      parsedUrl.searchParams.get("q") ||
      parsedUrl.searchParams.get("query") ||
      parsedUrl.pathname.match(/^\/maps\/(?:place|search)\/([^/]+)/i)?.[1];

    if (query) {
      const decodedQuery = new URLSearchParams(`q=${query}`).get("q");
      if (decodedQuery) {
        return createEmbedUrl(decodedQuery);
      }
    }
  }

  const fallbackAddress = address?.trim();
  return fallbackAddress ? createEmbedUrl(fallbackAddress) : null;
}
