# Starry Discord Bot Website — flat GitHub Pages version

This version has **no admin page, no Supabase and no subfolders**. Every file belongs directly in the repository root.

## Upload these files to GitHub

- `index.html` — homepage / bot page
- `partnerships.html` — partner server page
- `styles.css` — complete design
- `content.js` — all editable text, features, commands and partner invite links
- `app.js` — homepage behaviour
- `partnerships.js` — Discord invite cards
- `starry-avatar.webp` — bot avatar
- `starry-banner.webp` — bot banner
- `404.html` and `robots.txt`

## Editing the website

Most changes only require `content.js`. Edit the values inside `STARRY_SITE_CONTENT`.

To add a partnered server, add an item inside `STARRY_PARTNERSHIPS`:

```js
{ invite_url: 'https://discord.gg/YOUR_INVITE', is_visible: true }
```

To hide one without deleting it, set `is_visible` to `false`.

The partnership page calls Discord's public invite endpoint when it loads and uses the invite code to display the server name, icon, banner, description and approximate member counts. No bot token is included in the website.

## GitHub Pages

1. Upload all files directly into the repository root.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select `main` and `/ (root)`.
5. Save.
