# Search and AI discovery

The production site is https://fromkhojj.com/. These improvements help search engines and answer services understand the published work. They do not guarantee indexing, rankings, a knowledge panel, AI citations or a rich result.

## What is implemented

- Unique titles, descriptions, canonical URLs and Open Graph/Twitter sharing information for public pages. Each project uses its approved cover when available.
- A generated [sitemap](https://fromkhojj.com/sitemap.xml) containing the canonical public pages and selected project/research images. It excludes redirects, internal design pages and unfinished research holding pages. No fabricated modification dates are emitted.
- [robots.txt](https://fromkhojj.com/robots.txt) allows public pages and rendering assets to be crawled. This includes search and AI search crawlers covered by the wildcard. Existing Cloudflare security controls remain unchanged. No separate training policy was selected or changed in this work.
- Organization and WebSite JSON-LD, plus page information, breadcrumbs, project/research CreativeWorks, collection indexes and artist Persons. Facts come from the visible site. There is no invented business address, review/rating, ticket offer, event schedule or research finding.
- A direct, visible explanation of what Khojj is on the homepage, with the detailed explanation on About. Text and structured data are present in the static HTML; crawlers do not need to operate the animation or interactive map to read them.
- Ferments and cacao husk plastics remain accessible to visitors and linked from Labs, but use `noindex, follow` until their documentation is ready. Their `searchIndexable` flag is in `src/lib/inquiries.ts`.
- The production build checks the generated package with `scripts/check-seo.mjs`, so missing canonicals, duplicate titles, broken share assets and accidental indexing blocks fail before publishing.

## Owner setup after publishing

The HTTPS URL-prefix property has been created in the owner’s Search Console and ownership was automatically verified through the domain-name provider. Google successfully read the initial submitted sitemap and discovered its 20 pages. The current sitemap has 21 canonical pages after Awara gained its own note page; Google’s next read has not been checked. Bing has not yet been connected.


1. Sign in to [Google Search Console](https://search.google.com/search-console/) with the Google account Khojj will retain. Add `https://fromkhojj.com/` as a URL-prefix property, or use a Domain property for all subdomains/protocols.
2. Complete ownership verification. An HTML tag can be added through Next metadata; a Domain property requires the exact Google-issued DNS TXT value in Cloudflare. Do not put credentials or account access tokens in the repository. Public verification values are different from credentials, but must be copied exactly from the owner's console.
3. Submit `https://fromkhojj.com/sitemap.xml`. Use URL Inspection on the homepage, About, Tideline, Broke Meals and the Pokkali inquiry; request indexing for the important pages. Submission is not proof that a page is indexed.
4. Use [Bing Webmaster Tools](https://www.bing.com/webmasters/) to add the site and sitemap. If offered, import the verified Search Console property. Do not approve unrelated access scopes without reviewing them.
5. Check coverage, crawl errors, queries and actual visits after search engines have processed the pages. For AI search visibility, check the real robots response and any Cloudflare bot challenges if a particular service reports access problems. Do not disable security globally.

The site-side setup is complete independently of these owner-account actions. Search Console/Bing verification and submission require access to the owner's accounts; never describe them as complete unless the console confirms it.

## Editing without losing the setup

- Static page search copy: `src/lib/seo.ts` (`seoPages`). Keep claims consistent with what visitors can read.
- Projects and artists: continue editing `src/lib/content.ts`; metadata and sitemap entries follow those records.
- Labs: edit `src/lib/inquiries.ts`; set `searchIndexable: true` once a holding page has substantive, accurate documentation.
- Project/research sharing images: `src/lib/approved-media.ts`. Use only approved images with truthful descriptions.
- Domain changes: update `siteOrigin` in `src/lib/seo.ts`, the production domain/redirect configuration and the check script's expected origin together.
- Run `pnpm build:site` before publishing. `pnpm check:seo` can recheck an existing `dist` package.

Keep publishing useful original project records, field notes, properly described photographs and clear collaboration/contact details. Link to those pages from Khojj's Instagram and relevant genuine press/collaborator profiles. No keyword stuffing, hidden answer paragraphs, fabricated FAQs or purchased mentions are part of this setup.

## References

- [Google: AI features and website optimization](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) — standard search fundamentals apply; special AI text files are not required for Google's AI features.
- [Google: Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization) — helps identify the organization and its real details.
- [OpenAI crawler controls](https://developers.openai.com/api/docs/bots) — AI search crawling and model-training crawling are separate controls. Allowing access does not guarantee citation.

The Instagram reel supplied as a reference discusses plugging SEO/AEO/GEO skills into a coding assistant. This implementation uses the site's source and current primary documentation. No external SEO skill package or tracker was installed. The postbox separately uses Cloudflare’s Turnstile verification script; see POSTBOX.md.
