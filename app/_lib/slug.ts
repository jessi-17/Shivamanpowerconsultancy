/**
 * Blog URL slugs.
 *
 * A slug typed in the admin may arrive as a path or a full URL
 * ("/blog/my-post", "https://site/blog/my-post/"). The site adds "/blog/"
 * itself, so a stored "/blog/my-post" produced links to "/blog//blog/my-post"
 * and a 404. normalizeSlug turns any of those into "my-post".
 */
export function normalizeSlug(raw: unknown): string {
  if (typeof raw !== "string") return "";
  let s = raw.trim().toLowerCase();
  s = s.replace(/^https?:\/\/[^/]+/, ""); // drop scheme + domain
  s = s.split(/[?#]/)[0]; // drop query and hash
  const parts = s.split("/").filter(Boolean);
  while (parts.length > 0 && parts[0] === "blog") parts.shift(); // drop leading "blog/" (also "blog/blog/")
  s = parts.length ? parts[parts.length - 1] : "";
  return s.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** Slug generated from a post title ("UAE/Dubai jobs" -> "uae-dubai-jobs"). */
export function titleToSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
