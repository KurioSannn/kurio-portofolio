# PRD — Interactive 2D Portfolio

## 1. Product Overview

### Product Name

**Interactive 2D Portfolio**

Working title only.

The final public-facing portfolio may use a more personal or thematic name later.

---

## 2. Product Summary

Interactive 2D Portfolio is a highly visual personal portfolio designed as an interactive game-event-style experience.

Instead of presenting personal information using conventional sections such as:

- About
- Experience
- Projects
- Skills
- Contact

the website presents the same information through a cinematic, interactive, and story-driven experience.

The visual direction takes inspiration from:

- game event microsites
- visual novels
- RPG interfaces
- interactive storybooks
- character archive interfaces
- cinematic promotional websites

The project must remain entirely original in branding, assets, characters, ornamentation, layout, and identity.

The goal is not to clone any existing game website.

The goal is to achieve a similar level of:

- immersion
- polish
- visual storytelling
- animation quality
- atmosphere
- responsiveness

while presenting the owner's actual portfolio.

---

# 3. Product Vision

Create a portfolio where visitors feel like they are entering a small interactive world rather than browsing a conventional personal website.

The portfolio should simultaneously demonstrate:

- frontend engineering ability
- UI/UX ability
- creative direction
- illustration ability
- motion design
- interaction design
- full-stack architecture
- CMS implementation
- performance engineering

The website itself should become one of the strongest portfolio pieces.

---

# 4. Core Product Principles

The project should follow these principles.

## 4.1 Content must remain understandable

The visual presentation may be experimental.

The information must not be.

Users should quickly understand:

- who the owner is
- what they do
- what they have worked on
- what technologies they use
- how to contact them

---

## 4.2 Visual storytelling over conventional layout

Prefer:

```text
Interactive Journey
```

over:

```text
Long landing page
```

Prefer:

```text
Project Archive
```

over:

```text
Generic project cards
```

Prefer:

```text
Interactive Profile
```

over:

```text
About Me paragraph
```

---

## 4.3 Art direction over visual noise

The site should feel rich without becoming chaotic.

Avoid excessive:

- particles
- gradients
- bloom
- blur
- hover effects
- shaders
- constant movement

Every visual effect must support the overall atmosphere.

---

## 4.4 2D-first

This project is intentionally designed around 2D visual composition.

Primary methods:

- layered images
- SVG decoration
- CSS effects
- parallax
- masking
- GSAP animation
- optional PixiJS effects

The project does not require a 3D environment.

---

## 4.5 CMS-driven content

Portfolio content must eventually be editable without modifying application code.

The CMS must manage:

- projects
- experience
- skills
- gallery
- awards
- profile content
- scene assets
- selected presentation settings

Animation implementation remains controlled by code.

---

# 5. Product Goals

## Primary Goals

### G1

Create a memorable portfolio experience that clearly differentiates itself from generic developer portfolios.

### G2

Present professional and creative work clearly.

### G3

Demonstrate strong frontend engineering and interaction design.

### G4

Allow portfolio content to be maintained through a custom CMS.

### G5

Support rich visual assets without unacceptable performance.

### G6

Provide a strong experience on both desktop and mobile.

### G7

Remain accessible even when animation or audio is disabled.

---

# 6. Non-Goals

The following are not primary objectives.

## 6.1 Social platform

The website does not need:

- public user accounts
- comments
- followers
- feeds

---

## 6.2 General website builder

The CMS is specifically designed for this portfolio.

It does not need to become:

- Webflow
- WordPress
- Framer
- general-purpose page builder

---

## 6.3 Animation editor

The CMS should not become a visual animation editor.

Do not expose low-level animation controls such as:

```text
x position
y position
timeline keyframes
GSAP easing
duration
shader values
```

Instead provide high-level presets.

---

## 6.4 Full game

The portfolio may feel game-like.

It is not intended to become a full game.

No unnecessary:

- inventory systems
- combat
- player statistics
- quests
- grinding mechanics
- login rewards

should be introduced.

---

# 7. Target Audience

## Primary Audience

### Recruiters

Need to quickly understand:

- profile
- capabilities
- experience
- projects
- contact information

---

### Developers / Engineers

May inspect:

- architecture
- implementation
- interaction quality
- technologies
- source code

---

### Designers / Creative Professionals

May evaluate:

- art direction
- typography
- animation
- UI quality
- illustration
- interaction design

---

### Potential Collaborators / Clients

