# Content plan

What the portfolio says, and where that content lives. The copy in `docs/references/*.png` is fictional (Clearbook, Relay, player counts, latency figures, "Principal Product Engineer"). Use those images for layout only.

## 1. Positioning

- **Readers:** startup founders and engineering leads who are hiring, and people looking for a freelance build. Both want to know if Deepak can take a product from interface to working backend, so the site makes one case and does not split into two paths.
- **Title:** "Full-stack software engineer". No "senior" or "principal". His job titles are Software Engineer and Software Engineer Intern.
- **Proof:** three projects explained honestly, including what is unfinished.
- **Freelance:** offered as something he is open to. Nothing may imply past clients.

## 2. Copy rules

1. Every claim must be something Deepak can show or explain in an interview.
2. No usage, revenue, speed or scale figures unless measured, with a source.
3. An unfinished feature is called unfinished, or left out.
4. No testimonials, client logos, mock screenshots, or stock portraits. If a real image does not exist, the layout works without one.
5. Sentence case. Banned words: elevate, seamless, crafting, passionate, unlock.

## 3. One content file

All editable content lives in **`apps/web/content/site.json`**. Changing a job, project, skill or bio means editing that file and nothing else.

| File                     | Owns                                           |
| ------------------------ | ---------------------------------------------- |
| `content/site.json`      | All copy and data                              |
| `content/site.schema.ts` | Zod schema                                     |
| `content/site.types.ts`  | Types inferred from the schema                 |
| `content/site.utils.ts`  | Parses the JSON once and exports typed content |

TypeScript alone cannot check JSON unions such as project status, so the schema validates the file and **a mistake fails the build with the field name**. This adds one dependency, `zod`, to `apps/web`.

### Shape

| Key            | Fields                                                                                       |
| -------------- | -------------------------------------------------------------------------------------------- |
| `meta`         | `title`, `description`                                                                       |
| `person`       | `name`, `email`, `links[]` (`label`, `url`), optional `portrait`                             |
| `hero`         | `roles[]`, `headline`, `body`, `cta`, `standings` (a sample OpenLoby table, labelled as one) |
| `projects[]`   | See below. Array order is display order                                                      |
| `skills[]`     | `group`, `items[]`. A new technology also needs an icon                                      |
| `craft[]`      | `title`, `body`. Facts must come from `caseStudy`, `stack` or section 5                      |
| `about`        | `paragraphs[]`                                                                               |
| `experience[]` | `organisation`, `role`, optional `summary`, `start`, `end`                                   |
| `education[]`  | `institution`, `qualification`, `summary`, `start`, `end`                                    |

**Project**

| Field                                | Rule                                                                                                                       |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `slug`                               | Unique. Becomes `/work/<slug>`                                                                                             |
| `name`, `summary`, `year`, `stack[]` | Required                                                                                                                   |
| `status`                             | `{ "kind": "in-development" }`, or `{ "kind": "live", "url": "..." }`. A live project must have a URL                      |
| `repository`                         | Optional. Public repositories only                                                                                         |
| `images[]`                           | May be empty. Each has `src`, `alt`, `width`, `height`                                                                     |
| `architecture`                       | Required diagram, shown where there is no image. `kind` is `queue`, `branch` or `stages`. Facts must come from `caseStudy` |
| `caseStudy`                          | `problem`, `solution`, `decisions[]` (`title`, `body`), `unfinished`                                                       |

**Validation**

- Dates are `YYYY-MM` or `YYYY`. `end: null` means present.
- Slugs are unique, `end` is not before `start`, and empty strings are rejected.
- Unknown keys are rejected, which catches typos.
- Optional fields are left out, never filled with "TBD".

### Starting content

This is the proposed first version. Items in section 6 need confirming before launch.

