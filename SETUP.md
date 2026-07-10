# Starry Website Setup

The website itself is static and can be hosted on GitHub Pages. Secure logins and saved edits use Supabase because GitHub Pages cannot run a private database or password-handling backend.

## 1. Create a Supabase project

1. Create a new project at Supabase.
2. Open **SQL Editor**.
3. Paste and run `supabase/schema.sql`.

This creates:

- `site_content` for editable website text, feature cards and command cards
- `partnerships` for Discord invite links
- `admins` for the list of users allowed to edit
- Row Level Security policies that allow public reads but administrator-only writes

## 2. Create the first administrator

1. In Supabase, open **Authentication → Users**.
2. Create or invite an email/password user.
3. Copy the user's UUID.
4. Run this in the SQL Editor, replacing the example UUID:

```sql
insert into public.admins (user_id)
values ('YOUR-AUTH-USER-UUID');
```

Additional administrators are added the same way. Their passwords remain in Supabase Auth and never appear in the website repository.

## 3. Add the public browser configuration

Open `assets/js/config.js` and replace:

```js
SUPABASE_URL: 'YOUR_SUPABASE_URL',
SUPABASE_PUBLISHABLE_KEY: 'YOUR_SUPABASE_PUBLISHABLE_KEY'
```

Use the project's URL and **publishable key** (or legacy `anon` key). This key is intended for frontend use when Row Level Security is enabled.

Never add any of the following to the repository:

- Supabase secret key
- Supabase service-role key
- Database password
- Discord bot token
- Administrator password

## 4. Deploy the optional Discord invite proxy

The partnership page first attempts to read public invite data directly from Discord. The Supabase Edge Function is a fallback for browsers or networks where the direct request is blocked.

Install the Supabase CLI, log in, then run from the project folder:

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase functions deploy discord-invite --no-verify-jwt
```

The function contains no Discord token. It only proxies Discord's public invite endpoint and returns public server preview data.

## 5. Publish on GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Push to the `main` branch.
4. Open **Repository Settings → Pages**.
5. Under **Build and deployment**, choose **GitHub Actions**.

The included `.github/workflows/pages.yml` publishes the website automatically.

## 6. Edit the live website

Open:

```text
https://YOUR-DOMAIN/admin.html
```

After signing in, administrators can edit:

- Bot name, links and all main page text
- Feature cards
- Command showcase cards
- Partnership invite links, visibility and order

Changes are written to Supabase and appear on the public pages immediately after refresh.

## Discord partnership cards

Only the invite URL is saved. The public page reads the following information from Discord when it loads:

- Server name
- Server icon and banner or splash
- Server description
- Approximate online and total member counts
- Selected public server features
- Server creation month and year, derived from the public guild ID

If Discord cannot return the preview, the card still provides a working invite button.
