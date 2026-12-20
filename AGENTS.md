# Portfolio checks

Select the guide for the task. Claude Code uses the same guides via `.claude/skills`.

| Question | Guide |
|---|---|
| Can a visitor navigate in all three languages with a keyboard or screen reader? | [Accessibility](.agents/skills/accessibility/SKILL.md) |
| Are posters, fonts or filters slowing down the page? | [Core Web Vitals](.agents/skills/core-web-vitals/SKILL.md) |
| Do the exported pages point to the correct localized versions? | [SEO](.agents/skills/seo/SKILL.md) |

`npm test` builds a local fixture and runs the export and design checks. Keep
`https://www.maghakianscripts.com/` as the only primary site. Preserve the retired
copy's exclusion. The main push workflow publishes Pages and calls IndexNow, so
keep guide-only updates out of that deployment. Never submit test URLs.

These guides adapt Addy Osmani's [Web Quality Skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills)
under the bundled MIT license. The Core Web Vitals guide includes the measurement
and RUM references from the same release. Compare future updates with the project rules.

[accessibility](https://skills.sh/addyosmani/web-quality-skills/accessibility) · [core-web-vitals](https://skills.sh/addyosmani/web-quality-skills/core-web-vitals) · [seo](https://skills.sh/addyosmani/web-quality-skills/seo)
