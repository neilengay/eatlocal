# Eat Like A Local — eatlocal.asia
## Setup Guide for Neil

---

## STEP 1 — Set up your database (Supabase)

1. Go to **supabase.com** → sign in with GitHub
2. Click **New Project** → name it `eatlocal` → pick Singapore region
3. Once ready, go to **SQL Editor** → click **New Query**
4. Open the file `supabase-setup.sql` from this folder
5. Copy everything and paste it into the SQL editor
6. Click **Run** — you should see 5 vendors appear

---

## STEP 2 — Get your API keys

1. In Supabase, go to **Settings → API**
2. Copy:
   - **Project URL** → looks like `https://xxxxx.supabase.co`
   - **anon public key** → long string starting with `eyJ...`

---

## STEP 3 — Add your keys to Vercel

1. Go to **vercel.com** → import your GitHub repo
2. Before deploying, click **Environment Variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your anon key
3. Click **Deploy**

---

## STEP 4 — Connect eatlocal.asia

1. In Vercel, go to your project → **Settings → Domains**
2. Add `eatlocal.asia`
3. Vercel will show you two DNS records to add
4. Go to **GoDaddy → DNS → Manage**
5. Add the records Vercel shows you
6. Wait 10–30 minutes — your site is live!

---

## Adding new vendors later

Go to Supabase → **Table Editor → vendors → Insert Row**
Fill in the fields. The vendor appears on the map immediately.

No coding needed!
