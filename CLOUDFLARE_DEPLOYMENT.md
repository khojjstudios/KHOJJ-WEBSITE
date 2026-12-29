> Historical launch notes. Current source and GitHub publishing instructions are in [DEPLOYMENT.md](DEPLOYMENT.md). Production remains on Cloudflare.

# Cloudflare deployment

This worktree contains the static deployment branch for Cloudflare:
`/Users/armaan/Documents/KhojjWebsite-preview/KhojjWebsite-static-fallback`.
The full Next.js / Netlify version stays in the sibling `KhojjWebsite-main` folder.

Run `pnpm build:cloudflare`, then publish `cloudflare-dist` through Cloudflare
Workers Static Assets. Cloudflare's current dashboard uses Workers for new static
uploads. The account is `studio@fromkhojj.com` and the intended Worker is
`fromkhojj-live`. Check the live dashboard before redeploying; an initial upload
attempt also created an incomplete `fromkhojj` target.

The browser upload artifact is `../backups/khojj-cloudflare-live.zip`.
Use the package script to reproduce the deployed file set. Unused brand previews
and archived short Broke Meals clips remain in source backups but are excluded
from the public deployment package. The approved project films stay included.

This build pre-renders all published pages, serves local images directly,
and includes security headers in `public/_headers`. It has no enquiry API;
contact uses the Instagram link. Future forms/ticketing need a backend integration.

Domain registration remains at Squarespace. On December 29, 2026 at approximately
05:50 UTC, Squarespace confirmed the custom nameservers were saved:

- aryanna.ns.cloudflare.com
- elliot.ns.cloudflare.com

The .com parent and Google DNS subsequently returned those Cloudflare nameservers.
Cloudflare's dashboard confirmed the zone is active at approximately 05:55 UTC.
Both authoritative nameservers return Cloudflare web addresses. The custom
domain launch passed HTTPS, page, media and redirect checks by 05:58 UTC.

The user authorized replacing the two imported Netlify web records. They were
removed from Cloudflare's pending zone and replaced by Worker-managed bindings
for `fromkhojj.com` and `www.fromkhojj.com`. Both bindings are visible in DNS.
All four existing TXT records and the DNS-only Domain Connect CNAME were preserved.

The user approved a temporary DNSSEC pause. Squarespace confirmed its old DNSSEC
was off at approximately 05:42 UTC, and the old DS was absent at the .com parent.
Cloudflare DNS signing has been enabled. Its new DS record is:

```text
fromkhojj.com. 3600 IN DS 2371 13 2 1CFA91C3BAC9C7EB77D387DD9D875CC7C8EFB4417926BEEBE32CE1F8FD8B85FE
```

The matching DS was saved at Squarespace after Cloudflare activation. The .com
parent published it, and Google DNS returned the Cloudflare A records with the
AD (authenticated data) flag at approximately 05:55 UTC. Both Cloudflare
authoritative servers publish signed DNSKEY records. Cloudflare's dashboard also confirmed: "Success! fromkhojj.com is protected
with DNSSEC." Some resolvers may retain earlier
delegation data for its previous TTL.

Cloudflare deployment is Ready, version bb18ad31, at
https://fromkhojj-live.studio-311.workers.dev. All main pages, both films and
security headers passed checks. Python's default User-Agent is blocked by
Cloudflare with error 1010; ordinary browser requests return 200.
The minimum visitor TLS version has been raised to TLS 1.2; TLS 1.3 is enabled.

## Verified live status — December 29, 2026, approximately 05:58 UTC

- `https://fromkhojj.com` and `https://www.fromkhojj.com` serve the static site
  from Cloudflare with valid certificate and hostname verification.
- The active managed certificate is issued by Google Trust Services (WE6),
  covers `fromkhojj.com` and `*.fromkhojj.com`, and expires February 27, 2027.
  Cloudflare manages renewal. Other redundant certificate orders may still show
  pending; the active certificate serves both required hostnames successfully.
- Always Use HTTPS is enabled. HTTP requests receive 301 redirects to HTTPS,
  retaining their path and query string, on both hostnames.
- Homepage, Tideline, Broke Meals, Itty Cora (`/chapters/kulam/`), contact and
  both approved films return 200 with the expected content type on both hosts.
- CSP, X-Frame-Options DENY, no-sniff, referrer and permissions headers are present.
- DNSSEC is restored at Squarespace using Cloudflare's DS. Google public DNS
  returned authenticated A answers for both hostnames, and Cloudflare's DNSSEC
  screen confirms success.

Checks connected directly to Cloudflare's authoritative A address with the real
hostname and normal TLS validation, because the local browser/DNS cache still
reached the previous Netlify site. Existing caches can take time to expire; do
not change DNS repeatedly to try to clear them. Keep the old Netlify deployment
available during propagation. The Cloudflare deployment itself passes the final
checks independently of those old cached answers.

Source build passed (30 pre-rendered routes). ESLint completed with zero errors
and four existing image-optimization warnings. GitHub remote backup has not yet
been configured; local full media/source and Git history backups are verified.


## Motion and intro update — December 29, 2026, 06:08 UTC

Published Worker version `51f46144-c096-464e-911b-8ae7948eaf77` at 100% traffic.
Motion starts on, including on devices requesting reduced motion. Visitors can
turn it off/on from the intro and footer; an explicit choice persists. The
control also works if browser storage is unavailable.

The cultural-studio intro now spans 320svh on desktop and 280svh on mobile,
with a longer hold on the studio statement. Its larger eye is centered on the
SVG ring at x=1010/1440, y=468/900. Desktop preview alignment differed by under
0.01px. The static package now includes brand/logo assets required by eye masks
and sharing metadata; internal brand previews remain excluded.

A temporary Individual Workers Editor token was limited to `fromkhojj-live`,
without zone/domain access. It uploaded and activated the version, then was
revoked; the account token screen confirmed no remaining tokens. The token was
not saved to disk, source or deployment configuration. Local publishing helpers
contain no credentials.

Both real-domain hostnames return HTML identical to this build directly from
Cloudflare. Homepage JavaScript assets and the eye SVG returned 200 and matched
the local build. The verification browser initially logged a chunk-load failure
on workers.dev, so finish interactive verification on a fresh page before
concluding that browser test. Local built-site on/off, remembered choice and
scroll animation tests passed, with device reduced motion enabled.

The old Netlify project's badge setting was switched OFF and saved. Netlify
confirmed "The badge is not shown on this project". A fresh custom-domain page
(`?refresh=badge-off`) also showed no badge while the local DNS cache still used
Netlify. No paid upgrade was made. Keep that old copy until DNS caches expire.
