/**
 * Discord helpers for the chat integration.
 * Centralized so the message endpoint and the SSE stream share logic.
 */

interface DiscordMessage {
  id: string
  content: string
  timestamp: string
  author: { bot?: boolean; username?: string }
}

export interface ChatReply {
  id: string
  content: string
  timestamp: string
}

export interface CreateThreadResult {
  threadId: string | null
  reason?: string
}

export interface PostToThreadResult {
  ok: boolean
  reason?: string
}

const WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL
const BOT_TOKEN = process.env.DISCORD_BOT_TOKEN

export function isDiscordConfigured(): boolean {
  return Boolean(WEBHOOK_URL)
}

/**
 * Visitor info collected client-side and sent with the first message.
 */
export interface VisitorInfo {
  timezone?: string
  language?: string
  screen?: string
  referrer?: string
  page?: string
}

function formatVisitorEmbed(visitorId: string, ip: string, info: VisitorInfo) {
  const fields: Array<{ name: string; value: string; inline: boolean }> = [
    { name: 'Visitor ID', value: `\`${visitorId}\``, inline: true },
    { name: 'IP', value: `\`${ip}\``, inline: true },
  ]

  if (info.timezone) {
    fields.push({ name: 'Timezone', value: info.timezone, inline: true })
  }
  if (info.language) {
    fields.push({ name: 'Language', value: info.language, inline: true })
  }
  if (info.screen) {
    fields.push({ name: 'Screen', value: info.screen, inline: true })
  }
  if (info.referrer) {
    fields.push({ name: 'Referrer', value: info.referrer, inline: true })
  }
  if (info.page) {
    fields.push({ name: 'Page', value: info.page, inline: true })
  }

  // GeoIP lookup URL (free, no API key) — you click this in Discord to see location.
  fields.push({
    name: 'Location lookup',
    value: `[ip-api.com](http://ip-api.com/json/${ip})`,
    inline: false,
  })

  return {
    title: `New visitor from portfolio`,
    color: 0xc8a97e,
    fields,
    timestamp: new Date().toISOString(),
  }
}

/**
 * Create a Discord thread for a new visitor.
 *
 * Two paths:
 * 1. Forum channel webhook → `thread_name` on POST creates the thread inline.
 * 2. Regular text channel webhook → post the starter message, then call the
 *    Bot API to wrap a thread around it.
 */
export async function createThread(
  visitorId: string,
  ip: string,
  info: VisitorInfo
): Promise<CreateThreadResult> {
  if (!WEBHOOK_URL) {
    return { threadId: null, reason: 'Missing DISCORD_WEBHOOK_URL' }
  }

  const threadName = `${visitorId} · ${info.timezone ?? 'Unknown TZ'} · ${new Date().toISOString().slice(0, 10)}`
  const embed = formatVisitorEmbed(visitorId, ip, info)

  // Try the forum-channel path first.
  const forumRes = await fetch(`${WEBHOOK_URL}?wait=true`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      embeds: [embed],
      thread_name: threadName,
    }),
  })
  if (forumRes.ok) {
    const data = (await forumRes.json()) as { channel_id?: string }
    if (data.channel_id) {
      return { threadId: data.channel_id }
    }
  } else {
    const forumText = await forumRes.text().catch(() => '')
    console.error('[Discord] forum webhook failed', forumRes.status, forumText)
  }

  // Fall back to the text-channel path: post the starter, then start a thread
  // on it via the Bot API. Requires DISCORD_BOT_TOKEN with Manage Threads.
  if (!BOT_TOKEN) {
    return { threadId: null, reason: 'Missing DISCORD_BOT_TOKEN' }
  }

  const msgRes = await fetch(`${WEBHOOK_URL}?wait=true`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ embeds: [embed] }),
  })
  if (!msgRes.ok) {
    const msgText = await msgRes.text().catch(() => '')
    console.error('[Discord] webhook message failed', msgRes.status, msgText)
    return {
      threadId: null,
      reason: `Webhook post failed ${msgRes.status}: ${msgText}`,
    }
  }

  const msgData = (await msgRes.json()) as {
    id?: string
    channel_id?: string
  }
  if (!(msgData.id && msgData.channel_id)) {
    return {
      threadId: null,
      reason: 'Discord webhook response missing id or channel_id',
    }
  }

  const threadRes = await fetch(
    `https://discord.com/api/v10/channels/${msgData.channel_id}/messages/${msgData.id}/threads`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bot ${BOT_TOKEN}`,
      },
      body: JSON.stringify({ name: threadName, auto_archive_duration: 1440 }),
    }
  )
  if (!threadRes.ok) {
    const threadText = await threadRes.text().catch(() => '')
    console.error(
      '[Discord] thread creation failed',
      threadRes.status,
      threadText
    )
    return {
      threadId: null,
      reason: `Thread creation failed ${threadRes.status}: ${threadText}`,
    }
  }

  const threadData = (await threadRes.json()) as { id?: string }
  if (!threadData.id) {
    return {
      threadId: null,
      reason: 'Discord thread creation response missing id',
    }
  }

  return { threadId: threadData.id }
}

export async function postToThread(
  threadId: string,
  visitorId: string,
  message: string
): Promise<PostToThreadResult> {
  if (!WEBHOOK_URL) {
    return { ok: false, reason: 'Missing DISCORD_WEBHOOK_URL' }
  }

  const res = await fetch(`${WEBHOOK_URL}?wait=true&thread_id=${threadId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      content: message,
      username: `Visitor (${visitorId})`,
    }),
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    console.error('[Discord] postToThread failed', res.status, text)
    return { ok: false, reason: `Post failed ${res.status}: ${text}` }
  }

  return { ok: true }
}

