<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the piizu page (public/piizu/) static; uploaded media uses CDN asset pointers, and standalone exports resolve these to local assets so they work on any static host.
- Keep the static landing template; quote submissions call a dedicated same-origin TanStack server route backed by an INSERT-only Cloud table so visitors cannot read customer data. Saving requests requires the hosted service, not a standalone static host.
- Send quote notifications through the server-only notification module after a successful new insert, using the fixed recipient and event-derived idempotency key; email failures must preserve the saved request, and duplicate IDs must not resend altered data. Never create an email queue or claim delivery before sending succeeds.
- Every landing form submission (anything but a fully empty form) fires the Google Ads form conversion and the Meta Lead once, then hands off to WhatsApp with the composed message, whether or not the save endpoint answered (8 s limit); only claim the order was saved when the backend confirms it.
- Piizu page copy: always capitalize the product words Tapete(s), Capacho(s) and Passadeira(s), and write the brand as on the logo, "pii-zü" (keep piizu only in URLs, e-mail, domain and file names).
- Production (piizu.com.br) is deployed automatically by a Cloudflare Worker connected to GitHub on every push to main; no Lovable Publish step is needed.
- Piizu: the Kapazi seal always appears with its text "Distribuidor autorizado Indústria Kapazi" (header, footer, quote section), next to the pii-zü copper/black logo and the Kapazi Cooperkap logo at the same height.
- Every public HTML page (public/**/index.html, privacidade.html, any new landing) must carry the same head block as public/piizu/index.html: Google tag AW-17662893947 (consent default + gtag('js') + config), piizuAds/piizuLead and the Meta Pixel 1688511512871069; pages with WhatsApp links or quote forms also fire the 'Contato' conversion and Meta Lead on those clicks.
- Exception: public/googleee197a2b23cc6093.html is the Google Search Console verification file; keep it exactly as is (no tags, no edits) and never delete it.
- "Monte o seu Tapete" (public/piizu/assets/montador.js) sends through window.piizuEnvia, shared with the quote form. Customer logos go to the private, unlisted quote-logos bucket (migration 0004) and open only by their random link, for 90 days; if the upload fails, the message asks for the logo in the WhatsApp chat. Borders marked as courtesy are only pintada and rebaixada, never Flex.
