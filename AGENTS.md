<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Sanity CMS content trust boundary

CMS content from Sanity is currently treated as trusted input. For example, `home.bio` renders via `<PortableText value={home.bio} />` in `app/page.tsx`. This is safe today because Studio write access belongs only to Parsa (Jason has not yet been invited as an editor), and PortableText renders structured blocks through React rather than injecting raw HTML.

If Studio access is ever extended to additional editors, or a future field uses `dangerouslySetInnerHTML` or renders CMS strings as raw HTML, revisit this and sanitize before rendering.
