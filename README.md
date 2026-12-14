# Redspinel — Ultimate Cup (Supabase edition)

React + Vite frontend talking directly to Supabase (Postgres, Auth, Row Level Security). No server to host.

## Setup
1. Create a project at supabase.com. In **SQL Editor** run `supabase/schema.sql`. To add the historical Ultimate Cup results, also run `supabase/import-ultimate-cup-history.sql`. The Red Spinel profile is available on the platform's **About Red Spinel** page. `supabase/seed.sql` is optional fictional sample data; skip it when using the historical records as your data.
2. **Authentication → Users → Add user**: create your administrator login.
3. In the SQL Editor, run `supabase/admin-access.sql`. Then replace `ADMIN_EMAIL_HERE` in `supabase/grant-admin.sql` with the admin user's email and run it. Only users listed in `public.admins` can manage records; everyone else has read-only access.
4. **Project Settings → API**: copy the Project URL and anon key.
5. Scaffold and copy in the source:
   ```bash
   npm create vite@latest client -- --template react
   cd client && npm install lucide-react react-router-dom @supabase/supabase-js
   rm -rf src && cp -r ../client-src src && cp ../client-env.example .env   # then edit .env
   ```
   Add to `index.css` is already handled inside `src/index.css`. Delete the default `src/App.css` reference if Vite re-creates it.
5. `npm run dev`

## Deploy (Vercel)
Push `client/`, import in Vercel (Vite preset), add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Add a rewrite so deep links work: `vercel.json` → `{"rewrites":[{"source":"/(.*)","destination":"/"}]}`.

## Scoring and rankings
Standings are calculated automatically from completed match results: 3 points for a win and 1 for a draw. Ties are broken by goal difference, then goals scored. There are no participation points. All-time standings calculate points across all completed seasons.

The separate **Total ranking** page lists officials' yearly points for participating teams. Enter these points, including decimals, when registering a team for a season, or edit them in **Manage cup → Seasons**. Total ranking points do not affect match standings.

## About and match history
The public **About Red Spinel** page presents the company mission, vision, philosophy, and Ultimate Cup background. The historical import adds the 2022–2024 match results to the regular fixtures and standings, including knockout stage, venue, penalty shoot-outs, goal notes, and cards where provided in the source records. Running the import again does not duplicate those fixtures.

## Using real data
Skip `seed.sql` and add your real clubs in **/admin** (Clubs → Players → Seasons → register clubs → Fixtures → results and goals). Team codes are generated from each club name using the first three letters, with extra letters added to distinguish matching prefixes. For existing teams, run `supabase/update-team-short-codes.sql` once in the Supabase SQL Editor. Every record can be edited or deleted there. If you already ran `seed.sql`, run `supabase/clear-sample-data.sql` once to wipe it.
