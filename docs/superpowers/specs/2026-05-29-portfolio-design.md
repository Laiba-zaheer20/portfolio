# Portfolio Website Design Spec
**Owner:** Laiba Zaheer  
**Date:** 2026-05-29  
**Status:** Approved

---

## 1. Goal

A personal portfolio website that professionally showcases Laiba Zaheer's data science, ML, and data engineering projects. Primary audience is recruiters and hiring managers. The site must be easy to share and allow visitors to explore individual projects in detail.

---

## 2. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | Fast, static-exportable, clean per-project URLs |
| Styling | Tailwind CSS | Utility-first, consistent design tokens |
| Hosting | Vercel (free tier) | One-command deploy, CDN, HTTPS |
| Content | Hardcoded JS objects | No database needed; adding a project = adding an object |
| Language | TypeScript | Type safety for component props |

---

## 3. Design System

**Visual style:** Design C — Minimal Emerald  
Dark navbar/hero + light content sections. Clean, understated, professional.

**Color tokens:**
```
bg-hero:       #111827  (gray-900)
bg-section:    #f9fafb  (gray-50)
bg-section-alt:#ffffff
accent-primary:#10b981  (emerald-500)  — ML project, links, labels
accent-secondary:#3b82f6 (blue-500)   — DWH project
text-primary:  #111827
text-muted:    #6b7280
text-light:    #9ca3af
border:        #e5e7eb
```

**Typography:**
- Headings: system sans-serif, font-weight 700–800
- Body: system sans-serif, font-weight 400–500
- Section labels: 0.72rem, uppercase, letter-spacing 3px, emerald color

**Spacing:** 80px vertical padding per section, 8% horizontal padding.

---

## 4. Pages

### 4.1 Landing Page (`/`)

Single scrollable page with 6 sections rendered as React components:

#### Hero
- Dark background (`#111827`)
- Eyebrow: "Data Scientist & ML Engineer" (emerald, uppercase, letter-spaced)
- H1: "Laiba Zaheer." (large, bold, white)
- Tagline below H1: "Turning data into decisions." (muted color, smaller)
- Description: "Building intelligent systems from raw data — ML research, data pipelines, and BI dashboards that drive real decisions."
- Two CTAs: "View Projects" (emerald filled) + "LinkedIn ↗" (ghost border)
- No stats row — keep it clean

#### About
- Light background
- Left: initials avatar circle (emerald gradient)
- Right: 2-paragraph bio (drafted below)
- Links: LinkedIn + GitHub (placeholder)

**Bio draft:**
> I'm a data professional with hands-on experience in machine learning research, data warehousing, and business intelligence. My work spans the full data stack — from building ETL pipelines with Apache Airflow to training and evaluating deep learning models for real-world forecasting tasks.
>
> I enjoy turning messy, complex datasets into clear, actionable insights. Whether it's comparing LSTM vs Random Forest on traffic sensor data or designing a star schema for an HIV/TB clinic, I care about building things that are technically rigorous and practically useful.

#### Skills
- Alt background (white)
- 4 groups in a responsive grid:
  - **Languages:** Python, SQL
  - **Machine Learning:** scikit-learn, TensorFlow, Keras, LSTM, Random Forest, Linear Regression
  - **Data Engineering:** Apache Airflow, PostgreSQL, MySQL, Docker, ETL Pipelines, Star Schema
  - **BI & Analytics:** Power BI, Kimball DWH, Data Modeling
- Each skill is an emerald-tinted pill badge

#### Projects
- Gray-50 background
- Section label + h2
- 2-column responsive grid of `ProjectCard` components
- Each card: colored top bar, domain label, title, description, stack tags, "View Project →" link

#### Contact
- White background, centered
- H2: "Let's Connect"
- Short line: "Open to data engineering, ML, and analytics roles."
- Two buttons: LinkedIn (filled) + Email (ghost)
- Email: laiba.zaheer@ids-astra.com

#### Footer
- Dark background (`#111827`)
- "© 2026 Laiba Zaheer · Built with Next.js & Tailwind CSS"

---

### 4.2 Project Page — Traffic Prediction (`/projects/traffic-prediction`)

**Accent color:** emerald (`#10b981`)

