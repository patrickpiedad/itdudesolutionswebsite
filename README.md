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

## Legal pages: operational follow-up

The legal routes /impressum/ and /datenschutz/ reflect the owner's approved disclosures and retention approach, not a legal-compliance certification. The owner approved the name, sole-proprietorship designation, complete business address, VAT identification number and existing contact details; only those approved details are included. Hosting/forms via Netlify, mail via Microsoft 365, and absence of analytics, tracking, additional integrations and automated decisions have also been confirmed. The owner approved publication. The provider-specific account checks below remain open; do not describe them as independently verified.

- Business address: the owner explicitly approved the complete street address for publication, and it is now included on both legal pages. Review remaining obligations under [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html) and [IHK guidance](https://www.ihk.de/schwaben/produktmarken/recht-und-steuern/onlinerecht/impressum-547572) periodically. Do not copy private tax identifiers.
- Confirm whether further applicable register, professional-authority, Wirtschafts-Identifikationsnummer, DPO and other legally required disclosures exist.
- Verify the Netlify account's contract party and applicable DPA/version, actual subprocessors, transfer mechanism/countries, notification recipients, hosting traffic log fields and retention, and Forms retention/deletion. The public DPA and Trust Center describe provider-wide commitments, not verified account settings.
- Verify Microsoft 365 subscription contract party and applicable DPA/version, tenant data location, subprocessors/cross-border safeguards under the applicable contract, mailbox retention policies (including Recoverable Items, archives and holds), and any additional recipients. Microsoft's published GDPR material describes SCC safeguards; do not assume any specific tenant's data geography or active policies.
- **Owner-approved retention approach:** review concluded ordinary inquiries after 90 days and delete those no longer necessary; review Netlify submissions monthly and securely delete duplicates within 30 days once required information is preserved. Preserve records actually required for contract claims and statutory retention. Retain hosting logs only as technically necessary for operations/security; record the actual provider setting. Verify Exchange deletion/recovery and hold settings. Operational implementation remains to be verified; no records were deleted and no provider settings were changed.
- Confirm the local theme preference storage basis under § 25 TDDDG.
- Review whether further disclosures apply (e.g. consumer dispute resolution or other sector-specific requirements).
- Verify contact form receipt in Netlify after permission to send a real test message, and after the approved deployment.

Primary references: [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [GDPR especially Article 13](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32016R0679), [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), [Netlify Forms data handling](https://docs.netlify.com/manage/forms/submissions/), [Netlify DPA](https://www.netlify.com/pdf/netlify-dpa.pdf/), [Netlify Trust Center](https://www.netlify.com/trust-center/), [Microsoft DPA](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA), [Microsoft GDPR safeguards](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr), [Microsoft Exchange retention](https://learn.microsoft.com/en-us/purview/retention-policies-exchange), [Microsoft Recoverable Items](https://learn.microsoft.com/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder), [BayLDA](https://www.lda.bayern.de/de/beschwerde.html).

## Deployment

The static `dist/` directory is deployed by the existing Netlify configuration. Keep the primary domain at https://itdudesolutions.de. Review and approve subsequent changes before production publication.
