# Your website without ChatGPT

Khojj's website runs in your GitHub and Cloudflare accounts. It does not call a
ChatGPT or OpenAI API and does not require this conversation to stay available.

## What is saved in GitHub

https://github.com/khojjstudios/KHOJJ-WEBSITE is the canonical source. The root
contains the current website code, website-ready photos and films, required
fonts and artwork, build configuration, deployment workflow and editing guides.
`archive/` preserves earlier prototypes; `archive/full-next-app` preserves the
earlier full Next.js application snapshot. Git history records published changes.

Another developer can clone the repository, follow `README.md` to preview it,
and use `EDITING_AND_LAUNCH.md` to make changes. Approved website changes pushed
to `main` are checked and deployed by GitHub Actions to the existing Cloudflare
Worker. This publishing connection runs independently of ChatGPT.

## What remains outside the repository

- Large original camera photographs and videos remain in your local media archive.
  GitHub contains the optimized website copies; see `STORAGE_AND_MEDIA.md` and
  `docs/media/pokkali.json`. Back up those original folders separately if you want
  another complete copy of the camera masters.
- Domain registration is in Squarespace. Hosting, DNS, HTTPS and DNSSEC settings
  are in Cloudflare. Keep access to those accounts.
- The publishing key is an encrypted GitHub Actions secret named
  `CLOUDFLARE_API_TOKEN`. Its value is deliberately excluded from code and ZIPs.
  The current restricted key expires December 29, 2027. A new developer can renew
  it through your Cloudflare account and replace the encrypted GitHub secret.
- Postbox messages are delivered to your Gmail inbox, not saved in GitHub.
  Its private TURNSTILE_SECRET stays in Cloudflare’s encrypted Worker settings;
  the public site key and all delivery code are backed up in this repository.
- Account passwords, two-factor recovery codes and browser preferences are not
  backed up in this public repository. No production database or private enquiry
  store has been provisioned for this website.

## Keeping your own copy

Clone the repository, or use GitHub's Code → Download ZIP for the current files.
A Git clone preserves history; a ZIP contains the chosen branch's current files.
Download `archive/full-next-app` separately if using ZIP downloads and you want
that earlier application too. Keep a separate copy of the original media folders.

You can remove ChatGPT's connected GitHub access when you no longer want it.
That is separate from the repository's GitHub Actions publishing key; removing
ChatGPT access does not require taking the website offline.