Need to understand:

- what can be built
- project quality
- previous work
- how to make contact

---

# 8. Primary User Journey

## Entry

```text
Visitor opens website
        ↓
Critical assets load
        ↓
Intro / Landing scene appears
        ↓
Visitor chooses to enter
```

---

## Main Journey

```text
HOME
 ↓
PROFILE
 ↓
JOURNEY
 ↓
WORKS
 ↓
GALLERY
 ↓
CONTACT
```

The journey does not need to be strictly linear.

Users should be able to navigate directly between sections.

---

# 9. Global Experience

The portfolio should behave like one connected experience.

The visitor should not feel like they are navigating disconnected web pages.

Scene changes should feel intentional.

Possible transition model:

```text
Current Scene
    ↓
UI exits
    ↓
foreground transition
    ↓
background transition
    ↓
new scene enters
    ↓
UI appears
```

Project URLs may still use normal routing internally.

---

# 10. Navigation

Navigation should remain clear despite the experimental presentation.

Required destinations:

- Home
- Profile
- Journey
- Works
- Gallery
- Contact

Optional:

- Resume
- Settings

---

## Navigation Requirements

Navigation should:

- remain discoverable
- work using keyboard
- provide clear active state
- work on mobile
- avoid covering important visual content
- remain usable with animation disabled

---

# 11. Preloader

## Purpose

The preloader exists only to ensure critical assets required for the first scene are ready.

Do not intentionally delay page entry.

---

## Initial Critical Assets

Possible critical assets:

- logo
- hero background
- hero foreground
- main character / illustration
- critical font files
- UI frame
- essential icons

---

## UI

Example:

```text
Preparing Journey

██████████████░░░░░

72%
```

After completion:

```text
ENTER
```

---

## Requirements

The loader must:

- represent actual loading where possible
- provide fallback behavior
- not trap users
- disappear immediately if assets are already cached

---

# 12. Home Scene

## Purpose

Create the strongest first impression.

The scene establishes:

- identity
- visual language
- atmosphere
- primary navigation

---

## Required Content

Home must display:

- name
- primary role / identity
- short tagline
- primary CTA
- navigation
- audio control if audio exists

---

## Example Layout

```text
-------------------------------------------------

           atmospheric environment


        CLEO FIRMAN FERDINAND

        Creative Developer
        Designer • Illustrator


             ENTER JOURNEY


       Sound                Menu

-------------------------------------------------
```

Actual composition should be visually richer.

---

# 13. Profile Scene

## Purpose

Present personal identity without feeling like a conventional About page.

---

## Required Information

- name
- profile image / illustration
- short biography
- professional focus
- creative focus
- resume link
- selected achievements
- selected current roles

---

## Optional Subsections

Possible tabs:

```text
Profile
Story
Capabilities
Highlights
```

Do not create unnecessary tabs if content is insufficient.

---

# 14. Skills / Capabilities

## Goal

Represent capabilities visually without meaningless proficiency percentages.

---

## Categories

Possible categories:

### Engineering

- React
- Next.js
- TypeScript
- backend technologies
- databases
- infrastructure

### Design

- UI/UX
- prototyping
- visual design

### Creative

- illustration
- creative direction
- music

### Tools

- development tools
- design tools
- AI tools

---

## Interaction

Skills may use:

- interactive nodes
- constellations
- clusters
- cards
- talent-tree-inspired presentation

Hover/tap may reveal:

```text
Technology
Description
Related projects
Experience
```

---

# 15. Journey Scene

## Purpose

Present professional growth and major milestones.

---

## Content Types

Journey entries may represent:

- education
- internships
- employment
- organizations
- awards
- programs
- major accomplishments

---

## Entry Structure

Each entry should support:

```text
title
organization
role
start date
end date
description
highlights
media
links
```

---

## Presentation Options

Possible visual treatments:

- map
- path
- timeline
- scrapbook
- chapter book
- journey route

---

# 16. Works Scene

## Purpose

Projects are the core proof of capability.

The Works Scene should receive substantial attention.

---

## Required Project Information

Every project should support:

```text
title
slug
cover
short description
full description
category
year
role
technologies
status
gallery
links
featured
```

Optional:

```text
video
audio
case study
repository
live demo
```

---

# 17. Featured Projects

Featured projects receive stronger presentation.

Possible featured project presentation:

```text
Full-screen artwork

Project title

Short description

Role / Technology

VIEW PROJECT
```

