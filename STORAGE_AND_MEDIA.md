# Storage and media inventory

## Website media

`public/` contains the web-ready images, project films, fonts and logo artwork
used by the site, plus preserved brand/reference assets. Approved media mapping
is in `src/lib/approved-media.ts`. The publishing package includes the files
needed by the public pages and leaves internal review pages/archived clips out.
The source repository retains those historical assets.

All current web-ready files are below GitHub's ordinary per-file limit. A normal
Git checkout is sufficient; the production site does not depend on Git LFS or
an external media bucket.

## Raw originals

Raw files supplied during development remain in the owner's local camera/video
archive. They are not duplicated into the repository:

- 63 original Tideline photographs, approximately 832 MB total.
- 22 Pokkali photographs/edited variants remain in the supplied local folder. Nine distinct selections have full-size and smaller mobile WebP copies in `public/images/pokkali/`; their source mapping is in `docs/media/pokkali.json`. Source metadata is removed from those web copies.
- `Broke_Meals_Archive_1_V2.mov`, approximately 232 MB.
- `IMG_3725.mov`, approximately 45 MB.
- Original Broke Meals carousel MOVs, approximately 26 MB combined.

The large montage exceeds normal GitHub per-file limits. If raw-master backup is
wanted in GitHub later, plan Git LFS or a dedicated media archive separately.
The optimized films and selected photographs required by the website are included.

## Application data

No production database, object-storage bucket, account system or server-side
submission store has been provisioned. Earlier contact API code is preserved
in history; its ignored `data/postcards.jsonl` was local development storage.
No such data folder was found during this migration. Never commit real enquiries.
The current Cloudflare postbox sends notes to Gmail instead of storing them in
a website database. Gmail is the message record; see POSTBOX.md.

Browser storage contains preferences (motion, palette, sound and historic photo
picker choices). Those are not a hosted database. Approved photo choices have
already been incorporated in source.

## Preserved work

`archive/` holds earlier created prototypes and the direction/photo-review tool.
Its original absolute photo-folder symlink is replaced by an asset-source
manifest; the repository is portable across computers.

Local backup ZIPs, tar archives and Git bundles remain available separately.
They duplicate source/media and are intentionally not added inside this Git repo.
