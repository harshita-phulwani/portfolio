# Editing the portfolio

Open `https://<your-site>/admin`, sign in with your password, and add, edit, delete or reorder
**Projects** and **Certifications**, or replace your **Resume**. Changes appear on the live site
within about a minute. Nothing is rebuilt or redeployed.

## One-time setup in Netlify

1. **Link the GitHub repository.** The site must deploy from `harshita-phulwani/portfolio`, branch
   `main`. Uploading the `build` folder by hand does not work, because the admin needs Netlify
   Functions. Build settings come from `netlify.toml`.
2. **Set the password.** In the site's environment variables, add `ADMIN_PASSWORD` with at least
   11 characters (use a password manager and don't reuse another password). Then trigger a new
   deploy so it takes effect.

To change the password, change the variable and redeploy. That also signs out every device.

## Chatbot

The chat answers from your resume facts, projects and certifications.

- **Projects and certifications** you change in the admin are picked up automatically.
- **Resume facts** (jobs, education, skills) are in `netlify/lib/knowledge.mjs`. Uploading a new PDF does not
  change them. Only add things that may be public.
- **AI answers** need a free key from console.groq.com, saved in Netlify as `GROQ_API_KEY`. Stay on Groq's Free
  plan, with no payment method. Without a key, or when the free daily limit is used up, the chat uses its
  built-in answers.

## Certificates folder

Add a certificate PDF to the `certificates/` folder on GitHub and it appears on the website within about 10
minutes, without a deploy. `certificates/README.md` has the steps.

- A GitHub Action (`.github/workflows/certificates.yml`) reads each file and updates `certificates/index.json`.
- The website adds anything in that index that isn't already in the admin's list. The admin's version always wins.

## Good to know

- **Highlight this project** shows a project as a large card at the top. **Filters** decide which filter
  buttons it appears under. The list of filters is in `src/content/categories.js`.
- Work experience is in `src/components/Experience.js`, not in the admin.
- Files can be up to 4 MB: PDF for the resume; PDF, PNG, JPG or WebP for certificates.
- The resume is always at `https://<your-site>/harshita-phulwani-resume.pdf`. Uploading a new one
  replaces it. Until you upload one, the site links to the Google Drive file.
- Deleting a certification also deletes its uploaded file.
- There is no undo or automatic backup. Keep your own copy of your resume and certificates.
- On Netlify's credit-based Free plan (300 credits a month), saving here does not use a deploy
  (15 credits). Visits, functions and storage do use some credits.

## How it works

- `src/admin/` – the admin page
- `netlify/functions/` – sign-in, saving, uploads, and the public content
- `netlify/lib/` – password and session checks, validation, and storage (Netlify Blobs)
- `src/content/*.json` – the built-in content, shown until the first save in the admin and
  whenever live content can't be loaded. After the first save, edit in the admin, not here.

## Running it on your computer

Put a local-only password in a file named `.env` (`ADMIN_PASSWORD=...`). Run `npm run build`,
then `npx netlify-cli@23 dev`, and open http://localhost:8888. Run the build again after changing
code. Local edits made in the admin stay on your computer and never touch the live site.
