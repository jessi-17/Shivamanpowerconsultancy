/**
 * Content hidden from the public website.
 *
 * Any admin-managed blog post or demand whose text matches one of these
 * patterns is left out of public pages, listings, tickers and the sitemap.
 * It is NOT deleted: it stays in the database and remains visible and
 * editable in the admin panel. Remove a pattern to make that content public
 * again.
 *
 * Only use this from public read paths (readPublicBlogs / readPublicDemands).
 * Never filter inside readBlogs/readDemands: admin saves write the full list
 * back, so filtering there would permanently delete the hidden items.
 */
const HIDDEN_FROM_PUBLIC: RegExp[] = [/guam/i];

export function isHiddenFromPublic(item: unknown): boolean {
  const text = JSON.stringify(item ?? "");
  return HIDDEN_FROM_PUBLIC.some((pattern) => pattern.test(text));
}

/**
 * Images that must never show on public pages (owner, 2026-12-12): raw visa
 * and entry-permit documents with a client's photo, document numbers and MRZ.
 * Some are copies uploaded as posters in /admin/offer, so Cloudinary ids are
 * listed too. Admin data is not changed: filter only on public read paths.
 */
const HIDDEN_IMAGES: RegExp[] = [
  /guam/i,
  /5\.07\.06 PM\.jpeg/,
  /5\.07\.07 PM \(4\)\.jpeg/,
  /y280lrp3orjgoacgnoxe/,
  /vura3yp3rz9ngfln4edw/,
];

export function isHiddenImage(url: string | null | undefined): boolean {
  if (!url) return false;
  let decoded = url;
  try {
    decoded = decodeURI(url);
  } catch {
    /* keep the raw url */
  }
  return HIDDEN_IMAGES.some((pattern) => pattern.test(decoded));
}
