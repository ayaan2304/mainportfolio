import fs from 'node:fs'

const env = Object.fromEntries(
  fs
    .readFileSync('.env.local', 'utf-8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.split(/=(.+)/))
    .map(([k, v]) => [k, v?.replace(/^"|"$/g, '') || ''])
)
const WEBHOOK = env.DISCORD_WEBHOOK_URL
const BOT = env.DISCORD_BOT_TOKEN
if (!WEBHOOK) throw new Error('No webhook')
if (!BOT) throw new Error('No bot token')
const data = { content: '[debug] webhook test', username: 'Portfolio Debug' }
const resp = await fetch(`${WEBHOOK}?wait=true`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
})
console.log('webhook status', resp.status)
const body = await resp.text()
console.log('webhook body', body)
try {
  const json = JSON.parse(body)
  if (json.id && json.channel_id) {
    const ch = json.channel_id
    const msgId = json.id
    console.log('channel_id', ch)
    console.log('message_id', msgId)
    const threadResp = await fetch(
      `https://discord.com/api/v10/channels/${ch}/messages/${msgId}/threads`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bot ${BOT}`,
        },
        body: JSON.stringify({
          name: 'debug-thread',
          auto_archive_duration: 60,
        }),
      }
    )
    console.log('thread status', threadResp.status)
    console.log('thread body', await threadResp.text())
  }
} catch (e) {
  console.error('parse failed', e.message)
}