Featured projects may each use unique:

- backgrounds
- accents
- scene arrangements
- transitions

while still following one design system.

---

# 18. Project Cards

Secondary projects may use archive-style cards.

Example:

```text
╭────────────────────────────╮
│                            │
│       PROJECT COVER        │
│                            │
├────────────────────────────┤
│ CLARA                      │
│ AI Legal Contract System   │
│                            │
│ Next.js • AI • PostgreSQL  │
│                            │
│ VIEW ARCHIVE               │
╰────────────────────────────╯
```

Avoid generic SaaS cards.

---

# 19. Project Detail

Each project must have a dedicated URL.

Example:

```text
/works/clara
```

---

## Required Sections

Possible project structure:

```text
Hero
Overview
Problem
Solution
Role
Process
Architecture
Technology
Gallery
Outcome
Links
```

The exact structure may vary per project.

---

## Case Study Flexibility

The CMS should allow project case studies to use reusable content blocks.

Possible blocks:

- text
- image
- image grid
- large showcase
- quote
- technology list
- video
- comparison
- feature highlight

---

# 20. Gallery

## Purpose

Present creative work that does not fit into software projects.

Possible gallery content:

- illustrations
- UI design
- creative experiments
- character artwork
- visual assets

---

## Requirements

Gallery should support:

- responsive layout
- fullscreen viewing
- captions
- optional categories
- lazy loading

---

# 21. Contact Scene

## Purpose

Provide a simple final action.

The experience should end clearly.

---

## Required Contact Options

Possible:

- email
- LinkedIn
- GitHub
- other professional links

---

## Optional Concept

Instead of a conventional contact form, the UI may visually resemble:

```text
Send a Letter
```

but functionality must remain obvious.

---

# 22. Resume

Visitors must be able to access a resume/CV.

Possible placements:

- Profile Scene
- Navigation
- Contact Scene

The resume may open as:

- PDF
- dedicated route

---

# 23. Audio Experience

Audio is optional but recommended.

---

## BGM

Background music should support atmosphere without becoming distracting.

Possible behavior:

```text
Home → Main Theme
Works → same theme or subtle variation
Gallery → optional variation
```

Avoid changing tracks unnecessarily.

---

## SFX

Possible sounds:

- hover
- button selection
- scene transition
- archive opening
- project opening
- UI notifications

---

## Audio UX

Provide:

```text
Sound ON / OFF
```

Optional:

```text
BGM volume
SFX volume
```

Persist preference.

---

# 24. CMS Overview

The portfolio must eventually use Payload CMS.

CMS route example:

```text
/admin
```

Authentication is required.

Public users must not have access.

---

# 25. CMS Dashboard

The dashboard should provide convenient access to:

- Projects
- Journey
- Skills
- Gallery
- Awards
- Media
- Audio
- Site Settings

Optional dashboard cards:

```text
Published Projects
Draft Projects
Recent Changes
Media Count
```

Do not overbuild dashboard analytics.

---

# 26. CMS — Projects

Project editor should support:

## Basic Information

- title
- slug
- summary
- full description
- category
- year
- status

## Media

- cover
- hero image
- gallery
- optional video

## Links

- live demo
- repository
- external links

## Technologies

- technologies
- role
- responsibilities

## Presentation

- accent color
- text theme
- background
- foreground
- ornament style
- animation preset
- optional music

## Publishing

- draft
- preview
- published

---

# 27. CMS — Journey

Fields:

```text
title
organization
role
start date
end date
description
highlights
location optional
logo optional
media optional
order
featured
```

---

# 28. CMS — Skills

Fields:

```text
name
category
icon
description
related projects
display order
featured
```

No percentage field.

---

# 29. CMS — Gallery

Fields:

```text
title
image
description
category
date
tools
featured
order
```

---

# 30. CMS — Awards / Highlights

Fields:

```text
title
organization
date
description
media
link
featured
```

---

# 31. CMS — Site Settings

Global site settings should include:

```text
site title
short description
SEO description
social links
resume
default social image
contact information
copyright
```

---

# 32. CMS — Home Scene

Editable fields:

```text
headline
tagline
main illustration
background
foreground
CTA
optional ambient audio
animation preset
```

Do not expose raw animation numbers.

---

# 33. CMS Preview

Content editors should be able to preview unpublished content.

Preview should support:

- project details
- main scenes
- project presentation
- selected color theme
- selected assets

