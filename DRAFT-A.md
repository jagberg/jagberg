# Justin Goldberg

CTO / Head of Engineering in Sydney. I build engineering orgs, and I still ship code.

**Now** — Platform and product engineering for an Australian consumer fintech.

## What I'm working out in the open

**[OpenClaw](https://github.com/jagberg/Me.OpenClaw)** — an agent that turns bank transactions into ready-to-send insurance claims: detect the charge, find the matching invoice in email, fill the insurer's PDF form, stage a draft, track the replies until the money lands.

The domain is mundane on purpose. The question I'm actually working on is what an agentic system should be allowed to do unsupervised, and three constraints hold no matter what: it **never sends email** (drafts only, a human hits send), **never stores bank credentials**, and **never guesses a required field** — anything it can't derive from a document becomes a question rather than an inference. Failures are visible by rule, not by luck.

The reasoning is all written down — [ADRs](https://github.com/jagberg/Me.OpenClaw/tree/main/docs/adr) and specs, not commit archaeology. ADR-0007 is the one I'd point at: a bank charge is a *ceiling* on a claim, not an equality target. That was the first confident assumption real data destroyed.

## Building for a community of 78,000

I run *Building New Homes in Sydney & NSW*, a 78,000-member group for people building their first home. The same questions come up every week, and a Facebook post is a bad place for an answer someone needs eighteen months later.

**[bilder.com.au](https://bilder.com.au)** — the durable version. 30+ guides covering budget, plans, choosing a builder, comparing tenders, materials, construction phases, and the mistakes that cost people most. Free, no paywall, no lead-gen.

It was WordPress on a Lightsail VM. In April 2026 I rebuilt it as Astro on Cloudflare Workers using Claude Code — 33 pages to Markdown, 200+ images self-hosted, in a day. The migration is the least interesting part:

- **No server to run.** Astro SSR at the edge on Workers, with D1 holding the only state that actually persists. No VM to patch, no bill for idle.
- **A CMS with no CMS, search with no search service.** Keystatic edits in the browser and commits Markdown to Git; Pagefind builds a static index at compile time. Nothing to keep alive, no query costs.
- **A preview environment with its own database.** Every change deploys to a separate Worker against a separate D1 instance before production sees it.
- **A build that fails on a broken image.** `check-images.mjs` gates every build — 200+ images is well past checking by hand.
- **[SEO measured, not asserted.](https://github.com/jagberg/Bilder/blob/main/docs/seo-changes.md)** Dated baseline snapshots, and every content change logs its before-metrics plus the exact command to re-measure. The Hebel page shipped at 8,810 impressions / 0.6% CTR / position 7.8 — so the next version has something real to be judged against, rather than a hunch.
- **Redesigns as experiments.** Card layouts, FAQ schema aimed at People-Also-Ask, a full-screen mobile nav. An `.astro` page overrides its Markdown twin by route precedence, so a redesign ships without touching the content underneath.

→ [Bilder](https://github.com/jagberg/Bilder)

**[Builder Legal Proceedings API](https://github.com/jagberg/Api.Builder.LegalProceedings)** — checks a builder's court history before you sign. NSW publishes its court lists, but they're effectively unfindable because a builder trades under several names and you need to know which one to search. This matches hearings across all of them. Runs inside the site above.

## How I think about engineering

- **AI changes the job, not the standards.** Agents raise output, which makes review, tests and ownership matter more rather than less. So I instrument agent autonomy instead of trusting it: hooks that block unapproved pushes, and a second agent that re-derives claims from source instead of believing the first one's report.
- **Every implementation ships with its decision record.** Across these repos Python and Markdown sit at roughly 1:1. The ADRs aren't an afterthought — they're how a decision survives the person who made it.
- **Hire for judgment, not stack knowledge.** Frameworks are learnable in weeks. Knowing what *not* to build isn't.

## Writing

<!-- BLOG-POST-LIST:START -->
<!-- BLOG-POST-LIST:END -->

More at [Medium](https://medium.com/@justingoldberg_2282).

<!--
  Endorsements section goes here once enough have landed.
  Deliberately omitted until then - a section showing one endorsement
  reads worse than no section at all.

  <!--START_SECTION:endorsements-->
  <!--END_SECTION:endorsements-->
-->

**Elsewhere** — [LinkedIn](https://www.linkedin.com/in/justin-a-goldberg) · [Medium](https://medium.com/@justingoldberg_2282)
