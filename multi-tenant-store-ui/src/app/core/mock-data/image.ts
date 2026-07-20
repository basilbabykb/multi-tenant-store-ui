/** Builds a sized Unsplash CDN URL from a photo id — used for mock product/category imagery. */
export function stockPhoto(photoId: string, width = 600): string {
  return `https://images.unsplash.com/photo-${photoId}?w=${width}&q=80&auto=format&fit=crop`;
}
