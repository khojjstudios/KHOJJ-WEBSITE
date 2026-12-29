# Historical Khojj website work

The live website source is at the repository root. These folders preserve earlier
created work for reference; they are not deployment roots or current design
instructions. Root build and publishing commands do not use these prototypes.

| Folder | Preserved work |
| --- | --- |
| `vite-prototype/` | Earlier React/Vite search-field experiment, interactive worlds, original eye artwork, shader, styles, local build settings and historical CI definition. Its `.github/workflows/ci.yml` is archived source and does not run as this repository's workflow. |
| `direction-sample/` | Standalone direction review, Gatherings mockup, typography/eye assets, and the Tideline photo-selection tool with 63 lightweight JPG thumbnails. |

The earlier full Next.js application is preserved on branch `archive/full-next-app`;
this archive does not duplicate the full production application or its media.
Read historical READMEs in that context: previous approval status, placeholder
content and hosting instructions may have been superseded by the current site.

## Original photographs and other masters

The historical photo picker originally used a computer-specific symlink to the
full-resolution Tideline photograph folder. That symlink is intentionally not
included. `direction-sample/photo-review/ASSET_SOURCES.json` replaces it with a
portable filename inventory and relative setup instructions. The thumbnails are
included; full-resolution preview links need separately preserved JPG originals
placed in the optional ignored `photo-review/originals/` directory. The web-ready
photographs used by the live site are already in the root `public/` directory.

Browser-only photo-picker selections were not exported from anyone's browser.
The approved selections used on the live website are preserved in its source
media maps. Motion, sound and palette preferences are browser preferences, not
server-side storage or a database.

Raw photo/video masters, dependency folders, generated builds, environment files,
credentials, local publishing helpers and duplicate deployment/Git backup archives
are excluded here. No reusable visualization deliverables were present in the
separate visualization output folder at the time of this archive.

Font assets are preserved from the earlier user-provided local collection. Keep
existing font usage subject to its applicable web-use licence; this archive does
not grant additional redistribution rights.
