# Starry Discord Bot Website

A complete English-language website for the Starry Discord bot.

## Included

- Polished responsive landing page inspired by the supplied Starry artwork
- Feature overview based on the supplied bot source code
- Live Discord partnership cards generated from invite links
- Secure administrator login through Supabase Auth
- Website-based content editor
- GitHub Pages deployment workflow
- Supabase database schema and optional Discord invite Edge Function

## Pages

- `index.html` — main bot page and default homepage
- `partnerships.html` — partnered Discord servers
- `admin.html` — administrator login and content editor

## Important security design

GitHub Pages serves static files, so it cannot securely store passwords or process private server-side authentication by itself. This project uses Supabase Auth and Row Level Security instead. Only the public Supabase publishable key belongs in the browser configuration; administrator passwords and backend secret keys remain outside the repository.

Read [SETUP.md](SETUP.md) before deployment.
