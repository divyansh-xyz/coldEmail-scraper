# ColdEmail Scraper - Design & Architecture Context

This document serves as a persistent context ledger for Gemini, detailing the core aesthetic principles, component architecture, UI/UX decisions, and specific feature implementations negotiated throughout the project development lifecycle.

## 1. Core Aesthetic Principles: "Kinetic Noir"

The overarching design language of the platform is rooted in a sleek, hacker-centric, dark-mode aesthetic aimed at enterprise power-users.

* **Color Palette**: 
  * Backgrounds: Deep blacks (`#050505`) and elevated surfaces (`#0E0E0E`, `#131313`).
  * Text: High-contrast pure white (`#FFFFFF`) for primary headings, heavily muted greys (`#A3A3A3`, `#A0A0A0`, `#5E3F3A`) for secondary/metadata.
  * Accents: Aggressive Crimson Red (`#F41A1A`) used strictly for active states, warnings, and vital highlights.
* **Glassmorphism**: Extensive use of heavy background blurs (`backdrop-blur-xl`, `backdrop-blur-2xl`) combined with transparent backgrounds (e.g., `bg-[#0E0E0E]/80`) and extremely subtle border opacities (`border-white/5` or `border-[#F41A1A]/30`).
* **Typography**: Heavy usage of tracking (letter spacing) for uppercase labels (`tracking-widest`, `tracking-[0.2em]`), primarily relying on `Inter` and native robust sans-serif stacks.

## 2. Global Component Architecture

* **Dashboard Sidebar** (`/src/components/DashboardSidebar.tsx`): 
  * A unified, client-side active-route-tracking sidebar mapped to the five main application workflows (`/dashboard`, `/analytics`, `/scraper`, `/templates`, `/profile`). Completely separated from individual page layouts to adhere to DRY principles.
* **Dashboard Footer** (`/src/components/DashboardFooter.tsx`):
  * A custom, globally-applied footer component displaying "LEADEX KINETIC NOIR".
  * It features specialized hover micro-interactions (text transforms and red `drop-shadow` glowing properties) ensuring a unified lower-bounds aesthetic for all dashboard screens.
* **Profile Imagery**:
  * We migrated away from generic `aida-public` placeholder avatars.
  * The global user profile picture is sourced locally from `/profile.jpg` (originally provided by the user as `WhatsApp Image...`) and is seamlessly integrated into dashboard headers and profile settings modules.

## 3. Module Breakdown & Specific UX Solutions

### Command Center (`/dashboard`)
* Features a custom, embedded Top-Nav search bar with a seamless, borderless inner design to replace standard browser outline blobs.
* Profile avatars and names were intentionally scrubbed from this header to preserve visual hierarchy.

### Analytics (`/analytics`)
* Replaced native browser `<select>` dropdowns with highly customized, dark-mode `appearance-none` wrappers.
* Houses a "Floating Tactical HUD" in the bottom-right corner utilizing an intense `backdrop-blur-2xl` glassmorphism effect to display live system metrics over the main canvas.

### Campaigns / Scraper (`/scraper`)
* Focused on clean table lists and action items. Search inputs were refined with `outline-none` focus rings for a smoother interaction model.

### Prospects / Templates (`/templates`)
* Employs state-driven React mechanics (`useState`) instead of static arrays.
* Features a conscious "Empty State" by default, improving the initial load UX before a user selects a specific template from the sidebar or triggers the creation of a "New Template".

### Settings / Profile (`/profile`)
* Contains a redesigned, brutalist **"Danger Zone"** widget. Uses aggressive red ambient glows, dark backgrounds, and stark contrast buttons to highlight destructive actions like 'Delete Account' and 'Security Lockdown'.

## 4. Mobile Responsiveness Strategy

We employed a highly specific strategy for handling complex metric navigation filters across the platform:
* **Desktop Simplification**: Tabular sub-navigation (e.g., `Performance`, `Pipeline` in Analytics or `Security`, `Billing` in Profile) is explicitly **hidden** on desktop viewports (`md:hidden`) to maintain a stark, uninterrupted wide-screen aesthetic.
* **Mobile Sticky Ribbons**: On smaller viewports (`flex md:hidden`), these tabs transform into horizontally-scrollable, absolute or sticky navigation ribbons.
* **Internal Anchor Routing**: All mobile tabs are hooked directly to section IDs (e.g., `href="#pipeline"`, `href="#billing"`) with `scroll-mt-24` applied to the target wrappers to ensure flawless jump-to-section routing without the sticky headers overlapping the content.
