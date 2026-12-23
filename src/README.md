# RSVP Deploy Folder — Ready to Share

This folder is **self-contained** — everything needed to preview the RSVP is inside it.

```
deploy/
├── index.html
└── assets/photos/together/
    ├── marina-hero.jpeg
    └── together-04.jpeg
```

## Fastest way to get a shareable URL (~60 seconds, no signup)

### Option A · Netlify Drop (recommended)
1. Open **https://app.netlify.com/drop** in your browser
2. **Drag this entire `deploy` folder** onto the page
3. Netlify uploads it and gives you a URL like `random-name-123456.netlify.app`
4. **Copy that URL and share it** — anyone can open it on any device
5. Site stays live for ~1 hour without an account. Sign up (free, 30 sec via GitHub/email) to keep it permanently.

### Option B · GitHub Pages (if you have GitHub)
1. Create a new public repo
2. Upload the contents of this `deploy` folder to it
3. Go to Settings → Pages → deploy from `main` branch
4. URL: `https://<yourusername>.github.io/<repo-name>`

### Option C · Vercel (needs signup)
1. Sign up at https://vercel.com (free)
2. `vercel deploy` from this folder (needs Node.js) OR use their upload UI

## What friends will see

- Same 5 scenes: hero (warm gradient + ornate card with photo) → question (marina photo + Yes/No) → form → thank-you
- Fully functional except the **submit doesn't save anywhere yet** (backend not wired). Form data logs to browser console only.
- Perfect for feedback on the **design, flow, wording, photo, colors** — all the visual stuff.

## Once feedback is in

Come back to Claude and we:
1. Iterate on the design tweaks
2. Set up Supabase + Vercel properly so submissions actually save
3. Deploy the final version at a custom URL

---

## Currently references

- `marina-hero.jpeg` — used on Question, Form, Thanks-Yes, Thanks-No scenes as full background
- `together-04.jpeg` — used inside the ornate hero card (the circular photo of you two facing the camera)
