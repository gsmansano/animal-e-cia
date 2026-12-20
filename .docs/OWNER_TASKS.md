# Owner tasks (site v2)

Things only the owner can do: accounts, access and clinic facts. Each item says what to do and what to send back. Updated: 2026-12-19.

## 1. Clinic questions (answered 2026-12-19)
Answered and used in the FAQ (CP9): appointments, payment, blood test timing, surgeries, exotics, pharmacy and pet shop, parking.
Decisions from the answers:
- Emergencies are case by case for known patients only; the site does not market urgências (drops UI-04). Do not call the clinic a hospital.
- Installments (up to 12x) exist but are not advertised.
- Exotics stay low-key: the service card and one FAQ answer (rabbits, birds, turtles); no species list elsewhere.
- No orthopedic (bone) surgery, bath and grooming, home visits or pet food.

- The site does not list prices, vaccine types or a price range, and shows only Dra. Lila on the team.
- "Mais de 30 anos de experiência" refers to Dra. Lila's career. She opened the clinic in Brumado about 30 years ago under the same name, left for some years, then reopened it.

Nothing open in this section.

## 2. Google Search Console (after v2 is live; about 15 minutes)
Shows how Google sees the site and which searches bring visitors.
1. Go to https://search.google.com/search-console and sign in with the clinic's Google account.
2. Click "Add property", choose **Domain**, type `animalecia.vet.br`, then Continue.
3. Google shows a TXT record (`google-site-verification=...`). If it offers automatic verification through Cloudflare, accept it and skip to step 6.
4. Otherwise, in Cloudflare: open the `animalecia.vet.br` zone, go to DNS > Records > Add record. Type `TXT`, Name `@`, Content: the full value Google gave you, TTL Auto. Save.
5. Back in Search Console, click Verify. If it fails, wait 10 minutes and retry.
6. Go to Sitemaps, enter `sitemap.xml`, click Submit. Status should become "Success".
7. Go to URL inspection, paste `https://animalecia.vet.br/`, then click "Request indexing".
8. Optional: at https://www.bing.com/webmasters choose "Import from Google Search Console" (covers Bing and the search engines that use it).
Send back: a note that it is verified. Later, screenshots of Performance > Search results help choose keywords.

## 3. Google Business Profile (SEO-05; the most important local SEO factor)
1. Ask your brother to open https://business.google.com, choose the clinic profile, then Settings (or the three dots) > Business Profile settings > People and access > Add. He enters your email and picks **Manager**.
2. Accept the invitation email.
3. Check that the profile matches the site exactly:
   - Name: the site uses "Animal & Cia"; the Maps listing shows "Animal & Cia - Centro Veterinário". Decide on one form; keep the keyword part only if it is the real business name (Google penalizes stuffed names).
   - Address: R. Euclides da Cunha 92, Centro, Brumado - BA, 46100-149.
   - Phone: (77) 9 9868-0996.
   - Hours: Mon to Fri 08:00 to 12:00 and 14:00 to 18:00; Sat 08:00 to 12:00. Add holiday hours when they apply.
   - Website: `https://animalecia.vet.br`
   - Primary category: "Veterinarian" (Veterinário). Add secondary ones only if true (e.g. "Animal hospital", "Pet supply store").
4. Add 10 or more recent photos: facade, reception, rooms, team, patients.
5. Ask happy clients for reviews: in the profile, use "Ask for reviews" and share the link on WhatsApp. Reply to every review.
Send back: the profile "Share" link and the "Ask for reviews" link. They go into the site's structured data and a reviews button (UI-05).

## 4. PetLife partnership (PLF-03)
From your mother or PetLife:
- Logo: SVG or PNG, at least 400 px wide, transparent background if possible.
- Written OK to use the PetLife name and logo on the site.
- 2 or 3 sentences describing the plan in their approved wording, and anything we must not claim (health plan rules).
- Where the button goes: a PetLife page link, or a WhatsApp message to the clinic (send the exact text).

## 5. Cloudflare settings (about 5 minutes each)
- **Node version (INF-03):** the repo now pins Node 24 in `.nvmrc`, which Cloudflare's build reads by itself. After the v2 deploy, open the latest build log and check that it says Node 24. If it shows another version, open Settings > Variables and Secrets (build variables), add `NODE_VERSION` = `24`, save, and redeploy.
- **Web Analytics (ANA-01):** Cloudflare dashboard > Analytics & Logs > Web Analytics > Add a site > `animalecia.vet.br`, and choose automatic setup since the site is proxied by Cloudflare. It is free, uses no cookies and needs no banner.
Send back: a note when each is done.

## 6. Small decisions
- **WhatsApp QR code:** the current image has the Chrome dinosaur in the middle. Choose: (a) I generate a clean QR in brand colors, or (b) remove the QR and rely on the button. Most visitors are on mobile, where a QR code is not useful.
- **Social share image:** pick the photo you like most for link previews (the hero photo by default). I will create the 1200x630 image in CP7.

## Done
- INF-02: Cloudflare check and `www` redirect (2026-12-19).
