# Unpublished AcademicPages placeholders

Stock AcademicPages demo content moved here so it is not built, linked, or
included in the sitemap/feed, while remaining easy to restore.

`_config.yml` excludes this entire `_unpublished/` directory from the site build.

## Contents

### First cleanup (Talks / Teaching / Blog / Guide)
- `talks/` → restore to `_talks/`
- `teaching/` → restore to `_teaching/`
- `posts/` → restore to `_posts/`
- `pages/talks.html`, `teaching.html`, `year-archive.html`, `markdown.md`
  → `_pages/`
- `pages-zh/*` → `_pages/zh/`

### Second cleanup (other published leftovers)
- `markdown_generator/` → restore to repo root `markdown_generator/`
- `talkmap-static/` → restore to repo root `talkmap/`
- `talkmap.ipynb`, `talkmap.py` → restore to repo root
- `pages/talkmap.html` → `_pages/talkmap.html`
- `pages/archive-layout-with-content.md` → `_pages/`
- `pages/non-menu-page.md` → `_pages/`
- `pages/terms.md` → `_pages/`
- `pages/page-archive.html` → `_pages/`
- `pages/collection-archive.html` → `_pages/`
- `pages/category-archive.html` → `_pages/`
- `pages/tag-archive.html` → `_pages/`
- `files/paper*.pdf`, `files/slides*.pdf` → `files/`

## Restore a section

1. Move the matching files back to their original locations (paths above).
2. If restoring Talks / Teaching / Blog / Guide, re-add the nav entry in
   `_data/navigation.yml`.
3. Replace placeholder body content with real entries before publishing.
