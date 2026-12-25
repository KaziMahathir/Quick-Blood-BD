<div align="center">

# 🩸 Quick Blood BD

**Find safe blood donors near you, right now. Free, nonprofit, for every family in Bangladesh.**

[**Live site**](https://quick-blood-bd.vercel.app/) · [Find blood](https://quick-blood-bd.vercel.app/find) · [Request blood](https://quick-blood-bd.vercel.app/request) · [Become a donor](https://quick-blood-bd.vercel.app/donate) · [Blood banks](https://quick-blood-bd.vercel.app/blood-banks)

![Status](https://img.shields.io/badge/status-pilot%20in%20Dhaka-C8102E)
![Cost](https://img.shields.io/badge/cost-100%25%20free-2E7D32)
![Languages](https://img.shields.io/badge/languages-English%20%7C%20%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE-1565C0)
![Built with](https://img.shields.io/badge/built%20with-Next.js-000000)
![Hosted on](https://img.shields.io/badge/hosted%20on-Vercel-000000)

*Connecting donors · saving lives · building hope.*

</div>

---

## Table of contents

1. [The problem](#the-problem)
2. [What Quick Blood does](#what-quick-blood-does)
3. [Key features](#key-features)
4. [How it works](#how-it-works)
5. [Safety and trust rules](#safety-and-trust-rules)
6. [Blood group compatibility](#blood-group-compatibility)
7. [Site map](#site-map)
8. [Roadmap and coverage](#roadmap-and-coverage)
9. [Tech stack](#tech-stack)
10. [Getting started](#getting-started)
11. [Project principles](#project-principles)
12. [Contributing](#contributing)
13. [Contact and reporting problems](#contact-and-reporting-problems)
14. [License](#license)

---

## The problem

When a patient needs blood in Bangladesh, families often start by posting on Facebook and calling numbers from the comments. That route is slow, and the lists go stale. Phone numbers get exposed publicly, and some people ask for **bKash, Nagad or Rocket money in advance**. Rare groups (Rh−) are the hardest to find.

## What Quick Blood does

Quick Blood BD is a free, nonprofit web platform that connects patient families with **verified, available, compatible donors**. When no donor is nearby, it points to **licensed blood banks** instead.

Our target is simple: **60 seconds from search to first call.** We test every screen against it.

## Key features

| Feature | What it does |
|---|---|
| **Find blood** | Pick a blood group, a district and, optionally, a hospital. See only donors who can give *today*. Compatible groups are included automatically. |
| **Request blood** | Post an urgent request (hospital, number of bags, deadline). Compatible donors are alerted. |
| **Become a donor** | Sign up in about 2 minutes. Add your blood group and only matching requests reach you. |
| **Can I donate today?** | A 6-question, 1-minute eligibility check. |
| **Urgent near you** | A live list of open requests, for example *O+ · Square Hospital · 1 bag · today*. Donors tap **I can help**. |
| **Blood bank directory** | Licensed blood banks, listed by district, from the government licence list. |
| **Donor dashboard** | Donors manage their profile, availability and alerts. |
| **Fraud reporting** | Report a scam. Reports are reviewed within hours, and the profile is suspended while the team checks. |
| **Bilingual UI** | Full English and বাংলা (Bangla) interface with a language switch. |
| **District coverage** | Search form lists all 64 districts, plus major hospitals such as DMCH, BSMMU, BIRDEM, Square and Sir Salimullah Medical College Mitford. |

## How it works

```
 Family                          Quick Blood                          Donor
   │                                  │                                 │
   │  1. Search or post a request     │                                 │
   │ ───────────────────────────────▶ │                                 │
   │                                  │  2. Alert compatible donors     │
   │                                  │     who can give today          │
   │                                  │ ──────────────────────────────▶ │
   │                                  │                                 │
   │                                  │  3. Donor accepts               │
   │                                  │ ◀────────────────────────────── │
   │  4. Numbers unlock for both      │                                 │
   │ ◀──────────────────────────────▶ │ ◀─────────────────────────────▶ │
   │                                  │                                 │
   │  5. Meet at the hospital ward. The request closes and the           │
   │     contact details disappear.                                      │
```

1. **Find or request.** Choose a blood group and district, or post an urgent request.
2. **A donor says yes.** Only phone-verified donors who are available and compatible are alerted. They can turn alerts off at any time.
3. **Numbers unlock.** Contact details are shared only after the donor accepts, and they disappear when the request closes.
4. **No match nearby?** The platform shows licensed blood banks, never paid donors.

## Safety and trust rules

These are rules the product **enforces**, not promises on a poster.

- 🔒 **Numbers only with consent.** There are zero public phone numbers. A family's number stays private until the donor accepts.
- 🚫 **Never pay a donor.** Real donors never ask for bKash, Nagad or Rocket money in advance. Anyone who does is reported, and their profile is suspended while we check.
- ✅ **Phone-verified donors only.**
- 📅 **Availability is enforced.** The last donation date and the donor's availability decide who you see.
- 🏥 **Licensed blood banks only.** The directory comes from the government licence list.
- 🙅 **No ads, no fees, no selling data.** Run by a volunteer nonprofit team in Dhaka.

> ⚠️ **Emergency?** Call **999**.

## Blood group compatibility

The search form shows which donor groups can serve each recipient group:

| Patient needs | Compatible donor groups |
|---|---|
| A+ | A+, A−, O+, O− |
| A− | A−, O− |
| B+ | B+, B−, O+, O− |
| B− | B−, O− |
| AB+ | All groups |
| AB− | AB−, A−, B−, O− |
| O+ | O+, O− |
| O− | O− |

### Blood group distribution in Bangladesh (approximate)

| Group | Share |
|---|---|
| B+ | ≈ 33% (most common) |
| O+ | ≈ 30% |
| A+ | ≈ 24% |
| AB+ | ≈ 9% |
| Rh− (all negative groups) | ≈ 4% (rare) |

*Source: KYAMC Journal, Gazipur hospital study (n = 3,561). Rounded.*

**If you are Rh−, register now. You may be the only match nearby.** One donation can help up to three patients.

## Site map

| Route | Purpose |
|---|---|
| `/` | Home: hero, urgent requests, quick search, stories, coverage, safety |
| `/find` | Search donors by group, district and hospital |
| `/request` | Post a blood request |
| `/r/<id>` | Single request page (for example `/r/O4P9`) |
| `/donate` | Become a donor |
| `/donate/eligibility` | "Can I donate today?" 6-question check |
| `/dashboard` | Donor dashboard |
| `/blood-banks` | Licensed blood bank directory by district |
| `/help` | Safety: fraud rules, how contact works, privacy, terms, data policy |
| `/about` | Who we are, partners, contact and report a problem |

## Roadmap and coverage

| Phase | Area | Status |
|---|---|---|
| **1** | **Dhaka division.** Pilot in Dhaka, Gazipur, Narayanganj, Tangail and Faridpur, where hospital demand and Facebook requests are highest. | 🟢 Live first |
| **2** | **All 8 divisional cities.** Chattogram, Rajshahi, Khulna, Sylhet, Barishal, Rangpur and Mymensingh, each with its licensed blood banks listed. | 🔜 Next |
| **3** | **District towns.** District hospitals, starting where rare-group requests most often go unmet. | 🗺️ Planned |

## Tech stack

Based on what the live site exposes:

- **Framework:** [Next.js](https://nextjs.org/) (React), using `next/image` for optimised images
- **Hosting:** [Vercel](https://vercel.com/)
- **Assets:** custom SVG icon set and map illustrations served from `/public/home/`
- **i18n:** English and Bangla with a runtime language toggle
- **Accessibility:** skip-to-content link, labelled form fields, mobile bottom navigation (Home · Find · Request · Donate · Help)

> 📝 *Backend, database, SMS/OTP provider and alerting service are not visible from the public site. Add them here once documented.*

## Getting started

> 📝 *The repository details below are placeholders. Replace them with your own.*

### Prerequisites

- Node.js 18 or newer
- npm, pnpm or yarn

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/quick-blood-bd.git
cd quick-blood-bd

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local

# 4. Start the dev server
npm run dev
```

Open <http://localhost:3000>.

### Production build

```bash
npm run build
npm start
```

### Deploy

The project is deployed on Vercel. Import the repository in Vercel, add the environment variables, and every push to `main` deploys automatically.

## Project principles

1. **Free, always.** No fees for families, donors or blood banks.
2. **Consent first.** Phone numbers are private until a donor says yes.
3. **Honest data.** Only people who can give today are shown. No stale lists.
4. **Speed matters.** Every screen is tested against the 60-second goal.
5. **Local and bilingual.** Built for Bangladesh, in English and Bangla.
6. **Transparent.** A volunteer nonprofit with no ads and no data sales.

## Contributing

Contributions are welcome, especially:

- Bangla translation and wording improvements
- Accessibility and low-bandwidth performance
- Verified blood bank data for new districts
- Bug reports and UX feedback from real use

```bash
git checkout -b feature/your-feature
git commit -m "Describe your change"
git push origin feature/your-feature
```

Then open a pull request. Please do not commit real donor or patient data.

## Contact and reporting problems

- **Report a scam or problem:** <https://quick-blood-bd.vercel.app/about#contact> (reviewed within hours)
- **Fraud safety rules:** <https://quick-blood-bd.vercel.app/help>
- **Emergency:** call **999**

## License

<!-- Choose a license (for example MIT) and add a LICENSE file. -->
Add your license here.

---

<div align="center">

**Never send bKash, Nagad or Rocket money to a donor in advance. Real donors never ask for it.**

© 2026 Quick Blood BD · A nonprofit community project

*One donation can help up to three patients. It's in you too.*

</div>