---

# 34. Content Blocks

For flexible project case studies, use reusable CMS blocks.

Recommended blocks:

```text
RichText
Image
FullWidthImage
ImageGrid
Video
Quote
FeatureList
TechStack
Comparison
Stats
Callout
Spacer
```

Avoid making every block excessively configurable.

---

# 35. Media Library

The CMS should provide a central media library.

Media types:

- illustration
- background
- foreground
- project
- gallery
- icon
- ornament
- audio
- document

---

# 36. Asset Metadata

Each relevant media asset should support:

```text
title
alt text
caption
credit
source
license
```

This is especially important for third-party assets.

---

# 37. Asset Licensing

For third-party assets, record:

```text
author
source URL
license
attribution requirement
```

Prefer permissive licensing.

Assets without clear permission must not be shipped publicly.

---

# 38. Search Engine Support

The site should be discoverable even though it behaves like an interactive experience.

Required:

- metadata
- page title
- OpenGraph
- project metadata
- sitemap
- robots
- semantic content

Project details must remain accessible without requiring the user to finish animation sequences.

---

# 39. Social Sharing

Project pages should generate useful preview information.

Example:

```text
CLARA — AI Legal Contract Assistant
Cleo Firman Ferdinand
```

With:

- project cover
- description
- canonical URL

---

# 40. Responsive Experience

## Desktop

Primary showcase platform.

Desktop should receive the richest composition.

---

## Tablet

Maintain cinematic presentation while simplifying composition where necessary.

---

## Mobile

Mobile must be intentionally designed.

Do not simply shrink desktop.

Possible changes:

```text
Desktop:
text left
character right

Mobile:
character center
text below
```

Some decorative layers may be removed on mobile.

---

# 41. Motion Accessibility

Respect:

```text
prefers-reduced-motion
```

Reduced-motion mode should:

- disable heavy parallax
- minimize transitions
- remove constant environmental movement
- shorten cinematic entrances

Content must remain fully accessible.

---

# 42. Performance Requirements

The website may be asset-heavy.

Performance must remain a core product requirement.

---

## Initial Load

Only load assets required for:

```text
Preloader
Home Scene
Navigation
```

---

## Deferred Loading

Defer:

- gallery images
- distant scenes
- project galleries
- optional audio
- non-critical effects

---

## Scene Prefetch

Once Home is ready:

```text
prefetch likely next scene
```

Example:

```text
Home loaded
     ↓
background preload Profile assets
```

---

# 43. Performance Targets

Targets are guidance, not rigid guarantees.

## Desktop

Target:

```text
60 FPS during normal interaction
```

Avoid persistent animation below acceptable smoothness.

---

## Core Web Vitals

Aim for healthy:

- LCP
- CLS
- INP

---

## Initial Payload

Avoid sending all portfolio assets during first load.

---

# 44. Image Optimization

Use:

- responsive sizing
- modern formats
- lazy loading
- appropriate quality settings
- optimized source dimensions

Do not upload unnecessarily huge images.

Example:

Do not use:

```text
8000 × 5000 image
```

when displayed at:

```text
1600 × 900
```

---

# 45. Loading Failures

If an optional asset fails:

```text
particle
audio
foreground decoration
```

the website should continue functioning.

If major imagery fails, show graceful fallback.

---

# 46. Animation Failure

Navigation must not depend entirely on animation completion.

Provide safety fallbacks.

Users should never become stuck because a GSAP callback fails.

---

# 47. Browser Support

Primary target:

- recent Chrome
- recent Edge
- recent Firefox
- recent Safari

Mobile:

- Android Chrome
- iOS Safari

Avoid depending on experimental APIs without fallback.

---

# 48. Analytics

Basic analytics may be added later.

Potential events:

```text
portfolio_enter
scene_view
project_open
project_demo_click
github_click
resume_download
contact_click
audio_enabled
```

Do not implement invasive analytics.

---

# 49. Privacy

The website should avoid unnecessary tracking.

If analytics are implemented:

- collect only relevant product data
- avoid sensitive personal data
- document the provider

---

# 50. Security

CMS routes require authentication.

Required:

- secure Payload secret
- server-only database credentials
- server-only object storage credentials
- protected admin routes
- validated CMS input

No secret keys in public client bundles.

---

# 51. Product Scope — MVP

The MVP exists to prove the experience.

MVP must contain:

