# Project Architecture Rules

- Keep standalone academic and partner program pages in `src/pages` and register them in the central React Router configuration, so navigation and direct URLs remain consistent.
- Render related Tutelr program routes through one shared page component, so their structure and calls to action stay consistent.
- Define program menu categories in shared navigation data and adapt desktop columns to the category count, so desktop and mobile show consistent offerings.
- Render Husky certificate courses through a shared page layout in `src/pages`, so course summaries, learning areas and application links stay consistent.
- Define the Diploma timeline in the shared programme structure module and render one shared certification pathway without per-page overrides, so academic and internship durations cannot diverge.
- Keep International Internships as its own page with its copy and photo lists in `src/components/international-internships/internshipData.ts`, so galleries can be swapped without touching layout.
- Render the internship multi-photo sections through the shared Embla-based PhotoCarousel and the single-photo Bali feature through FeatureCarousel, so swipe, navigation and photo proportions remain consistent.
- Render the Bali Saturday learning experiences through LearningCarousel from the `learningExperiences` list, leaving photo and description unset until the user supplies real ones, so nothing invented is shown as programme content.
