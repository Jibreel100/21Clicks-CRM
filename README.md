# 21clicks CRM

Single-file CRM for 21Clicks (`index.html`). Hosted on GitHub Pages. Data is shared through Supabase, behind a team login.

- Edit `index.html`, commit to `main`, and the site updates within a minute.
- The Supabase URL and publishable key near the top of the script (`const CLOUD`) are meant to be public. Access is controlled by row-level security in the database, not by hiding the key.
- No customer data is stored in this repo.
