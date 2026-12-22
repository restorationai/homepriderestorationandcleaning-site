// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "homepriderestorationandcleaning",
  displayName: "Home Pride Restoration",
  shortName: "Home Pride Restoration",
  legalName: "Home Pride Restoration and Cleaning",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "Home Pride Restoration - 24/7 Emergency Water & Fire Damage Restoration, Mold Remediation",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Home Pride Restoration - 24/7 Emergency Water & Fire Damage Restoration, Mold Remediation",
  // Brand name as text beside the header logo (Santino 2026-11-21): set
  // ONLY by the rename flow (header_name_rollout.py) from the Citations
  // Building stage on. false = logo only.
  headerName: true,
  domain: "homepriderestorationandcleaning.com",
  canonicalUrl: "https://homepriderestorationandcleaning.com",
  phone: "(801) 995-2437",
  phoneRaw: "+18019952437",
  hideMobileHeaderCall: false,
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(385) 438-3364",
  trackingPhoneRaw: "+13854383364",
  email: "homepriderestorationut@gmail.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "1997",
  primaryCity: "Saratoga Springs",
  primaryState: "UT",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Saratoga Springs & Utah Valley",
  serviceRegionDetail: "Eagle Mountain, Lehi, American Fork, Pleasant Grove, Orem, Provo and nearby Utah County towns",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Saratoga Springs",
  addressState: "UT",
  streetAddress: "78 W Wildflower Dr",
  postalCode: "84045",
  lat: "40.31172",
  lng: "-111.89406",
  placeId: "ChIJGzr1iePDLCsR1fkC5O33F10",
  googleCid: "6708102771096353237",
  imagesBase: "https://images.homepriderestorationandcleaning.com",
  googleMapsApiKey: "AIzaSyDrYnSuDu-hFvKHEcQCjwb-zsMebInPneU",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-6X1L63FBE5",
  clarityProjectId: "xdojyl8enb",
  logoUrl: "/images/logo.png",
  licenseNumbers: [] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://secure.utah.gov/llv/search/index.html",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: false as boolean,
  certifications: ["IICRC Certified", "IICRC Water Damage Restoration: Curt Eddy, Register #70228752", "IICRC Water Damage Restoration: Kimberly Bowman, Register #70228751"] as string[],
  trustBadges: [] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/8bd40256f9bf5531b7b8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/283c1e53a7c3edabf834.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/6411f336e4e5cca7c1c1.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/6ab85a24ecc1e078accc.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/6ddabed19652be95a520.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/535997c4c4e1b4db6d7c.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/eaa461fde2e5f5748ec0.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/331964cccbe0279e0063.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/3e43fabf5f8dcdb87038.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/81b3d2ec1b2ba34ce218.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/bbb8160ef2fac535ef7e.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/3841351ac0083144b3bd.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/dd5018c6c62a7cbcd2ef.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/efb521c550781f3bebba.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/a1e9619cd5cc8c2a2aca.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/539a1b29904b196d2f00.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/f7dbbc07e580952b3182.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/e4551434d361f1e4b804.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/bedbc20cb93f85dea72f.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/75251ee4e41954e96e56.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/01a4ff10f7ee4952dca1.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/d466209a2183216abb2d.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/0af3d0c81bc74db8b3f7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1780333664867/site-gallery/2934eeb8bf64ab56d1c3.jpg"] as string[],
  sameAsUrls: ["https://www.facebook.com/Homepride247/", "https://www.facebook.com/HomePrideLLC/", "https://maps.google.com/maps?cid=6708102771096353237", "https://www.yelp.com/biz/home-pride-restoration-and-cleaning-saratoga-springs", "https://www.bbb.org/us/ut/saratoga-springs/profile/water-damage-restoration/home-pride-restoration-247-emergency-water-fire-damage-restoration-mold-remediation-1126-1000189013", "https://www.bing.com/maps?ss=ypid.YN9C857D065FF121E9"] as string[],
  credentials: [{"name": "IICRC Certified", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "IICRC Water Damage Restoration: Curt Eddy, Register #70228752", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT", "pinned": true}, {"name": "IICRC Water Damage Restoration: Kimberly Bowman, Register #70228751", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT", "pinned": true}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "IICRC Certified"}, {"text": "IICRC Water Damage Restoration: Curt Eddy, Register #70228752"}, {"text": "IICRC Water Damage Restoration: Kimberly Bowman, Register #70228751"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "40",
  gbpReviews: [
    { author: "Breeann", rating: 5, text: "So helpful and kind! Went above and beyond to help us with our mold problem!", when: "November 2026" },
    { author: "Karla", rating: 5, text: "⭐⭐⭐⭐⭐ I highly recommend their services! They did an amazing job cleaning my couches, and they look so clean and beautiful. They were very friendly, kind, and professional. I’m extremely happy with the results and would definitely use them again. Thank you for the excellent service!", when: "October 2026" },
    { author: "Jessica", rating: 5, text: "Very happy with their work! My sofa looks new again! Curt and Kim were both very kind and answered any questions I had. I was specifically looking for a company that uses a product that doesn’t attract more dirt, so I’m glad my friend recommended them to me. I will definitely be using them again!", when: "October 2026" },
    { author: "B", rating: 5, text: "He did an amazing job! My stairs were so bad and they looked brand new when he got done!", when: "August 2026" },
    { author: "Kristina", rating: 5, text: "Curt was soooo amazing! Fast and efficient! Very sweet and kind! Would use again if we weren’t moving out of state!!!!!", when: "August 2026" },
    { author: "Joe", rating: 5, text: "I called Home Pride Restoration and Cleaning after a burst pipe and was impressed by how quickly they responded. The team was professional, efficient, and very thorough: everything from emergency water extraction to carpet water extraction was handled smoothly. I appreciate the fast service and will…", when: "July 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Saratoga Springs, UT.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "Home Pride Restoration serves Saratoga Springs and the surrounding UT area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
