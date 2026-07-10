const grid = document.getElementById('partner-grid');
const empty = document.getElementById('partner-empty');

function inviteCode(url) {
  const value = String(url || '').trim();
  const match = value.match(/(?:discord\.gg\/|discord(?:app)?\.com\/invite\/)([A-Za-z0-9-]+)/i);
  return match?.[1] || (/^[A-Za-z0-9-]+$/.test(value) ? value : '');
}

function discordImage(kind, guildId, hash, size = 1024) {
  if (!guildId || !hash) return '';
  const extension = hash.startsWith('a_') ? 'gif' : 'png';
  return `https://cdn.discordapp.com/${kind}/${guildId}/${hash}.${extension}?size=${size}`;
}

function snowflakeDate(id) {
  try {
    const timestamp = Number((BigInt(id) >> 22n) + 1420070400000n);
    return new Date(timestamp);
  } catch {
    return null;
  }
}

function titleCaseFeature(feature) {
  return String(feature || '')
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .replace('Community Exp Large Unavailable', 'Community')
    .replace('Community Exp Large Gated', 'Community');
}

function extractTraits(data) {
  const profileTraits = data?.profile?.traits || data?.guild?.profile?.traits || [];
  const fromProfile = profileTraits.map((trait) => {
    if (typeof trait === 'string') return trait;
    return trait?.label || trait?.name || trait?.emoji_name || '';
  }).filter(Boolean);
  if (fromProfile.length) return fromProfile.slice(0, 4);

  const useful = new Set(['COMMUNITY', 'DISCOVERABLE', 'VERIFIED', 'PARTNERED', 'WELCOME_SCREEN_ENABLED', 'NEWS']);
  return (data?.guild?.features || [])
    .filter((feature) => useful.has(feature))
    .slice(0, 4)
    .map(titleCaseFeature);
}

function normaliseInvite(data, sourceUrl) {
  if (data?.server) return data.server;
  const guild = data?.guild || {};
  const code = data?.code || inviteCode(sourceUrl);
  const fallbackBanner = guild.splash ? discordImage('splashes', guild.id, guild.splash) : '';
  return {
    code,
    inviteUrl: `https://discord.gg/${code}`,
    id: guild.id || '',
    name: guild.name || 'Discord Community',
    description: guild.description || 'Join this partnered Discord community and discover what it has to offer.',
    iconUrl: discordImage('icons', guild.id, guild.icon, 256),
    bannerUrl: discordImage('banners', guild.id, guild.banner, 1024) || fallbackBanner,
    memberCount: Number(data?.approximate_member_count || 0),
    onlineCount: Number(data?.approximate_presence_count || 0),
    traits: extractTraits(data),
    createdAt: snowflakeDate(guild.id)?.toISOString() || '',
    expiresAt: data?.expires_at || '',
    verified: (guild.features || []).some((feature) => ['VERIFIED', 'PARTNERED'].includes(feature))
  };
}

async function fetchDirect(code) {
  const response = await fetch(`https://discord.com/api/v10/invites/${encodeURIComponent(code)}?with_counts=true&with_expiration=true`, {
    headers: { Accept: 'application/json' }
  });
  if (!response.ok) throw new Error(`Discord returned ${response.status}`);
  return response.json();
}


async function fetchInvite(url) {
  const code = inviteCode(url);
  if (!code) throw new Error('Invalid Discord invite link');
  const raw = await fetchDirect(code);
  return normaliseInvite(raw, url);
}

function number(value) {
  return new Intl.NumberFormat('en', { notation: value >= 10000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(value || 0);
}

function dateLabel(iso) {
  if (!iso) return 'Date unavailable';
  const date = new Date(iso);
  if (Number.isNaN(date.valueOf())) return 'Date unavailable';
  return `Est. ${date.toLocaleDateString('en', { month: 'short', year: 'numeric' })}`;
}

function fallbackIcon(name) {
  const canvas = document.createElement('canvas');
  canvas.width = 180;
  canvas.height = 180;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 180, 180);
  gradient.addColorStop(0, '#536fce');
  gradient.addColorStop(1, '#17203e');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 180, 180);
  ctx.fillStyle = '#fff5bd';
  ctx.font = '700 70px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText((name || 'D').trim().charAt(0).toUpperCase(), 90, 96);
  return canvas.toDataURL();
}

