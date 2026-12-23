# White Caves Real Estate LLC — Public Web Portal (AEGIS V6.0)

[![CI](https://github.com/arslan9024/White-Caves/actions/workflows/ci.yml/badge.svg)](https://github.com/arslan9024/White-Caves/actions/workflows/ci.yml)
[![RERA](https://img.shields.io/badge/RERA_ORN-44483-blue.svg)](https://whitecaves.com)
[![DET](https://img.shields.io/badge/DET_License-1388443-red.svg)](https://whitecaves.com)

---

## Overview

Next.js 16 SSR + App Router public portal for White Caves Real Estate LLC.  
Serves DAMAC Hills 2 / Akoya cluster landing pages, faceted property filters,
PDC cheque / ROI calculators, and 1-click "Book Viewing" / "WhatsApp Linda" CTAs.

---

## Sovereign Governance

| Rule | Detail |
|------|--------|
| **Canonical Port** | Web portal runs on `:3001` (see `ports.manifest.json`) |
| **Privacy Law** | Zero leaked `doorNumber`, `plotNumber`, `sdNumber`, `municipalityNo`, `dewaPremiseNo`, or owner contacts in public SSR HTML or API responses (`AEG-043-P`) |
| **Single-Purpose Law** | Every source file strictly `< 350` lines (`AEG-042`) |
| **Brand** | White Caves Red `#E31E24` · Crisp White `#FFFFFF` · Deep Slate `#0F172A` |
| **i18n** | EN/AR with RTL logical CSS (`LanguageContext`) |
| **Contract Source** | `shared/contracts/openapi.json` synced from `White-Caves-Server` via `Aegis-Sterling/src/sync/runSync.ts` |

---

## Quick Commands

```bash
npm ci                      # Install dependencies
npm run dev                 # Start Next.js dev server on :3001
npm run build               # Production build
npm run typecheck           # 0 TS errors gate
npm run lint                # ESLint
npm test                    # Vitest smoke suite (i18n dictionary + unit)
npm run check:limits        # 0 files >= 350 lines (AEG-042)
npm run aegis:health        # AEGIS V6.0 health check
npm run aegis:compliance    # AEG-001..AEG-046 compliance export
```

---

## SEO & Lighthouse Standards

- `generateMetadata` per route with `RealEstateListing` JSON-LD schema
- `sitemap.xml` and `robots.txt` auto-generated
- Lighthouse CI: Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 95
- AVIF / WebP with `next/image` lazy loading

---

## Lead Capture & Revenue Funnel

| Feature | Route | Backend |
|---------|-------|---------|
| WhatsApp Linda CTA | `/properties/[id]` | `POST /api/leads` (:5000) |
| Book Viewing Form | `/book-viewing` | `POST /api/viewings` (:5000) |
| PDC/ROI Calculator | `/calculator` | Client-side `realEstateMath.fp.ts` |
| Property Finder XML | n/a | `GET /api/feeds/portals.xml` (:5000) |

All public forms route directly to `White-Caves-Server` (`:5000`).  
Zero private unit/plot/DEWA/owner fields exposed in SSR HTML or API payloads.

<!-- AEGIS:METRICS:START -->
**AEGIS V6.1 Live Telemetry** (generated `2026-12-22T21:22:09.492Z`)
- **Symbols Indexed:** 16613 across 6953 files
- **Architecture:** 807 OOP classes | 1630 FP functions | 2454 React components | 143 Prisma models
- **AI Actors:** 1684 total (12 Directors, 134 Subagents, 1538 Zoe Business Assistants)
- **RUP Triads:** 503 actions | 0 domain objects | 503 linked symbols
<!-- AEGIS:METRICS:END -->
