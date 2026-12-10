import { NextResponse } from "next/server";
import { getDeveloperToken } from "./token";

export const dynamic = "force-dynamic";

const CACHE_KEY_URL = "https://persn.dev/__cache/apple-music/recent-tracks";
const EDGE_CACHE_CONTROL = "public, max-age=30";
const BROWSER_CACHE_CONTROL = "no-cache";

interface AppleMusicSong {
  id: string;
  type: string;
  attributes?: {
    name: string;
    artistName: string;
    albumName?: string;
    url?: string;
    artwork?: {
      url: string;
      width: number;
      height: number;
    };
  };
  relationships?: {
    catalog?: { data: AppleMusicSong[] };
  };
}

// Avoid 502/504 for upstream failures: Cloudflare replaces those bodies with
// its own plain-text error page, hiding the JSON error from the client.

// Explicitly include library plays and their public catalog metadata.
const RECENT_TRACKS_URL =
  "https://api.music.apple.com/v1/me/recent/played/tracks?limit=5&types=songs,library-songs&include[library-songs]=catalog";
const DEV_TOKEN_CHECK_URL =
  "https://api.music.apple.com/v1/catalog/us/charts?types=songs&limit=1";

async function getAppleErrorMessage(response: Response) {
  let errorDetail = "";
  try {
    const body = (await response.json()) as {
      errors?: Array<{ detail?: string; title?: string }>;
      error?: string;
    };
    const detail =
      body?.errors?.[0]?.detail ?? body?.errors?.[0]?.title ?? body?.error;
    if (typeof detail === "string") errorDetail = detail;
  } catch {
    // fall back to status text
  }
  return errorDetail || response.statusText || "Unknown Apple Music API error";
}

export async function GET() {
  const userToken = process.env.APPLE_MUSIC_USER_TOKEN;

  if (!userToken) {
    return NextResponse.json(
      { error: "Apple Music user token not configured" },
      { status: 500 }
    );
  }

  const edgeCache =
    typeof caches !== "undefined"
      ? (caches as unknown as { default?: Cache }).default
      : undefined;
  const cacheRequest = new Request(CACHE_KEY_URL);

  if (edgeCache) {
    const cached = await edgeCache.match(cacheRequest);
    if (cached) {
      const headers = new Headers(cached.headers);
      headers.set("Cache-Control", BROWSER_CACHE_CONTROL);
      headers.set("X-Apple-Music-Cache", "HIT");
      return new Response(cached.body, {
        status: cached.status,
        headers,
      });
    }
  }

  try {
    const developerToken = await getDeveloperToken();

    const response = await fetch(RECENT_TRACKS_URL, {
      headers: {
        Authorization: `Bearer ${developerToken}`,
        "Music-User-Token": userToken,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      const appleError = await getAppleErrorMessage(response);

      if (response.status === 401 || response.status === 403) {
        const devTokenCheck = await fetch(DEV_TOKEN_CHECK_URL, {
          headers: { Authorization: `Bearer ${developerToken}` },
          cache: "no-store",
        });

        if (devTokenCheck.ok) {
          return NextResponse.json(
            {
              error:
                "Apple Music sync needs to be reauthorized. The stored APPLE_MUSIC_USER_TOKEN is no longer valid.",
            },
            { status: 503 }
          );
        }
      }

      console.error("Apple Music API request failed", {
        status: response.status,
        detail: appleError,
      });

      return NextResponse.json(
        { error: `Apple Music API request failed: ${appleError}` },
        { status: 503 }
      );
    }

    const data = (await response.json()) as { data?: AppleMusicSong[] };
    const songs: AppleMusicSong[] = data.data ?? [];

    const tracks = songs.map((song) => {
      const catalogSong = song.type === "library-songs"
        ? song.relationships?.catalog?.data?.[0]
        : undefined;
      const attributes = { ...song.attributes, ...catalogSong?.attributes };

      return {
        id: catalogSong?.id ?? song.id,
        name: attributes.name ?? "Unknown song",
        artist: attributes.artistName ?? "Unknown artist",
        album: attributes.albumName ?? "",
        artworkUrl: attributes.artwork?.url
          ? attributes.artwork.url.replace("{w}", "440").replace("{h}", "440")
          : "",
        paletteUrl: attributes.artwork?.url
          ? attributes.artwork.url.replace("{w}", "64").replace("{h}", "64")
          : "",
        // Uploaded or unmatched library songs may have no public catalog URL.
        trackUrl: attributes.url ?? null,
      };
    });

    const body = JSON.stringify(tracks);

    if (edgeCache) {
      const cacheEntry = new Response(body, {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": EDGE_CACHE_CONTROL,
        },
      });
      await edgeCache.put(cacheRequest, cacheEntry).catch(() => {});
    }

    return new Response(body, {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": BROWSER_CACHE_CONTROL,
        "X-Apple-Music-Cache": "MISS",
      },
    });
  } catch (error) {
    console.error("Failed to fetch Apple Music data", error);
    return NextResponse.json(
      { error: "Failed to fetch music data" },
      { status: 500 }
    );
  }
}
