# Unpublished AcademicPages placeholders

These files are the stock AcademicPages demo content that used to appear under
Talks, Teaching, Blog Posts, and Guide (English + Chinese listing pages).

They were moved here so they are not built, listed, linked, or included in the
sitemap/feed, while remaining easy to restore.

## Restore a section

1. Move the matching files back to their original locations:
   - `talks/` → `_talks/`
   - `teaching/` → `_teaching/`
   - `posts/` → `_posts/`
   - `pages/talks.html` → `_pages/talks.html`
   - `pages/teaching.html` → `_pages/teaching.html`
   - `pages/year-archive.html` → `_pages/year-archive.html`
   - `pages/markdown.md` → `_pages/markdown.md`
   - `pages-zh/*-zh.md` → `_pages/zh/`
2. Re-add the nav entry in `_data/navigation.yml` (English titles; the Chinese
   site uses the same top nav and language switch).
3. Replace placeholder body content with real entries before publishing.
