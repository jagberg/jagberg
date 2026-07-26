I'm a CTO / Head of Engineering with **[FILL IN: X] years** in the industry, and still learning 😃. I started out in C# and .NET, spent years in JavaScript and the front-end churn, and now spend most of my time on Python, agentic systems and the platform side. I've built and led engineering teams through both scale-up chaos and the boring-on-purpose phase that comes after. These days I care most about how you get an organisation to ship weekly without heroics — and about what you can and can't safely hand to an agent.

- 🔭  Currently leading **platform and product engineering** for an Australian consumer fintech
- 🤖  Deep on **agentic engineering** — Claude Code harnesses, hooks, guardrails, and the review discipline that has to come with them
- 🏗️  Running **[bilder.com.au](https://bilder.com.au)** and a **78,000-member** community for people building their first home
- 🌱  Learning where the line sits between agent autonomy and agent supervision — mostly by finding it the hard way
- 👯  Happy to talk **engineering leadership**, **AI in production**, **platform architecture**, or **hiring for judgment**

### Connect with me

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/justin-a-goldberg)
[![Medium](https://img.shields.io/badge/Medium-000000?style=flat-square&logo=medium&logoColor=white)](https://medium.com/@justingoldberg_2282)
[![Website](https://img.shields.io/badge/bilder.com.au-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://bilder.com.au)
![GitHub followers](https://img.shields.io/github/followers/jagberg?label=Followers&style=flat-square)

### Languages and Frameworks

Only what's actually in these repos — no aspirational logos.

![Python](https://img.shields.io/badge/-Python-3776AB?style=flat-square&logo=python&logoColor=white)
![C#](https://img.shields.io/badge/-C%23-512BD4?style=flat-square&logo=csharp&logoColor=white)
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Astro](https://img.shields.io/badge/-Astro-BC52EE?style=flat-square&logo=astro&logoColor=white)
![Cloudflare](https://img.shields.io/badge/-Cloudflare-F38020?style=flat-square&logo=cloudflare&logoColor=white)
![FastAPI](https://img.shields.io/badge/-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Flask](https://img.shields.io/badge/-Flask-000000?style=flat-square&logo=flask&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/-PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![SQLite](https://img.shields.io/badge/-SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![Docker](https://img.shields.io/badge/-Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Tailwind](https://img.shields.io/badge/-Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

### What I'm working out in the open

**[OpenClaw](https://github.com/jagberg/Me.OpenClaw)** — an agent that turns bank transactions into ready-to-send insurance claims: detect the charge, find the invoice in email, fill the insurer's PDF, stage a draft, track replies until the money lands.

The domain is mundane on purpose. The real question is what an agentic system should be allowed to do unsupervised, and three constraints hold no matter what: it **never sends email** (drafts only, a human hits send), **never stores bank credentials**, and **never guesses a required field**. Failures are visible by rule, not by luck. The reasoning lives in [ADRs](https://github.com/jagberg/Me.OpenClaw/tree/main/docs/adr) — start with ADR-0007, where a bank charge turned out to be a *ceiling* on a claim rather than an equality target. First confident assumption real data destroyed.

**[Bilder](https://github.com/jagberg/Bilder)** — [bilder.com.au](https://bilder.com.au), a free guide to building a new home. 30+ guides, no paywall, no lead-gen. Was WordPress on a Lightsail VM; rebuilt in April 2026 as Astro on Cloudflare Workers with Claude Code — 33 pages to Markdown, 200+ images self-hosted, in a day.

The parts worth stealing: Keystatic gives a browser CMS with no CMS database; Pagefind gives search with no search service; a preview Worker runs against its own D1 instance; the build fails on a broken image. And [SEO measured, not asserted](https://github.com/jagberg/Bilder/blob/main/docs/seo-changes.md) — dated baselines plus the exact command to re-measure, so the Hebel page's 8,810 impressions / 0.6% CTR / position 7.8 is something the next version gets judged against.

**[Builder Legal Proceedings API](https://github.com/jagberg/Api.Builder.LegalProceedings)** — checks a builder's court history before you sign a contract. NSW publishes its court lists, but they're unfindable in practice because builders trade under several names. This matches hearings across all of them.

### How I think about engineering

- **AI changes the job, not the standards.** Agents raise output, which makes review, tests and ownership matter *more*. I instrument agent autonomy rather than trust it: hooks that block unapproved pushes, and a second agent that re-derives claims from source instead of believing the first one's report.
- **Every implementation ships with its decision record.** Python and Markdown sit at roughly 1:1 across these repos. ADRs are how a decision survives the person who made it.
- **Hire for judgment, not stack knowledge.** Frameworks are learnable in weeks. Knowing what *not* to build isn't.

### Writing

<!-- BLOG-POST-LIST:START -->
<!-- BLOG-POST-LIST:END -->

More at [Medium](https://medium.com/@justingoldberg_2282).

<!--
  Endorsements section goes here once enough have landed - see scrape.js.
  Held back deliberately: one endorsement looks worse than none.

  <!--START_SECTION:endorsements-->
  <!--END_SECTION:endorsements-->
-->

### GitHub Activity

[![Justin Goldberg's GitHub stats](https://github-readme-stats.vercel.app/api?username=jagberg&count_private=true&show_icons=true&hide_title=true)](https://github.com/anuraghazra/github-readme-stats)

### Language Activity

[![Top Langs](https://github-readme-stats.vercel.app/api/top-langs/?username=jagberg&layout=compact)](https://github.com/anuraghazra/github-readme-stats)
