# BioVoice — Interactive Photosynthesis Simulation & AI Voice Learning Platform

**Thesis Title:** *BREAKING PHOTOSYNTHESIS MISCONCEPTIONS WITH BIOVOICE: A VIRTUAL SIMULATION WEBSITE EMBEDDED WITH AN AI LEARNING COMPANION FOR SENIOR HIGH SCHOOL LEARNERS*  
**Researchers:** Abdillah G. Sangcopan & Karen M. Villa  
**Thesis Adviser:** Prof. Vanjoreeh Madale  
**Attribution:** Made by MSU–IIT students under BSEd Biology, Department of Science and Mathematics Education, College of Education  
**Partner Research Site & Thesis Pilot Cohort:** Iligan City National High School, Iligan City, Philippines (One intact Grade 12 class who completed Biology 1, `N = 40–60`, SY 2026–2027; curriculum version—2016 K to 12 *General Biology 1* vs. DM 048, s. 2025 pilot continuation under DM 012, s. 2026—flagged for school verification)  
**Simulation Model Scope (`photosynthesisModel.js`):** Coupled light–temperature mathematical model (`26.0 °C` daytime start warming up to `27.4 °C` over 60 s at `10 cm`; `26.0 °C` Dark Control; `18.5 → 18.1 °C` Night cooling; `0.2% NaHCO₃` constant buffer) generating **simulated** bubble outputs rather than empirical measurements.  
**Platform Capacity vs. Thesis Pilot Design:** The website provisions a 200-code capacity pool (`BV-001`–`BV-200`) and optional **Comparison Group** UI controls (Simulation + Teacher-Led Investigation) for classroom scalability, whereas the undergraduate thesis investigates a **single intact Intervention pilot class (`O₁–X–O₂`, assigned from `BV-001`–`BV-060`)**. Logged interaction summaries use **coded (pseudonymous)** participant IDs without storing raw speech-recognition audio recordings.

---

## 1. Quick Start (Local Server)

Run the multi-threaded local research server from this directory:

```bash
cd "/Users/abdillahg.sangcopan/Desktop/Research/AI Website html"
python3 server.py
```

Open **http://localhost:4173** in your browser.

---

## 2. Four-Role Login & Access Reference

When opening the website, the **Welcome & 4-Role Login Screen** is displayed first with **BioVoice (Student-Made BSEd Biology Capstone)** attribution:

1. **Student / Research Participant (`BV-001` to `BV-200`)**
   - **Assigned Intervention Group Codes:** `BV-001` through `BV-054` (Parental Consent & Student Assent verified; Simulation + BioVoice AI active)
   - **Assigned Comparison Group Codes:** `BV-100` through `BV-154` (Parental Consent & Student Assent verified; Simulation + Teacher-Led Support; BioVoice AI off)
   - **Unassigned Spare Codes:** `BV-056`–`BV-099` (Intervention), `BV-155`–`BV-180` (Comparison), `BV-181`–`BV-200` (Reserve)
   - **Unverified Consent Test Code (Rejected at Login):** `BV-055`
   - **Researcher-Issued Classroom PIN:** `2026` (or each code's unique 4-digit individual PIN listed in the Researcher Dashboard, e.g., `BV-001` → `4396`, `BV-100` → `4750`). *Note: Using the last 3 digits of a participant code is strictly rejected.*
2. **Administrator / Researcher**
   - **Username:** `abdillah`
   - **Password:** `sangcopan` (configurable via `.env`)
3. **Teacher**
   - **Username:** `biology_teacher`
   - **Password:** `ICNHSBiology2026!` (configurable via `.env`)
4. **Guest**
   - One-click **Explore as Guest** sandbox mode (demonstration simulation with free switching among *Hydrilla*, *Elodea*, and *Water Hyacinth*, Activity Guide preview, and isolated Sandbox BioVoice demo that never writes to official research logs).

---

## 3. Publishing to GitHub Pages or Google Firebase Hosting (Free Hosting)

### Option A: Publish on GitHub Pages (100% Free, No Credit Card Required)

1. Create a free account at [github.com](https://github.com) and click **New repository** (e.g., `biovoice-msuiit`, set to **Public**).
2. Open Terminal and run:
   ```bash
   cd "/Users/abdillahg.sangcopan/Desktop/Research/AI Website html"
   git init
   git branch -M main
   git add index.html styles.css app.js firebase.json .nojekyll .gitignore README.md
   git commit -m "Deploy BioVoice MSU-IIT platform"
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/biovoice-msuiit.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Your live public URL will be: `https://<YOUR_GITHUB_USERNAME>.github.io/biovoice-msuiit/`

### Option B: Publish on Google Firebase Hosting (Free Spark Plan)

1. Go to [console.firebase.google.com](https://console.firebase.google.com/) and create a project (e.g., `biovoice-msuiit`).
2. Deploy using the Firebase CLI (`firebase.json` is already configured to block `/private_data/**`, `.env`, `server.py`, and `.xlsx`):
   ```bash
   cd "/Users/abdillahg.sangcopan/Desktop/Research/AI Website html"
   npx firebase-tools@latest login
   npx firebase-tools@latest use --add
   npx firebase-tools@latest deploy --only hosting
   ```
3. Your live public URL will be: `https://<YOUR_PROJECT_ID>.web.app`
