# Morning Digest — n8n Telegram Bot

A personal n8n workflow that delivers a daily morning briefing — weather, exchange rates, and news — directly to Telegram. Also triggers on demand via `/update` command.

## Demo

<img src="demo.png" width="320" alt="Telegram digest demo" />

## What It Does

Every morning (or on `/update`), the bot collects data from multiple sources, merges it, and sends a formatted digest to Telegram via an AI agent.

| Source | Data |
|---|---|
| OpenWeatherMap API | Current weather (temp, conditions, wind) |
| Exchange rate API | USD → UAH, EUR → UAH |
| RSS feeds (×2) | News headlines |
| Telegram channel (HTML scrape) | Additional local news |

The AI agent (DeepSeek V3 via OpenRouter, fallback: Mistral Small Latest) formats everything into a clean, readable Telegram message.

## Flow

![n8n workflow](flow.png)

**Trigger → Aggregate → Fetch → Merge → AI → Send**

1. **Triggers** — Daily schedule or Telegram `/update` command
2. **Switch** — Routes Telegram messages: `/update` proceeds to the digest flow; anything else is handled as an unknown command and gets an immediate reply ("Unknown command")
3. **Aggregate 2 Triggers** — Merges both trigger paths into one execution
4. **Fetch Weather** — Calls OpenWeatherMap current weather endpoint
5. **Fetch Exchange Rates** — Pulls USD/EUR rates
6. **RSS Read × 2** — Reads two RSS news feeds in parallel
7. **HTML scrape** — Fetches news from a Telegram channel page
8. **Merge** — Combines all collected data into one payload
9. **Code in JavaScript** — Pre-processes and structures the merged data
10. **AI Agent** — Formats the digest using DeepSeek V3 (OpenRouter); falls back to Mistral Small Latest on failure
11. **Send a text message** — Posts the result to Telegram chat

## Models

- **Primary:** `deepseek/deepseek-chat-v3-0324` via OpenRouter (free tier)
- **Fallback:** `mistral-small-latest` via Mistral API (free tier)

## Requirements

- [n8n](https://n8n.io) (self-hosted or cloud)
- Telegram Bot token
- OpenWeatherMap API key (free tier)
- OpenRouter API key (free tier)
- Mistral API key (free tier, fallback only)

## Setup

1. Import the workflow JSON into n8n
2. Set credentials:
   - Telegram Bot API
   - OpenWeatherMap (HTTP Header Auth or built-in node)
   - OpenRouter (HTTP Header Auth, `Authorization: Bearer <key>`)
   - Mistral (built-in LangChain node)
3. Update the city in the weather node
4. Set your Telegram `chat_id` in the send node
5. Activate the workflow — it runs daily at your configured time