/**
 * Fetch replies in a thread newer than `afterId` (Discord snowflake).
 * Returns both human (Mujtaba) and bot (auto-response) messages — the visitor
 * should see both. Filters out webhook posts from visitors.
 */
export async function fetchReplies(
  threadId: string,
  afterId: string | null
): Promise<{ messages: ChatReply[]; hasHumanReply: boolean }> {
  if (!BOT_TOKEN) return { messages: [], hasHumanReply: false }
  const params = new URLSearchParams({ limit: '20' })
  if (afterId) params.set('after', afterId)
  const res = await fetch(
    `https://discord.com/api/v10/channels/${threadId}/messages?${params}`,
    {
      headers: { Authorization: `Bot ${BOT_TOKEN}` },
      cache: 'no-store',
    }
  )
  if (!res.ok) return { messages: [], hasHumanReply: false }
  const data = (await res.json()) as DiscordMessage[]

  // Visitor messages are posted via webhook with "Visitor (...)" username.
  // Everything else is either Mujtaba (human, not bot) or the auto-response bot.
  let hasHumanReply = false
  const messages = data
    .filter((m) => {
      const isVisitorWebhook = m.author.username?.startsWith('Visitor (')
      if (isVisitorWebhook) return false
      if (!m.content?.trim()) return false
      if (!m.author.bot) hasHumanReply = true
      return true
    })
    .map((m) => ({ id: m.id, content: m.content, timestamp: m.timestamp }))
    .reverse()

  return { messages, hasHumanReply }
}

/**
 * Preset quick-reply messages Mujtaba can trigger from Discord.
 * These are also available as Discord slash commands if you set up the bot.
 *
 * Usage in Discord: just type the shortcode (e.g., `/greet`) and the bot
 * replaces it. For now, these are documented for manual copy-paste.
 */
export const PRESET_REPLIES = {
  greet:
    'Hey there! Thanks for visiting my portfolio! How can I help you today? 🚀',
  intent:
    "I'd love to help! Could you tell me a bit more about what you're looking for?\n\n• **Hiring** — full-time or internship opportunities\n• **Collaboration** — open source or project work\n• **Research** — AI/ML or IoT-related projects\n• **Just chatting** — always happy to connect!",
  contact:
    "Here's how you can reach me:\n\n📧 **Email:** ayaan72075@gmail.com\n💼 **LinkedIn:** linkedin.com/in/md-mujtaba-ali\n🐙 **GitHub:** github.com/ayaan2304\n📞 **Phone:** +91-7207511381\n\nFeel free to reach out on any platform!",
  askContact:
    "I'd love to follow up properly! Could you share your:\n\n• **Email** or **LinkedIn** profile\n• What you're looking for (hiring, collab, research)\n• Any timeline or details\n\nI'll get back to you within 24 hours! 🚀",
  busy: "Thanks for your patience! I'm a bit tied up right now, but I've seen your message and will respond properly soon. In the meantime, feel free to share more details or your contact info!",
  thanks:
    "Thank you so much for reaching out! It was great chatting with you. Don't hesitate to come back anytime! 🚀✨",
} as const
