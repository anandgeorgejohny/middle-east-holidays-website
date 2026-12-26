# Verified Unsplash image URLs — Middle East Holidays website

All URLs below were found embedded/credited on live travel-guide pages
(subject labels are from those pages' captions/alt text) and then
verified on 2026-12-26 with `curl -I` against the exact final URL:
every one returned **200 image/jpeg**. No photo IDs were invented.
Best-quality tiers (upgraded 2026-12-26, every upgraded URL re-verified
200 image/jpeg): heroes/full-bleed `?q=85&w=2400`, large cards
`?q=85&w=1600`, thumbnails `?q=80&w=800` — all with
`&auto=format&fit=crop`. The URL is the source; next/image `sizes` +
the optimizer serve phones ~640-828w AVIF/WebP variants, so mobile
never downloads the 2400w file. next/image quality: hero/featured 90,
cards 85, thumbnails 80 (see next.config.ts `qualities`).

## Hero background video

Pexels 14918326 "Time Lapse of a Sunset Sky over Downtown Dubai"
(Burj Khalifa at dusk, 11.0s, 24fps, H.264). Pexels License — free
for commercial use, attribution not required.
Source page: https://www.pexels.com/video/14918326/
Direct files curl-verified 200 video/mp4 on 2026-12-26, frame
extracted and visually confirmed as Downtown Dubai / Burj Khalifa:

| Variant | URL | Size |
|---|---|---|
| Desktop 1920x1080 | https://videos.pexels.com/video-files/14918326/14918326-hd_1920_1080_24fps.mp4 | 8.5MB |
| Mobile 1280x720 (<=768px) | https://videos.pexels.com/video-files/14918326/14918326-hd_1280_720_24fps.mp4 | 4.4MB |

Save-Data, 2g/3g, or prefers-reduced-motion: poster image only.

| # | Subject | URL | Status |
|---|---------|-----|--------|
| 1 | Dubai — Burj Khalifa above Downtown Dubai (hero) | https://images.unsplash.com/photo-1744094994762-510ada8cd1ef?q=80&w=1600&auto=format&fit=crop | 200 |
| 2 | Baku — Flame Towers above Highland Park | https://images.unsplash.com/photo-1744791986127-db0986bf3606?q=80&w=1600&auto=format&fit=crop | 200 |
| 3 | Tbilisi — Narikala Fortress floodlit above the old town at night (Viktor SOLOMONIK) | https://images.unsplash.com/photo-1707833634540-f4c92117d68c?q=80&w=1600&auto=format&fit=crop | 200 |
| 4 | Abu Dhabi — Sheikh Zayed Grand Mosque reflected in its pools | https://images.unsplash.com/photo-1619729239841-d7354ebf9bb3?q=80&w=1600&auto=format&fit=crop | 200 |
| 5 | Ain Dubai — JBR beach crescent with the Ain Dubai wheel over Bluewaters Island (Nelemson Guevarra) | https://images.unsplash.com/photo-1721974303220-57d1d812ed2a?q=80&w=1600&auto=format&fit=crop | 200 |
| 6 | Atlantis The Palm, home of Aquaventure (Abhishek Roy) | https://images.unsplash.com/photo-1724528074528-4e9402289d24?q=80&w=1600&auto=format&fit=crop | 200 |
| 7 | Extra / section background — Dubai desert, 4x4s on the dunes | https://images.unsplash.com/photo-1576159470850-494c8b17aca0?q=80&w=1600&auto=format&fit=crop | 200 |
| 8 | Extra / section background — Baku Old City, Maiden Tower | https://images.unsplash.com/photo-1746382319834-9d45f941df44?q=80&w=1600&auto=format&fit=crop | 200 |
| 9 | Extra / section background — Tbilisi Old Town, Abanotubani sulphur baths (Irina Gachechiladze) | https://images.unsplash.com/photo-1716671225845-d15fe51ae099?q=80&w=1600&auto=format&fit=crop | 200 |
| 10 | Extra / section background — Palm Jumeirah trunk from above, Atlantis at the far end | https://images.unsplash.com/photo-1679682598283-a1b88b136ed8?q=80&w=1600&auto=format&fit=crop | 200 |

## Also verified (200), spare options

| Subject | URL | Status |
|---------|-----|--------|
| Dubai Fountain evening show | https://images.unsplash.com/photo-1702257795777-89c06fad8124?q=80&w=1600&auto=format&fit=crop | 200 |
| Burj Khalifa over illuminated highways, pink sunset (PhotoHound) | https://images.unsplash.com/photo-1652707228067-25672fa0b082?q=80&w=1600&auto=format&fit=crop | 200 |
| Atlantis The Palm, the original arch resort (Faisal Manga) | https://images.unsplash.com/photo-1634148551170-d37d021e0cc9?q=80&w=1600&auto=format&fit=crop | 200 |
| Baku — Heydar Aliyev Center | https://images.unsplash.com/photo-1704998155315-2ffb9f88a9b9?q=80&w=1600&auto=format&fit=crop | 200 |

## Notes

- Every requested subject (Dubai/Burj hero, Baku Flame Towers, Tbilisi
  Narikala, Abu Dhabi Grand Mosque, Ain Dubai, Atlantis/Aquaventure)
  was found and verified — no fallbacks were needed.
- The Ain Dubai shot is an aerial of JBR beach with the wheel standing
  over Bluewaters Island opposite, not a close-up of the wheel alone.
- The Atlantis/Aquaventure shot is the resort itself (captioned "home
  of Aquaventure" on the source page), not slides inside the waterpark.
- Unsplash License: free for commercial use, attribution not required
  (photographers named above where the source page credited them).

## Concept redesign additions (verified 2026-12-27, curl 200 image/jpeg at w=2400)

| Subject | URL | Status |
|---------|-----|--------|
| Dubai Fountain + Burj Khalifa at night (home featured / hero poster layer) | https://images.unsplash.com/photo-1702257795777-89c06fad8124?q=85&w=2400&auto=format&fit=crop | 200 |
| Gergeti Trinity Church, Kazbegi, Georgia (Iman Gozal / Unsplash, via anemoialuxurytravel.com credit) | https://images.unsplash.com/photo-1563284223-333497472e88?q=85&w=2400&auto=format&fit=crop | 200 |
| Sheikh Zayed Grand Mosque, Abu Dhabi (hero tier of #4) | https://images.unsplash.com/photo-1619729239841-d7354ebf9bb3?q=85&w=2400&auto=format&fit=crop | 200 |
| Burj Khalifa + Dubai skyline at dusk (footer band, hero video poster) | https://images.unsplash.com/photo-1652707228067-25672fa0b082?q=85&w=2400&auto=format&fit=crop | 200 |
| Baku Flame Towers (hero tier of #2) | https://images.unsplash.com/photo-1744791986127-db0986bf3606?q=85&w=2400&auto=format&fit=crop | 200 |
| Dubai desert dunes (footer band, left layer) | https://images.unsplash.com/photo-1576159470850-494c8b17aca0?q=85&w=2400&auto=format&fit=crop | 200 |
