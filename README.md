# IT Dude Solutions

Static bilingual business website for IT Dude Solutions, serving Regensburg and the surrounding region. Based on the MIT-licensed Astro Keel theme (see LICENSE).

## Development

Use Node.js 24 (`nvm use` with the committed `.nvmrc`). Astro requires at least Node.js 22.23.4; local clean install, checks and build passed on Node.js 24.24.0. Netlify reads `.nvmrc` from the site base directory to select the build runtime; verify that no conflicting `NODE_VERSION` override is set in Netlify. See [Netlify build dependencies](https://docs.netlify.com/build/configure-builds/manage-dependencies/).

```sh
npm ci
npm run check
npm run build
npm run preview
```

The existing English pages remain at /, /about/ and /contact/. German equivalents are at /de/, /de/ueber-uns/ and /de/kontakt/. The Astro sitemap and canonical URLs remain enabled. The site uses locally hosted fonts and both contact pages preserve the existing Netlify Forms form name and field names.

## Legal pages: review required before production deployment

The legal routes /impressum/ and /datenschutz/ are drafts, not final legal advice. They deliberately omit unconfirmed personal/legal information. **Do not merge or deploy this version to production until all draft placeholders have been resolved and the text has been approved.** Once approved, remove the draft banners, the noindex props and the draft-only sitemap filter.

- Verify provider's full name, legal form, serviceable business address, and applicable VAT/business identifier, register and authority disclosures. Do not copy private tax identifiers.
- Confirm Netlify contract party and Data Processing Agreement, subprocessors, international transfer safeguards, log retention, Forms deletion practices, mailbox provider and retention, notification recipients, possible site analytics and any GDPR Art. 22 processing.
- Confirm the local theme preference storage basis under § 25 TDDDG.
- Review whether further disclosures apply (e.g. consumer dispute resolution or other sector-specific requirements).
- Verify contact form receipt in Netlify after permission to send a real test message, and after the approved deployment.

Primary references: [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [GDPR especially Article 13](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32016R0679), [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), [Netlify Forms data handling](https://docs.netlify.com/manage/forms/submissions/), [Netlify DPA](https://www.netlify.com/pdf/netlify-dpa.pdf/), [BayLDA](https://www.lda.bayern.de/de/beschwerde.html).

## Deployment

The static `dist/` directory is deployed by the existing Netlify configuration. Keep the primary domain at https://itdudesolutions.de. Never publish unapproved legal drafts.
