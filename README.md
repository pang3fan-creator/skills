# Agent Skills

A collection of agent-agnostic skills and commands for AI coding agents (Open Code, CodeX, Claude Code, and compatible tools).

## Skills

| Skill | Description |
|-------|-------------|
| **content-builder** | Take a keyword from SERP research through an approved outline, human-sounding copy, titles, internal links, and a keyword-density report |
| **eli5** | Explain a topic as if to a five-year-old |
| **seo-preflight-gate** | Pre-publish SEO gate: H1, canonical, noindex, hreflang, sitemap, internal links |
| **seo-webcafe** | Pull live SEO data (KD, keyword ideas, SERPs, DR, valuations, on-page audits) from seo.web.cafe through a browser |

## Commands

| Command | Description |
|---------|-------------|
| **docs-audit** | Audit docs against the README-index / `AGENTS.md`-rules / `docs/`-facts split; catch duplicates, orphans, and misplaced content |

## Reference

| Doc | Description |
|-----|-------------|
| [local/Analytics/analytics-kit.md](local/Analytics/analytics-kit.md) | Type-safe analytics client for GSC, GA4, Clarity, Bing Webmaster, Ahrefs, and keyword difficulty |

## Layout

```
agents/       Global AGENTS.md guidelines
commands/     Slash commands
docs/         Project documentation
local/        Reference docs kept outside docs/
skills/       Skill packages (SKILL.md + references/, assets/, scripts/, evals/)
hooks/        Reserved
mcps/         Reserved
plugins/      Reserved
```
