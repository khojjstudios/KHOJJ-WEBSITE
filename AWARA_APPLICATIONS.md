# Be an Awara: private applications

The invitation in the Awara journey and navigation opens `/awara/apply/`.
Its public questions are shared between the interface and server in
`src/lib/awara-application.mjs`. Edit those questions and limits together there.
The page uses the existing name doorway and multilingual wordmark.

## Open only around a real project

There is no standing work or membership intake. `awaraOpenCall` is currently
`null`, so the page shows “between open calls” and the server rejects all
application attempts with 410 before reading the body, verifying a bot token,
or sending email. Changing or caching the browser page cannot reopen it.

To open a call, supply the approved real project’s id, title, brief, roles,
dates/commitment, location, payment/expenses arrangement, and an ISO deadline
with timezone in `src/lib/awara-application.mjs`, then deploy. Empty/incomplete
briefs and past deadlines remain closed. The server enforces the deadline on
every request. The client also disables sending at expiry and preserves any
draft answers for copying. Redeploy with `null` to close a call early and show
the closed page immediately. After a deadline, redeploy to update static copy;
the server already blocks expired calls without waiting for that deployment.

Each form submits the active call id. A stale form cannot accidentally apply
to the next project. Tests supply synthetic briefs internally; requests cannot
override the call, its details, or deadline.

## What applicants share

- Name, reply email, a short description of their practice, and realistic availability.
- Four short answers: something they made and their role; a difficult moment
  and their response; fit/support needs for the actual project; and what they
  would clarify before beginning. There is no request to produce speculative
  work or a finished pitch for the application.
- An optional work link. A polished portfolio, CV, attachments and social
  following are not required. The server never fetches submitted links.
- An unchecked, required acknowledgement allowing Khojj to read the application
  and contact them about Awara. This is not permission to publish a profile.

## Privacy and delivery

`POST /api/awara-apply` sends plain text only to **fromkhojj@gmail.com**, with the
subject **Awara application — [project title] [unique reference]** so different
applicants are not merged into one Gmail thread. Call details come from trusted
site configuration, not the request. The verified sender remains
`postbox@letters.fromkhojj.com`; the validated applicant email is Reply-To.
The existing Cloudflare email binding, secret and rate limits are reused.
There is no new account, service, database or applicant directory.

Only form questions and website code are saved to GitHub. Answers are not
written into GitHub, static pages, URLs, cookies, browser storage, server logs,
or API receipts. The explicit submission is processed by Cloudflare and stored
as email in Khojj’s Gmail. The API offers no submission-reading endpoint and
always returns no-store/noindex responses. Gmail access controls determine who
can read the inbox; only grant access to the people handling applications.

The visitor can edit the name prefilled from their welcome. Sending the form
is the explicit step that shares it and the answers. Failed sends retain the
answers on the page; successful sends clear the form and show a private receipt.
Provider acceptance is required before success. A network timeout is an
unconfirmed send; retrying can produce a duplicate, as with the existing postbox.

Applicants can ask for deletion by emailing Khojj. Handle those requests in
Gmail, and do not copy application content into the public repository, issues,
or artist pages. Publishing an artist profile remains a separate conversation.
There is no automatic approval, public profile creation or marketing signup.
The general note postbox remains a separate contact form, not an application
or a promise of membership. No WhatsApp integration has been created.

## Review as people

Use the answers as a starting point for a conversation, not an automatic score.
Look for a concrete example, clarity about their own contribution, willingness
to learn or change course, mutual contribution, and a realistic first step.
An honest small example can tell more than a polished pitch. Beginners and
people working alone have room to answer every question.

Reply from Gmail to ask a specific follow-up or invite a conversation. Do not
promise a project, payment, membership or a response deadline that has not been
agreed. The availability question is explicitly not a commitment to unpaid work.

## Validation

The server checks origin, content type, body limits including streaming,
required fields, a single safe reply email, answer limits, allowed availability,
privacy acknowledgement, optional http/https link and a honeypot. Unknown fields
are rejected. Rate limits are shared with the postbox to protect the fixed inbox.
Turnstile must verify the exact hostname and `awara-application` action; postbox
tokens are not valid here. Failures do not send an email or expose the answers.

`pnpm test:postbox` runs application and existing note security/delivery tests.
Use clearly marked synthetic data for a live check, never real applicants’
answers in test fixtures or screenshots. Never save Turnstile tokens or private
credentials into the repository.

The initial live synthetic application was accepted by the Cloudflare email
binding and found in the Gmail mailbox addressed to fromkhojj@gmail.com before
the event-only policy was enabled. No real applicant’s information was used.
