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

The legal routes /impressum/ and /datenschutz/ are drafts, not final legal advice. The owner approved the name, sole-proprietorship designation, postal code/city/country, VAT identification number and existing contact details; only those approved details are included. Hosting/forms via Netlify, mail via Microsoft 365, and absence of analytics, tracking, additional integrations and automated decisions have also been confirmed. **Do not merge or deploy this version to production until the missing street address and all remaining review blockers are resolved and the text has been approved.** Once approved, remove the draft banners, the noindex props and the draft-only sitemap filter.

- **Address blocker:** § 5 DDG and [IHK guidance](https://www.ihk.de/schwaben/produktmarken/recht-und-steuern/onlinerecht/impressum-547572) require an address at which legal service is possible; city/postal code alone do not suffice. Only the approved city/postal code/country are in the draft. Obtain explicit owner approval for the complete serviceable street address before publishing, not a private tax identifier.
- Confirm whether further applicable register, professional-authority, Wirtschafts-Identifikationsnummer, DPO and other legally required disclosures exist.
- Verify the Netlify account's contract party and applicable DPA/version, actual subprocessors, transfer mechanism/countries, notification recipients, hosting traffic log fields and retention, and Forms retention/deletion. The public DPA and Trust Center describe provider-wide commitments, not verified account settings.
- Verify Microsoft 365 subscription contract party and applicable DPA/version, tenant data location, subprocessors/cross-border safeguards under the applicable contract, mailbox retention policies (including Recoverable Items, archives and holds), and any additional recipients. Microsoft's published GDPR material describes SCC safeguards; do not assume any specific tenant's data geography or active policies.
- Confirm and implement an actual retention policy before changing the draft into a final privacy declaration. **Proposed policy for review, not currently enacted:** examine Netlify submissions monthly, remove duplicates after the required information is safely captured in the mailbox (suggest within 30 days), and remove ordinary concluded inquiries after a reasonable follow-up period (suggest 90 days). Document exceptions and preserve records actually required for contract claims and statutory tax/commercial retention. Keep only the shortest technically feasible hosting log interval needed for operations/security; record the actual provider setting, not a guessed duration. Verify Exchange deletion/recovery and hold settings before promising permanent deletion. Do not delete records or configure retention as part of this draft.
- Confirm the local theme preference storage basis under § 25 TDDDG.
- Review whether further disclosures apply (e.g. consumer dispute resolution or other sector-specific requirements).
- Verify contact form receipt in Netlify after permission to send a real test message, and after the approved deployment.

Primary references: [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [GDPR especially Article 13](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32016R0679), [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), [Netlify Forms data handling](https://docs.netlify.com/manage/forms/submissions/), [Netlify DPA](https://www.netlify.com/pdf/netlify-dpa.pdf/), [Netlify Trust Center](https://www.netlify.com/trust-center/), [Microsoft DPA](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA), [Microsoft GDPR safeguards](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr), [Microsoft Exchange retention](https://learn.microsoft.com/en-us/purview/retention-policies-exchange), [Microsoft Recoverable Items](https://learn.microsoft.com/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder), [BayLDA](https://www.lda.bayern.de/de/beschwerde.html).

## Deployment

The static `dist/` directory is deployed by the existing Netlify configuration. Keep the primary domain at https://itdudesolutions.de. Never publish unapproved legal drafts.