```text
Home Scene
Profile Scene
Journey Scene
Works Scene
Project Detail
Contact
Navigation
Responsive Layout
GSAP Scene Transitions
Basic CMS
PostgreSQL
Media Upload
SEO
```

---

## MVP Visual Scope

Minimum visual assets:

```text
1 main background
1 main character / hero illustration
1 foreground layer
shared UI frame
shared ornament system
basic particles
project covers
```

Do not wait for dozens of final assets before implementing the core.

---

# 52. Product Scope — V1

V1 should add:

```text
Gallery
Full CMS
Draft / Preview
R2 Storage
Project Presentation Settings
Audio
Advanced Responsive Art Direction
Performance Optimization
Reduced Motion Mode
```

---

# 53. Product Scope — V1.5

Optional enhancements:

```text
PixiJS effects
advanced particle system
scene-specific music
page transition masks
advanced gallery presentation
custom project transitions
```

---

# 54. Future Ideas

These are explicitly not required for initial release.

Possible future additions:

- theme variants
- seasonal home scene
- guestbook
- hidden easter eggs
- multilingual portfolio
- developer console easter egg
- alternate soundtrack
- interactive achievement collection
- project search
- article / blog section

Do not implement these before core quality is achieved.

---

# 55. Suggested Information Architecture

```text
/
│
├── Home
│
├── Profile
│
├── Journey
│
├── Works
│   │
│   └── /works/[slug]
│
├── Gallery
│
├── Contact
│
└── Resume
```

CMS:

```text
/admin
```

---

# 56. Suggested Public Experience Flow

```text
OPEN WEBSITE
      ↓
PRELOADER
      ↓
HOME
      ↓
ENTER
      ↓
PROFILE
      ↓
JOURNEY
      ↓
WORKS
      ↓
OPEN PROJECT
      ↓
PROJECT DETAIL
      ↓
BACK TO WORKS
      ↓
GALLERY
      ↓
CONTACT
```

Visitors may jump between destinations through global navigation.

---

# 57. Scene State

Possible core states:

```text
loading
ready
transitioning
active
```

Scene transitions must prevent accidental repeated navigation.

Example:

```text
if transitioning:
    temporarily disable scene navigation
```

Do not lock the user longer than necessary.

---

# 58. Deep Links

If a visitor opens:

```text
/works/clara
```

they should directly reach CLARA.

Do not require entering through Home first.

The project may still display a short contextual transition.

---

# 59. Browser Back / Forward

Browser history must work normally.

Users should be able to:

```text
open project
press Back
return to previous context
```

Do not fight browser navigation.

---

# 60. External Links

External links must be clearly identifiable.

Examples:

- GitHub
- Live Demo
- LinkedIn

Avoid hiding important links behind obscure symbols only.

---

# 61. Empty CMS States

If a CMS section contains no entries:

```text
Gallery empty
Awards empty
```

the public site should hide the section gracefully.

Do not show:

```text
No data available
```

inside the cinematic portfolio unless appropriate.

---

# 62. Error Pages

Create custom:

- 404
- generic error state

They should follow the site's visual identity.

But keep them lightweight.

---

# 63. Project Quality Bar

Before a scene is considered finished, review:

### Visual

- clear focal point
- consistent art direction
- appropriate contrast
- no accidental overlap
- mobile composition works

### Interaction

- understandable navigation
- buttons respond properly
- transitions are smooth
- keyboard support exists

### Engineering

- no major console errors
- no animation memory leaks
- proper cleanup
- optimized assets
- responsive images

### Content

- correct copy
- meaningful alt text
- project data complete

---

# 64. Home Acceptance Criteria

Home is complete when:

- critical assets load correctly
- hero composition works on desktop and mobile
- name and role are visible
- navigation works
- first animation completes without layout shift
- reduced-motion mode works
- entry does not require audio
- scene maintains usable FPS

---

# 65. Profile Acceptance Criteria

Profile is complete when:

- profile information is readable
- portrait/art displays correctly
- resume link works
- layout adapts to mobile
- all interactive tabs work via keyboard
- content remains accessible without animation

---

# 66. Journey Acceptance Criteria

Journey is complete when:

- entries appear in correct chronological/order configuration
- CMS data controls content
- each entry can display optional media
- desktop and mobile presentations remain readable
- timeline/path animation is decorative, not required to understand content

---

# 67. Works Acceptance Criteria

Works is complete when:

