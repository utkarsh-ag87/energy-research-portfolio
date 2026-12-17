# Utkarsh Agarwal | Energy, economics and applied AI

[Visit the portfolio](https://utkarsh-energy-research-portfolio.vercel.app) · [Source](index.html)

A personal research portfolio, not a product deployment. It connects electricity-market research, demand flexibility, applied AI, economic evaluation, and scientific computing with an independent energy-technology venture.

## What to explore
- **System atlas:** four guided perspectives on a conceptual 3D-projected electricity network, animated flows, camera rotation, stage indicators, and a static SVG fallback for JavaScript-disabled readers.
- **Research record:** six concise, filterable research and engineering cases with expandable methods and evidence.
- **Engineering artifact:** an interactive explainer of four synthetic Mission Control workflow states, with the original DevX fixture screenshot available for inspection. The explainer is a reconstruction, not a live application.
- **Counterfactual experiment:** a deterministic 24-hour energy-shifting model, controllable emissions and procurement-price assumptions, hourly inspection and synthetic CSV export.
- **Research direction:** hardware/software interoperability, physics-informed digital twins, demand response, VPPs, grid decarbonisation, measurement and verification, and evaluation infrastructure.
- **Professional journey:** selected career and academic milestones and public institutional references.

## Run and inspect
Open `index.html` in a modern browser. No framework, external libraries, accounts, keys, or private datasets are needed. The screenshot is embedded; this is a portable single-file release.

The synthetic model starts from a daily aggregate of 2,473 kWh. A fraction of load is shifted from four evening hours to four receiving hours. The default reference produces a 27 kW reduction in maximum demand, approximately 45 kg modelled avoided CO₂ and ₹450 illustrative procurement expenditure avoided. These are **invented-input accounting results**, not empirical outcomes. A more carbon-intensive or expensive receiving window can worsen the result. The model excludes physical and network constraints, rebound, losses, additionality and uncertainty. It is not a carbon-credit methodology or calibrated digital twin.

## Design system
Provisional **Earth and Lake** interpretation, informed by the founder's supplied Spiti, Chinar and Dal, and Deccan Laterite design research. Warm mineral ground, blue-black ink, lake action and rust signal; differentiated paper, lake and stone sections; dark technical atlas and Mission Control plates; serif editorial hierarchy, restrained technical labels, light/dark role tokens. The exact original token file and Anek font assets were not available. Fonts use system fallbacks; this is not an adoption decision for either venture.

Animation is user-initiated, can be paused, and respects reduced-motion preferences. Chart series are distinguished by line pattern and point shape rather than colour alone. The technical record uses progressive disclosure rather than decorative dashboard metrics.

References for design reasoning: [Apple motion](https://developer.apple.com/design/human-interface-guidelines/motion), [Microsoft Fluent motion](https://learn.microsoft.com/en-us/windows/apps/design/motion/), [Google PAIR](https://pair.withgoogle.com/guidebook-v2/), [Google Design: meaningful motion](https://design.google/library/making-motion-meaningful), [NVIDIA design and simulation](https://developer.nvidia.com/topics/design-and-simulation), [Anthropic effective agents](https://www.anthropic.com/research/building-effective-agents), [OpenAI research visualisation example](https://academy.openai.com/en/public/blogs/from-hypothesis-to-dashboard-in-an-hour), [Notion design and language](https://www.notion.com/blog/meet-randy). These are design and engineering references, not affiliations or copied visual identities.

## Verification
The application edition was checked locally in headless Chromium: 48 browser and interaction checks, including 28 regression checks and 20 additional checks for moving energy flows, timed stage advancement, pause, four Mission Control states, independent-test labels, collapsed disclosure and a JavaScript-disabled atlas fallback. The synthetic model runs 162 deterministic assertions across 27 scenarios. Responsive overflow checks cover 320, 390, 768, 1024 and desktop widths. These are scoped local browser checks, not live-deployment verification, cross-browser certification or full WCAG conformance.

## Public corroboration
- [J-PAL IDCA fellowship yearbook, p. 10](https://www.povertyactionlab.org/sites/default/files/IDCA%202023-24%20Yearbook_2.11.25.pdf#page=10)
- [J-PAL research interview](https://www.linkedin.com/pulse/dataforimpact-insights-from-utkarshs-fellowship-journey-ifezc)
- [data.org fellow cohort](https://data.org/our-work/fellows/)

The new portfolio software was prepared with AI assistance. Earlier research and prototypes involved human-directed work, collaborators and AI-assisted development where applicable. No former-employer code, private venture source, restricted datasets or unpublished research outputs are included. Publication of this portfolio does not grant rights to the underlying private projects.