```json
{
  "meta": {
    "title": "Deepak Rana, full-stack software engineer",
    "description": "Full-stack software engineer working in TypeScript, React and Node.js. Case studies of OpenLoby, TermLedger and ShortForge."
  },
  "person": {
    "name": "Deepak Rana",
    "role": "Full-stack software engineer",
    "email": "connectwithdeepakrana@gmail.com",
    "links": [{ "label": "GitHub", "url": "https://github.com/deepakranadev" }]
  },
  "hero": {
    "headline": "I build web products from interface to database.",
    "body": "I'm Deepak Rana, a full-stack software engineer. I work mainly in TypeScript, React and Node.js.",
    "cta": "See my work"
  },
  "projects": [
    {
      "slug": "openloby",
      "name": "OpenLoby",
      "summary": "Turns BGMI match results into tournament standings and a shareable points table.",
      "year": "2026",
      "status": { "kind": "in-development" },
      "stack": [
        "TypeScript",
        "Next.js",
        "React",
        "IndexedDB",
        "Vitest",
        "Playwright"
      ],
      "images": [],
      "caseStudy": {
        "problem": "After each BGMI match, an organiser has to turn placements and kills into points, add them to the running total, settle ties and post a table. By hand, one wrong cell changes the standings.",
        "solution": "OpenLoby covers that job from start to finish: create a tournament, add teams, set the scoring rules, enter results, check the standings and export the table as a PNG. It runs in the browser and needs no account.",
        "decisions": [
          {
            "title": "One write queue per match",
            "body": "Results autosave while the organiser types, so a late autosave could overwrite a finalised match. Every write for a match goes through one queue, and only one save, finalise or close action can run at a time."
          },
          {
            "title": "Scores stored as whole units",
            "body": "Scoring rules can use decimals, and adding decimals in JavaScript can produce tiny errors that break ties wrongly. Scores are converted to hundredths and added as integers. Values with more than two decimal places are rejected, not rounded."
          },
          {
            "title": "Equal teams share a rank",
            "body": "Organisers choose the order of tiebreakers. If teams are still level after all of them, they share a rank. The app keeps their display order stable but does not pretend one finished higher."
          }
        ],
        "unfinished": "Tournament data stays in one browser, so organisers cannot yet share a tournament or switch devices. An earlier prototype explored reading results from screenshots with OCR; the current version uses manual entry."
      }
    },
    {
      "slug": "termledger",
      "name": "TermLedger",
      "summary": "A Shopify app that lets smaller stores offer Net 15 and Net 30 payment terms to business buyers.",
      "year": "2026",
      "status": { "kind": "in-development" },
      "stack": [
        "TypeScript",
        "Next.js",
        "PostgreSQL",
        "Prisma",
        "Shopify GraphQL Admin API",
        "Vitest"
      ],
      "images": [],
      "caseStudy": {
        "problem": "Business buyers often expect to pay 15 or 30 days after ordering. TermLedger is for stores that are not on Shopify Plus and need to track who owes what, keep buyers within a credit limit and issue tax invoices.",
        "solution": "The merchant approves a buyer and sets their terms and credit limit. The buyer orders from the cart on those terms. TermLedger creates the Shopify draft order, records the invoice, generates a GST or VAT PDF and handles payment reminders.",
        "decisions": [
          {
            "title": "Webhooks that can arrive twice",
            "body": "Shopify can deliver the same webhook more than once. Each event ID is saved under a unique database constraint before it is processed, so a repeat is acknowledged and ignored. If processing fails, the record is removed so a retry can run."
          },
          {
            "title": "Tax calculated in whole paise",
            "body": "Amounts are integers in the smallest currency unit. For Indian invoices, the buyer's and seller's state codes decide whether tax is split into CGST and SGST or charged as IGST."
          },
          {
            "title": "Invoices keep their own copy of the details",
            "body": "Each invoice stores the buyer and seller details as they were when it was issued. Editing a customer later does not change an old invoice."
          }
        ],
        "unfinished": "Credit is checked before the Shopify order is created and again before the invoice is saved. Two orders placed at the same moment could still both pass, so that check needs a database lock before real merchants use it."
      }
    },
    {
      "slug": "shortforge",
      "name": "ShortForge",
      "summary": "Takes a topic and produces a captioned vertical video, with a review step between stages.",
      "year": "2026",
      "status": { "kind": "in-development" },
      "stack": [
        "TypeScript",
        "Next.js",
        "Supabase",
        "FFmpeg",
        "Groq",
        "ElevenLabs",
        "Fal.ai"
      ],
      "images": [],
      "caseStudy": {
        "problem": "Making a short video means writing a script, recording a voiceover, finding footage, adding captions and editing it together. Generating it all in one go is quick, but one poor step spoils the result.",
        "solution": "ShortForge splits the work into theme, thumbnail, script and voice, scenes, and final video. The user reviews the output as they go, and FFmpeg assembles the approved scenes, voiceover and captions into a 1080 by 1920 MP4.",
        "decisions": [
          {
            "title": "Review before the next step",
            "body": "Later steps unlock as earlier ones are approved, and every scene must be approved before the video is assembled. A weak scene is caught before it reaches the final cut."
          },
          {
            "title": "Script length set by speaking speed",
            "body": "A 30-second video needs a script that takes about 30 seconds to say. The app converts the chosen duration into a target word count and gives that to the language model."
          },
          {
            "title": "Captions timed to the voice",
            "body": "When word timings are available from transcription, captions are grouped into up to three words and break at the end of a sentence. Without them, the app falls back to even timing per scene."
          }
        ],
        "unfinished": "Scheduled posting to Instagram is not finished. The working output is a video file."
      }
    }
  ],
  "skills": [
    {
      "group": "Interface",
      "items": ["TypeScript", "React", "Next.js", "Tailwind CSS"]
    },
    {
      "group": "Backend and data",
      "items": ["Node.js", "PostgreSQL", "Prisma", "Supabase"]
    },
    { "group": "Testing", "items": ["Vitest", "Playwright"] }
  ],
  "about": {
    "paragraphs": [
      "I'm a software engineer at Pennep, where I started as an intern and moved into a full-time role. I graduated in 2026 with a B.Tech in computer science, specialising in IoT, cybersecurity and blockchain.",
      "Outside work I competed in BGMI from 2021 to 2025 and founded OTR Esports in April 2022. OpenLoby comes from that world."
    ]
  },
  "experience": [
    {
      "organisation": "Pennep",
      "role": "Software Engineer",
      "start": "2026-07",
      "end": null
    },
    {
      "organisation": "Pennep",
      "role": "Software Engineer Intern",
      "start": "2026-01",
      "end": "2026-07"
    },
    {
      "organisation": "OTR Esports",
      "role": "Founder",
      "start": "2022-04",
      "end": null
    }
  ],
  "education": [
    {
      "institution": "AIMETC Jalandhar",
      "qualification": "B.Tech CSE (IoT and Cybersecurity including Blockchain Technology)",
      "start": "2022",
      "end": "2026"
    }
  ],
  "contact": {
    "heading": "Have a role or a project in mind?",
    "body": "Email me a few lines about what you're building."
  }
}
```