- featured projects display correctly
- project cards are CMS-driven
- cards link to dedicated project URLs
- project images lazy-load appropriately
- project presentation is responsive

---

# 68. Project Detail Acceptance Criteria

A project is complete when:

- URL is directly accessible
- metadata is generated
- cover displays correctly
- project details render from CMS
- external links work
- project gallery works
- browser Back behaves correctly
- page is readable without JS animation

---

# 69. Gallery Acceptance Criteria

Gallery is complete when:

- CMS can add/remove items
- images are optimized
- full-size preview works
- captions display when available
- mobile layout works
- loading remains performant

---

# 70. Contact Acceptance Criteria

Contact is complete when:

- professional contact options are visible
- contact links work
- keyboard navigation works
- visual presentation matches portfolio identity
- the user is not required to fill unnecessary information

---

# 71. CMS Acceptance Criteria

CMS is considered usable when the owner can:

- sign in
- create a project
- edit a project
- upload media
- create journey entries
- manage skills
- manage gallery
- update profile
- update site settings
- save drafts
- preview content
- publish changes

without editing source code.

---

# 72. CMS UX Rule

Content management should feel simple.

Editing:

```text
project description
```

should not require understanding:

```text
GSAP
React
CSS
PixiJS
```

The CMS is a content tool.

Not a developer console.

---

# 73. Visual Identity Requirements

The final design should define:

- primary typeface
- secondary typeface
- color system
- frame language
- ornament language
- icon style
- texture system
- animation language

These should be documented separately in:

```text
design.md
```

---

# 74. Asset Strategy

The product may combine:

```text
custom assets
+
licensed third-party assets
+
SVG
+
CSS-generated visuals
+
procedural effects
```

Custom assets should be prioritized for elements strongly tied to identity:

- hero illustration
- major backgrounds
- logo
- signature ornament
- major project artwork

Generic supporting assets may use appropriately licensed packs.

---

# 75. Content Strategy

The portfolio should avoid unnecessary walls of text.

Use:

```text
short copy
+
visual hierarchy
+
optional deeper detail
```

Project detail pages may contain longer case studies.

---

# 76. Tone

Public copy should feel:

- personal
- confident
- creative
- concise
- approachable

Avoid:

- corporate buzzword overload
- exaggerated self-praise
- AI-generated-sounding filler

---

# 77. Technical Showcase

The portfolio itself may contain an optional section explaining its own engineering.

Possible:

```text
Behind the Portfolio
```

Content:

- Next.js
- Payload
- PostgreSQL
- R2
- GSAP
- PixiJS
- asset optimization

This can demonstrate system design without cluttering the main experience.

---

# 78. Success Metrics

Because this is a personal portfolio, success is not primarily measured by traditional SaaS metrics.

Qualitative success:

- visitors remember the portfolio
- projects are easy to understand
- visual quality demonstrates creative capability
- engineering quality demonstrates technical capability

Possible quantitative metrics:

```text
project open rate
resume download
contact clicks
GitHub clicks
average session engagement
```

These metrics are optional.

---

# 79. Development Strategy

Do not build everything simultaneously.

First create one scene at near-final quality.

Recommended:

```text
HOME SCENE
```

Use it to validate:

- visual layering
- animation
- responsive behavior
- asset optimization
- project architecture

Once proven, expand the same systems to remaining scenes.

---

# 80. First Prototype Requirement

The first prototype should contain:

```text
Home Scene
+
one layered 2D background
+
one foreground
+
one main illustration
+
custom fantasy UI frame
+
GSAP intro
+
mouse parallax
+
responsive layout
```

No CMS required for the first visual prototype.

The goal is to confirm the art direction.

---

# 81. Second Prototype Requirement

Add:

```text
Profile
+
Works
+
scene transition
```

Validate navigation architecture.

---

# 82. Third Prototype Requirement

Integrate Payload CMS.

Convert hardcoded content into CMS-managed data.

---

# 83. Final Release Requirement

Release only when:

- visual direction is cohesive
- core content is complete
- mobile works
- CMS is usable
- critical assets are optimized
- accessibility baseline is met
- metadata exists
- links are correct
- no major console/runtime errors remain

---

# 84. Final Product Statement

The final portfolio should feel like:

```text
a personal interactive game-event microsite
```

while functioning like:

```text
a professionally engineered portfolio platform
```

The product succeeds when the presentation itself demonstrates the same level of care as the work being presented.

The visitor should remember not only the projects.

They should remember the experience of viewing them.