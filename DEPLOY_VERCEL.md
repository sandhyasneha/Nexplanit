# Deploying Nexplan IT LLC to Vercel

## 0. Prerequisites
- The code is in a Git repository (GitHub / GitLab / Bitbucket).
- `.env` is gitignored (already configured) — never commit secrets.

## 1. Push the code to GitHub
If using Emergent's "Save to GitHub" / export, push the repo. Or manually:
```bash
git init
git add .
git commit -m "Nexplan IT website"
git branch -M main
git remote add origin https://github.com/<you>/nexplanit-website.git
git push -u origin main
```

## 2. Import into Vercel
1. Go to https://vercel.com → **Add New… → Project**.
2. **Import** your GitHub repo.
3. Framework Preset: **Next.js** (auto-detected). Leave Build/Output as default.
4. Click **Deploy** (it will fail or run without env vars — that's fine, we add them next).

## 3. Add Environment Variables
Vercel → Project → **Settings → Environment Variables** (apply to Production + Preview):

| Key | Value |
|-----|-------|
| `RESEND_API_KEY` | `re_...` (mark Sensitive) |
| `SUPABASE_URL` | `https://chgatoaifdfudszkmnav.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | `sb_secret_...` (mark Sensitive) |
| `CONTACT_TO_EMAIL` | `info@nexplanit.com` (optional, already default) |
| `CONTACT_FROM_EMAIL` | set to `Nexplan IT <info@nexplanit.com>` ONLY after the domain is verified in Resend |
| `NEXT_PUBLIC_BASE_URL` | `https://nexplanit.com` (optional) |

> Do NOT set `MONGO_URL` / `DB_NAME` — not needed with Supabase.

Then **Redeploy** (Deployments → ⋯ → Redeploy) so the env vars take effect.

## 4. Add the custom domain (keep DNS at Namecheap)
Because your Resend DKIM/MX/SPF records live in Namecheap, keep Namecheap as your DNS host (do NOT switch nameservers to Vercel — that would drop the Resend records).

1. Vercel → Project → **Settings → Domains → Add** → `nexplanit.com` (and `www.nexplanit.com`).
2. Vercel will show records to add at Namecheap (Advanced DNS):
   - **A record** — Host `@` → Value `76.76.21.21`
   - **CNAME** — Host `www` → Value `cname.vercel-dns.com`
   (Use the exact values Vercel shows you.)
3. Save in Namecheap, then click **Refresh/Verify** in Vercel. These coexist with your Resend `resend._domainkey` / `send` records — no conflict.

## 5. Final email step (after Resend domain verifies)
Once Resend shows `nexplanit.com` as **Verified**:
- Set `CONTACT_FROM_EMAIL=Nexplan IT <info@nexplanit.com>` in Vercel → Redeploy.
- Contact form emails will then deliver to **info@nexplanit.com**.

That's it — the site is live at https://nexplanit.com, storing submissions in Supabase and (after verification) emailing your inbox.
