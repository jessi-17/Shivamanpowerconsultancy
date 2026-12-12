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
  // Raw UAE entry permits uploaded as posters in /admin/offer (Gulf rails).
  /tsvw5oluzr5ffr8drvye/,
  /l9jendx3jvud0ec4uueu/,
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

/**
 * Visa posters uploaded to Cloudinary in /admin/offer that show visa numbers,
 * dates and MRZ lines (owner, 2026-12-12). Each one is a byte-for-byte copy of
 * a poster in /public, and those files are now blurred. Public pages show the
 * blurred local copy instead of the Cloudinary original. Keyed by Cloudinary
 * public id. New uploads should be blurred before they are uploaded.
 */
const BLURRED_COPIES: Record<string, string> = {
  zpmwyuds8z6x6q4fc3t1: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (15).jpeg",
  pghrrd64wowsleszyp0q: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (1).jpeg",
  ur3ylko4azckaczpwse0: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (13).jpeg",
  rzde5zum4go70dkrvdpi: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (12).jpeg",
  r8sfgawkizmon8otpovu: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (11).jpeg",
  gde0hfbeablhoq6auab2: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (10).jpeg",
  mqlc9j0u8ixzziv2zurm: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (9).jpeg",
  kllvjsdk0veu2ocvcfim: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (8).jpeg",
  lxrwkzmzzzr0qvcjchwk: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (7).jpeg",
  dgkgfuqtbie2yijwcqxk: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (6).jpeg",
  xy8ugj8wwziri5jsqmqu: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (5).jpeg",
  o8pjwcu4c56gowdoll6d: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (3).jpeg",
  v8x8fy0riqv1yvcnrx5k: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (2).jpeg",
  tyfllpxzfhllieish32n: "/WhatsApp Image 2026-05-09 at 5.07.06 PM (3).jpeg",
  fb1gmuwo0trkb49bcylz: "/WhatsApp Image 2026-05-09 at 5.04.42 PM.jpeg",
  c4gyma6hubckazyvzjqd: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (1).jpeg",
  cnjpmsrtfusbcsgjkcro: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (15).jpeg",
  ri89elyyn0zohy8r8rue: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (15).jpeg",
  pr32mggivdqcamcxv4ig: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (1).jpeg",
  bvj3aqirvm6eabuk3sn2: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (13).jpeg",
  zxonynyfm7viotkags71: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (12).jpeg",
  xolbc7p3rmlgzpqdahh3: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (11).jpeg",
  nklxxkq8xflnnaklaxc0: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (10).jpeg",
  dqo5ni0omgr1zroyewym: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (9).jpeg",
  dh5d3uqlg9l4hpcreo96: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (8).jpeg",
  k7bmdbaidsjmnekwru0c: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (7).jpeg",
  jszhd30ul7opuzbxnr20: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (6).jpeg",
  mocsnf2vjwt55t6mihvb: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (5).jpeg",
  tapoabvglcdjuehbzu7n: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (3).jpeg",
  liu5zd6xr0bolupvzpf8: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (2).jpeg",
  z0yvqxutjzvg1v8li6ak: "/WhatsApp Image 2026-05-09 at 5.07.06 PM (3).jpeg",
  fqetugqn8rf00ccamdvy: "/WhatsApp Image 2026-05-09 at 5.04.42 PM.jpeg",
  sajftkgxhgebruhpmj8t: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (1).jpeg",
  wtaqpsr3zmb5trjecga1: "/WhatsApp Image 2026-05-09 at 5.07.07 PM (15).jpeg",
};

/** The URL a public page should show for an admin image. */
export function publicImageUrl(url: string): string {
  if (!url || !url.includes("res.cloudinary.com")) return url;
  const id = url.match(/\/([A-Za-z0-9_-]+)\.(?:jpe?g|png|webp)$/i)?.[1];
  const local = id ? BLURRED_COPIES[id] : undefined;
  // Encode spaces and brackets so the path also works inside CSS url().
  return local ? encodeURI(local).replace(/\(/g, "%28").replace(/\)/g, "%29") : url;
}
