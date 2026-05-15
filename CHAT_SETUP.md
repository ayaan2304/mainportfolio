# Discord Chat Setup Guide

Your portfolio has a built-in chat widget that connects to Discord. Follow these steps to enable it:

## Step 1: Create a Discord Server

1. Go to [Discord](https://discord.com)
2. Sign in or create an account
3. Create a new server (e.g., "My Portfolio")
4. Create a channel for chat messages (e.g., #portfolio-chat)

## Step 2: Create a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application"
3. Give it a name (e.g., "Portfolio Chat Bot")
4. Go to the "Bot" section
5. Click "Add Bot"
6. Under TOKEN, click "Copy" to get your bot token
7. **Save this token** - you'll need it in Step 4

## Step 3: Enable Bot Permissions

1. In Developer Portal, go to "OAuth2" → "URL Generator"
2. Select scopes: `bot`
3. Select permissions: `Send Messages`, `Read Message History`, `Manage Messages`, `Manage Threads`
4. Copy the generated URL
5. Paste it in your browser to invite the bot to your server
6. Select your server and authorize

## Step 4: Create a Webhook

1. In Discord, go to your #portfolio-chat channel
2. Right-click the channel name → "Edit Channel"
3. Go to "Integrations" → "Webhooks"
4. Click "New Webhook"
5. Copy the webhook URL
6. **Save this webhook URL** - you'll need it in Step 5

## Step 5: Update Environment Variables

1. Open `.env.local` in the portfolio directory
2. Uncomment and fill in these lines:

```env
DISCORD_WEBHOOK_URL="YOUR_WEBHOOK_URL_HERE"
DISCORD_BOT_TOKEN="YOUR_BOT_TOKEN_HERE"
```

3. Replace with your actual webhook URL and bot token
4. Save the file

## Step 6: Restart Your Dev Server

```bash
# Stop the current server (Ctrl+C)
# Then restart it
bun dev
```

## Testing the Chat

1. Open your portfolio in the browser
2. Click the cat icon in the bottom right
3. Type a message and click "Send"
4. Check your Discord #portfolio-chat channel - the message should appear!
5. When you reply in Discord, it will appear in the chat widget

## Troubleshooting

**"Chat not configured" error:**
- Make sure both `DISCORD_WEBHOOK_URL` and `DISCORD_BOT_TOKEN` are set in `.env.local`
- Make sure your bot has permission to post messages in the channel
- Restart your dev server after updating `.env.local`

**Messages not appearing in Discord:**
- Check that the webhook URL is correct
- Verify the bot has "Send Messages" permission
- Verify the bot has "Manage Threads" permission in the channel
- Check your browser console for errors (F12 → Console)

**Messages not appearing in chat:**
- Make sure your bot has "Read Message History" permission
- Check that the bot token is correct

## Security Notes

⚠️ **Never commit your `.env.local` file** - it contains sensitive tokens!

Your `.env.local` is already in `.gitignore`, so you're safe.

For production, set these environment variables in your Vercel dashboard or hosting provider.

---

Once set up, your chat will work seamlessly with Discord! 🎉
