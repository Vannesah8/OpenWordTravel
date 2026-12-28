# VELTRAZA TOURS — handover guide

## Ownership
- Domain: openworldtravel.tours (HostAfrica). Confirm client controls billing, renewal, DNS and recovery email.
- Source: Vannesah8/OpenWordTravel, main branch. Arrange transfer to the client's GitHub account after acceptance.
- Hosting: Vercel. Arrange project transfer or client-owned deployment; verify domain and environment settings after transfer.
- Email inbox: hello@openworldtravel.tours. Client should control inbox and recovery settings.
- HostAfrica SMTP: use client-owned accounts and rotate credentials after transfer. Never send API keys in email or commit them.

## Production configuration
Set SMTP_HOST, SMTP_PORT (465 or 587), SMTP_USER, and SMTP_PASSWORD in Vercel production environment. Confirm the SMTP hostname and credentials in HostAfrica's email configuration panel, retain existing inbox MX records, and redeploy. GET /api/enquiry should return enabled:true and a signed timing challenge. This checks configuration presence, not SMTP connectivity. SMTP message IDs support tracing but do not guarantee duplicate suppression. Spam mitigation uses origin checks, a signed timing challenge, honeypot and per-instance rate limits; these are not distributed or equivalent to CAPTCHA. Monitor mail abuse and add durable rate limiting if needed.

## Acceptance tests (not yet signed off)
- Open production on desktop and mobile; verify HTTPS, navigation, hamburger menu, logo, destination images, package filtering and currency conversion.
- Open a package enquiry, complete required fields, verify invalid input is rejected, send a test with a controlled email address.
- Verify office receives the enquiry, reply-to points to the customer, customer acknowledgement arrives and both references match.
- Verify manual email/download fallback; no payment or confirmed reservation should be implied.
- Check privacy and booking terms, sitemap.xml, robots.txt and social preview. Client must approve legal text and image rights. Submit sitemap via client-owned Google Search Console.
- Review production logs, security headers and secret handling; verify no secrets in public source. Test after ownership transfer.

## Routine management
Edit index.html and assets through GitHub; changes to main deploy through the connected Vercel project if configured. Preview and test changes before production. Review enquiries in the business mailbox. The website does not include a booking database, administrative dashboard or automatic confirmed reservations. Keep domain and provider subscriptions current; use MFA and retain recovery codes securely. For rollback, select a previously working production deployment in Vercel or revert the relevant Git commit.

## Final acceptance
Record date, client approval, tested deployment URL, inbox test result, ownership confirmation and remaining exceptions. Do not mark handover complete until live tests and ownership checks pass.

## Rebranding and pricing
- The approved visual concept uses the new VELTRAZA logo; retain original artwork for brand documentation and the optimised web image for the site.
- Client to approve 2027 supplier-backed rates and package inclusions before any price is published. Confirm seasons, residency, group size, room share and exclusions.
- Client handover should include the branding showcase with logo, business cards, banners, luggage, vehicle and T-shirt/polo mockups. Mockups are concepts rather than print-ready production artwork.
- Existing openworldtravel.tours domain and mailbox stay active pending new domain and email migration.