## 4. Pages

**Landing:** hero, technologies (from `skills`), selected work, engineering craft, about with experience and education. The contact footer is on every page. Engineering craft names one concrete example per skill group, taken from the case studies.

**Case study** (`/work/<slug>`): name, summary, status and stack; image if there is one; problem; what I built; three decisions; what's unfinished; next project.

**Length:** 200 to 400 words each. The drafts above run 210 to 250. OpenLoby has the most history and tests, so it should grow first. Add detail only where a reader would ask "why did you do it that way?"

## 5. Evidence

What the copy above is based on. "Read" means the code was read, not run.

| Claim                                    | Source                                                                                                     | Checked             |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------- |
| OpenLoby write queue                     | `Codex/src/features/matches/matchWriteCoordinator.ts`                                                      | Read                |
| OpenLoby integer scoring                 | `Codex/src/domain/scoring/scorePrecision.ts`                                                               | Read                |
| OpenLoby shared ranks                    | `Codex/src/domain/scoring/resolveTies.ts`                                                                  | Read                |
| TermLedger webhook handling              | `Shopify/src/lib/webhooks/handler.ts`                                                                      | Read                |
| TermLedger tax                           | `Shopify/src/lib/tax/calculator.ts`                                                                        | Read                |
| TermLedger invoice copies and credit gap | `Shopify/src/lib/invoices/service.ts`                                                                      | Read                |
| ShortForge approvals                     | `Final Year Projet/src/app/project/[id]/images/page.tsx`, `PipelineStepper.tsx`                            | Read                |
| ShortForge script length                 | `Final Year Projet/src/app/api/ai/script/route.ts`                                                         | Read                |
| ShortForge captions and assembly         | `Final Year Projet/src/app/api/ai/assemble/route.ts`                                                       | Read                |
| OpenLoby shared-rank test                | `Codex/tests/scoring/resolveTies.test.ts`                                                                  | Test run, passes    |
| TermLedger tax rounding test             | `Shopify/tests/unit/tax-calculator.test.ts`                                                                | Test run, passes    |
| Hero table columns and scoring           | `Codex/src/domain/tournaments/scoringPresets.ts`, `StandingsTable.tsx`. Team names and scores are invented | Read                |
| Jobs, esports, degree                    | Deepak                                                                                                     | Stated, not checked |

### Problems found in the projects

These are worth fixing before anyone reviews the code.

1. **ShortForge scheduling probably never posts.** The cron route reads the database with the visitor's session, but a cron call has none, so row-level security should return no posts. It also publishes without waiting for Instagram to finish processing the video.
2. **ShortForge's automatic transcription probably fails.** The assemble route calls the transcribe route without the user's cookies, so it should get a 401 and fall back to even caption timing.
3. **ShortForge can put invented statistics in a video.** If the model's reply cannot be read, the fallback scripts use lines such as "three times more likely" with no source.
4. **TermLedger can leave a stray draft order.** If the second credit check fails, the Shopify order already exists and is not removed.
5. **TermLedger and ShortForge have no Git repository** in their folders, so there is no history or backup there.

## 6. To confirm before launch

| #   | Question                                                                                                                                    | Until then                                    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| 1   | Is the company spelled "Pennep", and what are the exact months? January and July 2026 are worked out from "6 months full time by 5 January" | Uses the worked-out dates                     |
| 2   | Does the Pennep contract allow freelance work, and is it fine for the employer to see a site inviting job offers?                           | Contact copy is neutral                       |
| 3   | Is OTR Esports still running, and did it organise tournaments? If so, that becomes OpenLoby's opening                                       | Listed as current; no claim about tournaments |
| 4   | Is OCR still planned for OpenLoby?                                                                                                          | Described as an earlier prototype             |
| 5   | TermLedger's address, `termledger-tau.vercel.app`, responded on 19 December 2026. Is it meant to be public?                                 | "In development", no link                     |
| 6   | Which repositories may be linked? OpenLoby's current code is already public as `Project-X`                                                  | No links                                      |
| 7   | How much of each project was built with AI tools, and how should the site describe that? Project-X's history and docs show agent use        | Not mentioned                                 |
| 8   | LinkedIn URL, and a real portrait if wanted                                                                                                 | Both left out                                 |
| 9   | Real screenshots of each project                                                                                                            | Layout works without images                   |