**Sections:**
1. **Header** — dark hero band: title, domain badge, stack tags, GitHub button (placeholder), back link
2. **Overview** — Problem statement + objectives (from paper)
3. **Dataset** — METR-LA: 207 sensors, 5-min intervals, March–June 2012, 34,272 timesteps/sensor
4. **Methodology** — 3 cards: Linear Regression, Random Forest, LSTM — each with brief description and key config
5. **Results** — Comparison table (MAE at 30-min horizon: LR 6.38, LSTM 2.37, RF 1.57) + key takeaways
6. **Visualizations** — Image grid of charts from the report:
   - `actual_vs_predicted_random.png`
   - `lstm_actual_vs_predicted.png`
   - `error_by_time.png`
   - `lstm_error_by_horizon.png`
   - `scatter_residuals.png`
   - `hourly_avg_speed.png`
7. **Footer strip** — GitHub (placeholder) + back to projects

---

### 4.3 Project Page — Healthcare DWH (`/projects/healthcare-dwh`)

**Accent color:** blue (`#3b82f6`)

**Sections:**
1. **Header** — dark hero band: title, domain badge, stack tags, GitHub button (placeholder), back link
2. **Overview** — Problem statement: clinic had no consolidated view of patient programs, visit volumes, or demographic patterns
3. **Architecture** — Visual pipeline diagram (HTML/CSS): MySQL (OpenMRS) → Airflow → PostgreSQL Staging → DWH (Star Schema) → Power BI
4. **Data Model** — Kimball star schema description: fact tables + dimension tables (patient, date, program, encounter type)
5. **Pipeline** — Airflow DAG topology: DAG 1 (extract_openmrs_to_staging) → DAG 2 (staging_to_dwh_transform)
6. **KPIs & Dashboard** — 7 KPIs tracked in Power BI:
   - Total Active Patients (monthly count)
   - Program Enrollment Split (HIV vs TB %)
   - Encounter Volume (monthly count)
   - Return Visit Rate (target: >75% green, 60–75% amber, <60% red)
   - Adult vs Pediatric Split (%)
   - Observation Load per Patient (avg count)
   - Co-enrollment Rate (patients in >1 program %)
7. **Key Findings** — Key insights from the project:
   - Free-flow conditions dominate (>98% of timesteps), making congestion detection the hardest problem
   - Return visit rate threshold aligns with WHO HIV treatment retention benchmarks
   - HIV/TB co-enrollment is clinically significant as a leading cause of mortality in these settings
   - Dashboard designed for low-to-medium technical literacy: plain labels, no raw concept IDs
8. **Footer strip** — GitHub (placeholder) + back to projects

---

## 5. Components

| Component | Props | Notes |
|---|---|---|
| `Navbar` | none | Sticky, dark bg, logo + nav links |
| `Hero` | none | Static content |
| `About` | none | Static content |
| `Skills` | none | Static skill groups |
| `ProjectCard` | `title, domain, description, stack[], slug, accentColor, badge` | Links to `/projects/[slug]` |
| `ProjectHeader` | `title, domain, stack[], githubUrl, accentColor` | Reused on both project pages |
| `Footer` | none | Static |

All components are server components (no `"use client"`) unless interactivity is needed.

---

## 6. Routing

```
/                           → Landing page
/projects/traffic-prediction → ML project detail
/projects/healthcare-dwh     → DWH project detail
```

Static export (`next export`) — no server required, deploys as plain files on Vercel.

---

## 7. Assets

Images from the ML report copied to `/public/images/traffic/`:
- `actual_vs_predicted_random.png`
- `lstm_actual_vs_predicted.png`
- `error_by_time.png`
- `lstm_error_by_horizon.png`
- `scatter_residuals.png`
- `hourly_avg_speed.png`
- `speed_distribution.png`
- `boxplot.png`

Screenshots of the Power BI dashboard added later to `/public/images/healthcare/`.

---

## 8. GitHub & Deployment

- GitHub repos: placeholders now, to be added later
- Deployment: push to GitHub → Vercel auto-deploys on every push
- Domain: Vercel-provided subdomain initially (e.g. `laiba-portfolio.vercel.app`)

---

## 9. Out of Scope

- CMS or admin panel
- Authentication
- Blog
- Animations beyond CSS hover transitions
- Mobile-specific layouts beyond Tailwind responsive breakpoints
- Contact form (LinkedIn + email link is sufficient)
