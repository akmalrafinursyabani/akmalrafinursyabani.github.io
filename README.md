# Akmal Rafi Nursya'bani — Portfolio & Blog

Personal portfolio and categorized engineering blog built with **Astro**, following **Material 3 (Soft Green, A11y-focused)** design guidelines and **Plus Jakarta Sans** typography, hosted free on **GitHub Pages**.

## Local Development

```powershell
npm install
npm run dev      # Start local preview at http://localhost:4321
npm run build    # Build static site into dist/
npm run preview  # Preview the production build locally
```

*(If PowerShell blocks `npm`, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once or use `npm.cmd run dev`.)*

## How to Customize

- **Bio, Experience, Education, Certifications & Links:** Edit `src/data/profile.ts`.
- **Replace Certificate Images:** Put your certificate PNG/JPG files inside `public/images/certifications/` and update each `image` path in `src/data/profile.ts`.
- **Replace Profile Photo:** Put your photo inside `public/images/` and update `profile.avatar` in `src/data/profile.ts`.
- **Add a New Blog Post:** Create a new `.md` file in `src/content/blog/` with frontmatter:
  ```yaml
  ---
  title: "Your Article Title"
  description: "Short summary shown on cards and search previews."
  pubDate: 2026-12-03T10:00:00+07:00
  category: "Jetpack Compose"
  tags: ["Kotlin", "Android"]
  heroImage: "/images/blog/your-16x9-image.jpg"
  heroImageAlt: "Accessible image description"
  draft: false
  ---
  ```
  Categories and `/blog/category/<category>` archive pages are generated automatically.

## Deployment

Pushing to `main` automatically runs `.github/workflows/deploy.yml` and publishes to `https://akmalrafinursyabani.github.io`. Make sure **Settings → Pages → Source** is set to **GitHub Actions**.
