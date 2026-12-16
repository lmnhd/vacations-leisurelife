import GoogleImages from "google-images";

const apiKey = process.env.GOOGLE_SEARCH_API_KEY || "";
const id = process.env.GOOGLE_SEARCH_ENGINE_ID || "";

// Initialize client only if both API key and search engine ID are available
let client: GoogleImages | null = null;
if (id && apiKey) {
  try {
    client = new GoogleImages(id, apiKey);
  } catch (error) {
    console.error("Failed to initialize GoogleImages client:", error);
    client = null;
  }
}

type GoogleImageResult = {
  searchQuery: string;
  type: string;
  width: number;
  height: number;
  thumbnail: string;
  url: string;
};

// In-process cache only. No external database
// may sit in the path of page rendering.
const CACHE_TTL_MS = 1000 * 60 * 60 * 24;
const imageCache = new Map<string, { images: GoogleImageResult[]; expiresAt: number }>();

export async function getGoogleImage(query: string, numResults: number): Promise<GoogleImageResult[]> {
  if (!client) {
    console.warn("Google Images client not initialized - using Pexels fallback");
    return [];
  }

  const cached = imageCache.get(query);
  if (cached && cached.expiresAt > Date.now() && cached.images.length >= numResults) {
    return cached.images.slice(0, numResults);
  }

  try {
    const images = await client.search(query);
    const result: GoogleImageResult[] = images.slice(0, numResults).map((image) => ({
      searchQuery: query,
      type: image.type,
      width: image.width,
      height: image.height,
      thumbnail: image.thumbnail.url,
      url: image.url,
    }));
    imageCache.set(query, { images: result, expiresAt: Date.now() + CACHE_TTL_MS });
    return result;
  } catch (error) {
    console.error("Error fetching Google images:", error);
    return [];
  }
}
