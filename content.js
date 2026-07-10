/**
 * STARRY WEBSITE CONTENT
 * ----------------------
 * Edit this file to update website text, feature cards, command cards,
 * the bot invite link, or the list of partner servers.
 *
 * To add a partner, add another object to STARRY_PARTNERSHIPS:
 * { invite_url: 'https://discord.gg/YOUR_CODE', is_visible: true }
 */

window.STARRY_SITE_CONTENT = {
  general: {
    botName: 'Starry',
    inviteLink: 'https://discord.com/oauth2/authorize?client_id=1513589513648345368',
    heroEyebrow: 'YOUR SERVER, BUT BRIGHTER',
    heroTitle: 'One bot. Every system your Discord server needs.',
    heroText: 'Starry combines serious moderation, natural-language AI, music, tickets, leveling, server utilities and community tools in one polished experience.',
    cardText: 'A complete server manager with AI at its core.',
    featuresTitle: 'Powerful enough for staff. Friendly enough for everyone.',
    featuresText: 'Replace a pile of disconnected bots with one consistent experience — from the first welcome message to advanced moderation workflows.',
    aiTitle: 'Manage your server in plain English.',
    aiText: 'Ask Starry to moderate members, clean channels, manage roles or adjust permissions. The built-in AI understands natural instructions while still respecting Discord permissions.',
    commandsTitle: 'Clear commands. No clutter.',
    commandsText: 'Starry supports modern slash commands and selected prefix commands for fast, familiar server management.',
    partnerPromoTitle: 'Discover communities partnered with Starry.',
    partnerPromoText: 'Explore featured Discord servers through live invite cards that automatically show their current information.',
    ctaTitle: 'Give your server a brighter future.',
    ctaText: 'Invite Starry and bring moderation, AI, entertainment and community management under one roof.',
    partnershipsTitle: 'Communities worth discovering.',
    partnershipsText: 'These live cards are generated from each Discord invite link, so member counts, descriptions, icons and banners stay current automatically.',
    partnerApplyTitle: 'Want your server featured here?',
    partnerApplyText: 'Partnership listings are managed by the Starry team. Reach out through the support server or an existing contact channel.',
    footerText: 'A feature-rich Discord bot made to keep communities safe, active and beautifully organised.'
  },
  features: [
    { icon: '✦', title: 'Starry AI', description: 'Chat naturally, generate images and perform permission-aware moderation actions through plain-English instructions.', tag: 'AI & AUTOMATION' },
    { icon: '🛡', title: 'Advanced moderation', description: 'Warn, timeout, kick, ban, clear messages, lock channels and use an interactive moderation dashboard.', tag: 'STAFF TOOLS' },
    { icon: '◉', title: 'Automod & protection', description: 'Block links, emoji spam, restricted words, rapid spam and suspicious new accounts with configurable exceptions.', tag: 'SERVER SAFETY' },
    { icon: '🎫', title: 'Tickets & applications', description: 'Create private support tickets and staff or partner applications with claiming, closing and transcripts.', tag: 'SUPPORT' },
    { icon: '♫', title: 'Music playback', description: 'Play, pause, resume, skip and queue music from supported sources with simple slash commands.', tag: 'ENTERTAINMENT' },
    { icon: '↗', title: 'Leveling & reputation', description: 'Reward activity with XP, ranks, leaderboards, message counts and peer-to-peer reputation.', tag: 'ENGAGEMENT' },
    { icon: '文', title: 'Translation', description: 'Translate typed text or replied-to messages into another language directly inside Discord.', tag: 'UTILITY' },
    { icon: '◇', title: 'Roles & reaction roles', description: 'Create, delete, give and remove roles, then build reaction-role panels for self-assignment.', tag: 'ORGANISATION' },
    { icon: '⚙', title: 'Server setup suite', description: 'Configure welcome and goodbye messages, logs, live statistics, counting, media-only channels and join-to-create voice.', tag: 'SETUP' },
    { icon: '★', title: 'Community extras', description: 'Run giveaways, Truth or Dare, AFK statuses, user lookups, emoji importing and bump tracking.', tag: 'COMMUNITY' },
    { icon: '☰', title: 'Detailed logging', description: 'Track joins, leaves, role updates, edited messages, deleted messages and moderation events.', tag: 'AUDIT TRAIL' },
    { icon: '◆', title: 'Protected members', description: 'Protect selected members from staff actions and automatically reverse unauthorised bans where possible.', tag: 'OWNER CONTROL' }
  ],
  commands: [
    { command: '/modpanel @user', description: 'Open the interactive moderation dashboard.' },
    { command: '/ticketsetup', description: 'Create a complete support ticket panel.' },
    { command: '/play song', description: 'Play music in your current voice channel.' },
    { command: '/translate language text', description: 'Translate text into another language.' },
    { command: '/setupstats', description: 'Create live member and bot count channels.' },
    { command: '/rr spawn', description: 'Build a reaction-role panel.' },
    { command: '/giveaway', description: 'Start a timed giveaway with multiple winners.' },
    { command: '/rank', description: 'Show a member’s level, XP and progress.' }
  ]
};

window.STARRY_PARTNERSHIPS = [
  { id: 'default-1', invite_url: 'https://discord.gg/Y8ZdqTPpZW', sort_order: 0, is_visible: true },
  { id: 'default-2', invite_url: 'https://discord.gg/8K4aWfht6r', sort_order: 1, is_visible: true }
];
