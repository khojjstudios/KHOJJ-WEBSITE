# Netlify support request — submitted

Status: Netlify request #1278517 submitted through the support form. Confirmation reply and full diagnostic details sent from the verified Netlify account address on December 29, 2026. Waiting for the support agent response.

Subject: Reset stuck TLS provisioning for fromkhojj.com — DNS and HTTP-01 checks pass

Hello Netlify Support,

Please investigate and reset/re-trigger the stuck certificate provisioning job for this project:

- Project: `fromkhojj` / https://fromkhojj.netlify.app
- Site ID: `ed2a9fcb-906b-4a3f-94d7-6e96e30553de`
- Custom domains: `fromkhojj.com` and `www.fromkhojj.com`
- DNS provider: Squarespace external DNS (not Netlify DNS)

The website is deployed and serves correctly over HTTP, but HTTPS on both custom domains presents a certificate that fails hostname validation.

Verified on December 29, 2026:

- All four authoritative Squarespace nameservers, Google DNS and Cloudflare DNS return `fromkhojj.com A 75.2.60.5`.
- `www.fromkhojj.com CNAME fromkhojj.netlify.app` is present consistently.
- There are no additional apex A/AAAA records, no conflicting HTTPS record, and no CAA restriction.
- DNSSEC remains enabled at Squarespace; Google and Cloudflare validate the apex response (AD flag).
- Let's Debug HTTP-01 reports All OK for both names:
  - https://letsdebug.net/fromkhojj.com/3372831
  - https://letsdebug.net/www.fromkhojj.com/3372832
- Netlify's Verify DNS configuration reports success.
- `GET /api/v1/sites/ed2a9fcb-906b-4a3f-94d7-6e96e30553de/ssl` returns `null`.
- Certificate provisioning returns HTTP 422 with `{"error":"bad dns for custom domain"}`.
- Attempting to refresh the primary domain configuration is blocked with: "We're provisioning a certificate for your site, you cannot change custom domains until that process completes". No primary-domain change was applied.

Could you inspect the domain validation/cache and reset the stuck provisioning state, then issue the Netlify-managed certificate covering both names? Please retain `fromkhojj.com` as primary and the existing Free plan.

Thank you,
Armaan Essa
