---
title: Feedback endpoint
description: The private endpoint used by Katlendar's in-app feedback form.
---

## Endpoint

The app sends reports to:

```text
POST https://katlendar.date/api/feedback
```

The endpoint accepts JSON and returns a report identifier:

```json
{
  "ok": true,
  "report_id": "KAT-7F3M2Q"
}
```

The current implementation delivers reports through Cloudflare Email Service.
It does not store reports or create public GitHub issues.

## Secrets

The Worker needs the Cloudflare Email Service binding plus these variables:

- `EMAIL`: the `send_email` binding declared in `wrangler.jsonc`
- `FEEDBACK_TO`: the private address that receives reports
- `FEEDBACK_FROM`: an onboarded sender, for example `feedback@katlendar.date`

Onboard `katlendar.date` under Cloudflare Email Service → Email Sending, verify
the destination address, then set the two addresses as Worker variables. The
Free plan requires the destination address to be verified.

```text
npx wrangler secret put FEEDBACK_TO
npx wrangler secret put FEEDBACK_FROM
```

The production endpoint returns `503` until the binding and both addresses are configured. That is
intentional: a report must not claim to have been sent when delivery is not
available.

## Privacy

Nothing of a report may reach the logs. The Worker logs only the error code when
delivery fails, and `redact_query_string` in `wrangler.jsonc` removes everything
after the `?` of an address, because 0.1.0-beta.10 and earlier put the report's
text there for `/issues/new`. Cloudflare's own traffic analytics still keeps a
sample of requests with the full address for 31 days, and the Worker can't turn
that off. Later versions put the text after a `#`, which browsers keep to
themselves: `public/issues/new.html` hands it on to GitHub. The privacy
statement says so in sections 9 and 10.

The endpoint accepts the user's message, an optional reply address, and small
technical fields. The app must never send `data.json`, calendar or task text,
OAuth tokens, private calendar links, keyring values, or arbitrary environment
variables.

The report endpoint is not an authenticated API. A desktop application cannot
keep a client secret. It therefore validates fields, caps the request at 64 KiB,
and should receive rate limiting before public release. A future version can put
reports on a Cloudflare Queue and store them in D1 for retry and triage.