function createCard(server) {
  const card = document.createElement('article');
  card.className = 'partner-card';

  const banner = document.createElement('div');
  banner.className = 'partner-banner';
  if (server.bannerUrl) banner.style.backgroundImage = `url("${server.bannerUrl.replaceAll('"', '')}")`;

  const icon = document.createElement('img');
  icon.className = 'partner-icon';
  icon.alt = `${server.name} server icon`;
  icon.src = server.iconUrl || fallbackIcon(server.name);
  icon.addEventListener('error', () => { icon.src = fallbackIcon(server.name); }, { once: true });
  banner.append(icon);

  const body = document.createElement('div');
  body.className = 'partner-card-body';

  const title = document.createElement('div');
  title.className = 'partner-title';
  const heading = document.createElement('h3');
  heading.textContent = server.name;
  title.append(heading);
  if (server.verified) {
    const verified = document.createElement('span');
    verified.className = 'partner-verified';
    verified.title = 'Verified or partnered server';
    verified.textContent = '✦';
    title.append(verified);
  }

  const counts = document.createElement('div');
  counts.className = 'partner-counts';
  const onlineDot = document.createElement('i');
  onlineDot.className = 'count-dot online';
  const online = document.createElement('span');
  online.textContent = `${number(server.onlineCount)} Online`;
  const memberDot = document.createElement('i');
  memberDot.className = 'count-dot';
  const members = document.createElement('span');
  members.textContent = `${number(server.memberCount)} Members`;
  counts.append(onlineDot, online, memberDot, members);

  const established = document.createElement('div');
  established.className = 'partner-counts';
  established.textContent = dateLabel(server.createdAt);

  const description = document.createElement('p');
  description.className = 'partner-description';
  description.textContent = server.description;

  const traits = document.createElement('div');
  traits.className = 'partner-traits';
  (server.traits || []).forEach((trait) => {
    const badge = document.createElement('span');
    badge.className = 'partner-trait';
    badge.textContent = trait;
    traits.append(badge);
  });
  if (!server.traits?.length) {
    const badge = document.createElement('span');
    badge.className = 'partner-trait';
    badge.textContent = 'Discord Community';
    traits.append(badge);
  }

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'partner-details-toggle';
  toggle.textContent = 'Show details';
  const extra = document.createElement('div');
  extra.className = 'partner-extra';
  extra.textContent = `Invite: discord.gg/${server.code}${server.expiresAt ? ` · Expires ${new Date(server.expiresAt).toLocaleString('en')}` : ' · Permanent invite'}`;
  toggle.addEventListener('click', () => {
    const expanded = card.classList.toggle('expanded');
    toggle.textContent = expanded ? 'Hide details' : 'Show details';
  });

  const join = document.createElement('a');
  join.className = 'partner-join';
  join.href = server.inviteUrl;
  join.target = '_blank';
  join.rel = 'noopener';
  join.textContent = 'Go to Server';

  body.append(title, counts, established, description, traits, toggle, extra, join);
  card.append(banner, body);
  return card;
}

function createErrorCard(partnership) {
  const code = inviteCode(partnership.invite_url) || 'unknown';
  const card = document.createElement('article');
  card.className = 'partner-card error';
  const banner = document.createElement('div');
  banner.className = 'partner-banner';
  banner.style.backgroundImage = "linear-gradient(135deg, rgba(38,53,104,.45), rgba(17,19,27,.75)), url('starry-banner.webp')";
  const icon = document.createElement('img');
  icon.className = 'partner-icon';
  icon.alt = '';
  icon.src = fallbackIcon('D');
  banner.append(icon);
  const body = document.createElement('div');
  body.className = 'partner-card-body';
  const title = document.createElement('div');
  title.className = 'partner-title';
  const heading = document.createElement('h3');
  heading.textContent = 'Discord Community';
  title.append(heading);
  const description = document.createElement('p');
  description.className = 'partner-description';
  description.textContent = 'Discord could not provide live server information right now. The invite can still be opened directly.';
  const join = document.createElement('a');
  join.className = 'partner-join';
  join.href = partnership.invite_url || `https://discord.gg/${code}`;
  join.target = '_blank';
  join.rel = 'noopener';
  join.textContent = 'Open Invite';
  body.append(title, description, join);
  card.append(banner, body);
  return card;
}

async function init() {
  const partnerships = (window.STARRY_PARTNERSHIPS || []).filter((item) => item.is_visible !== false);
  grid.replaceChildren();
  if (!partnerships.length) {
    empty.hidden = false;
    return;
  }
  const results = await Promise.allSettled(partnerships.map((item) => fetchInvite(item.invite_url)));
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') grid.append(createCard(result.value));
    else {
      console.warn('Could not fetch Discord invite:', result.reason);
      grid.append(createErrorCard(partnerships[index]));
    }
  });
}

init().catch((error) => {
  console.error(error);
  grid.replaceChildren();
  empty.hidden = false;
});
