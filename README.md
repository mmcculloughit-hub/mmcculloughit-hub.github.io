# mmcculloughit-hub.github.io

Self-contained, multi-page **GitHub Pages** portfolio for **Monique McCullough** — *Client & CS Operations · Queue Systems · Technical Support* (Montclair, NJ).

Live target URL: **https://mmcculloughit-hub.github.io**

Every case study, taxonomy table, Chart.js visualization, glossary, and interactive tool lives natively inside its own HTML page — with **zero outbound Google Docs links** and full sanitization (no client PII, phone numbers, ECM IDs, order numbers, spend figures, SKU codes, Wi-Fi passwords/SSIDs, or private job-search notes).

## Repository Structure

| File | Purpose |
| :--- | :--- |
| `index.html` | Visual Home / Preview Hub linking to all case studies, publication hub, skill tracker, about, and contact pages |
| `case-study-01.html` | **Case Study 01:** Enterprise CRM Case-Notation & Incident Triage Framework (`TASK MANAGER.pdf`, standalone, interactive filter/search for 25+ request types, `SF \| CSI` card mockup, 74-term sanitized glossary) |
| `case-study-02.html` | **Case Study 02:** Custom No-Code CRM, Lead-Scoring & AI-Assisted Outreach Engine (unified 3-layer system, Chart.js scoring rubric & 507-client batch pacing charts, interactive anti-fatigue counter simulator) |
| `case-study-03.html` | **Case Study 03:** Linux Mint 22.3 Cinnamon Migration & Hardware Upgrade (interactive timeline, 4 GB → 8 GB Timetec RAM upgrade, Chart.js before/after swap & RAM charts, KVM/QEMU lab readiness) |
| `intel-brief.html` | **The Intel Brief:** CTI publication hub, methodology showcase, visual brief anatomy, and placeholder link for `cti-intelligence-briefs` |
| `skill-tracker.html` | **Interactive Cybersecurity Skill Tree & Learning Tracker:** 14 tracks, XP/readiness bar, Chart.js domain breakdown, `localStorage` auto-save, JSON Export/Import, and Portfolio View (Locked) toggle |
| `about.html` | Executive bio (8+ years Tiffany & Co. / LVMH enterprise operations → IT Operations, SaaS Support & Cyber Threat Intelligence) |
| `contact.html` | Clean inquiry page with client-side message builder (no raw email exposed) and GitHub profile link |
| `styles.css` | Shared executive dark/light CSS design system |
| `site.js` | Shared theme toggle (`localStorage`), mobile navigation, active link highlight, and copy/toast helpers |

## How to Publish on GitHub Pages (Step-by-Step)

1. Sign in to GitHub as **`mmcculloughit-hub`**.
2. Create a new **public** repository named exactly **`mmcculloughit-hub.github.io`** (leave README/gitignore unchecked since these files already include `README.md`).
3. Upload all files from this folder directly into the **root** of the repository (so `index.html` sits at the top level, not inside a subfolder):
   - Click **Add file → Upload files**
   - Drag and drop all 11 files (`index.html`, `case-study-01.html`, `case-study-02.html`, `case-study-03.html`, `intel-brief.html`, `skill-tracker.html`, `about.html`, `contact.html`, `styles.css`, `site.js`, `README.md`)
   - Click **Commit changes**
4. Open **Settings → Pages**.
5. Under **Build and deployment → Source**, choose **Deploy from a branch**.
6. Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
7. Wait 1–2 minutes and visit **`https://mmcculloughit-hub.github.io`**.

## Local Preview (Optional)

You can double-click `index.html` to preview directly in any browser, or run a lightweight local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
