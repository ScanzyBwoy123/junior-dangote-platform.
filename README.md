# Junior Dangote Platform

**Junior Dangote — We Turn Ideas Into Digital Solutions.**

A responsive digital hub for Junior Dangote services, projects and contact channels.

## Files
- `index.html` — main website
- `styles.css` — responsive design system
- `app.js` — navigation, project rendering and enquiry form
- `data/projects.json` — editable project registry

## GitHub Pages
Open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

## Add a project
Edit `data/projects.json` and add an object inside the `projects` array:
```json
{
  "name": "Your project",
  "category": "Project category",
  "description": "A short, accurate description.",
  "status": "Existing",
  "url": "https://example.com"
}
```
Use `Existing`, `In Development` or `Upcoming` as the status. The website reads the registry and displays its entries automatically.

## Current integrations and limitations
- WA-AutoBot and PulsePrep are linked as existing projects and continue to run separately.
- Instagram, YouTube and TikTok automation are marked upcoming until implemented.
- The enquiry form opens an email draft. A private live-chat inbox needs a backend, database, staff authentication and access controls; it is not yet live.

## Service model
Junior Dangote offers managed delivery (build, host and maintain), build-and-handover, and build with ongoing maintenance. Hosting, domains and third-party infrastructure are separate costs and should be explained before commitment.
