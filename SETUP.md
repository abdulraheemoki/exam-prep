# Optional study helper

Quire works with this switched off. Visitors never paste a key, and the site never asks them to sign up. The helper is only for you, the owner. It uses the free Google AI Studio allowance and a free Cloudflare Worker. You do not need a credit card for either.

If you leave the helper off, nothing a visitor types is sent anywhere. Their files are read in the browser.

## What the helper does

When it is on, the browser sends the **text** of a visitor's notes (not the PDF or PowerPoint itself) to your Worker. The Worker asks Gemini for a summary, flashcards and questions, then throws the text away. It is not stored.

The Worker also stops over-use: a small daily cap for the whole site, and a smaller cap per person. If the cap is hit, or Google is down, the site quietly uses the on-device generator instead. Visitors do not see an error page.

## 1. Get a free Gemini key

1. Open [Google AI Studio](https://aistudio.google.com/apikey) and sign in with a Google account.
2. Create an API key. Do not add a payment method.
3. On the AI Studio model list, note a model that is marked free. This project is set to `gemini-3.5-flash-lite`. If a test call says that name is unknown, use the free model name you see instead.
4. Keep the key private. Do not put it in the website, in GitHub, or in a message.

## 2. Put the Worker on Cloudflare

1. Create a free account at [Cloudflare](https://dash.cloudflare.com/sign-up). Do not add a card.
2. Install Node.js from [nodejs.org](https://nodejs.org) if you do not have it. The LTS installer is fine.
3. Open a terminal in the `worker` folder of this project.
4. Run `npx wrangler login` and approve the browser prompt.
5. Run `npx wrangler kv namespace create LIMITS`.
6. Copy the `id` it prints. Open `worker/wrangler.toml`, delete the `#` at the start of the three KV lines, and paste the id in place of `PASTE_THE_NAMESPACE_ID_HERE`.
7. If AI Studio showed a different free model, change `MODEL` in that same file.
8. Run `npx wrangler secret put GEMINI_API_KEY` and paste the key when asked. The key is stored by Cloudflare. It is not written into the project.
9. Run `npx wrangler deploy`.
10. Copy the `https://….workers.dev` address it prints.
11. Open that address in a browser. You should see `{"ok":true,"service":"quire-helper"}`.

## 3. Point the site at the Worker

1. Open `js/config.js`.
2. Replace the empty string with your Worker address, including `https://`, and no slash at the end:

```js
export const AI_ENDPOINT = "https://quire-helper.your-name.workers.dev";
```

3. Commit and push that file to `main`. GitHub Actions publishes the site. The key stays in Cloudflare. It is not in the file you just edited.

## If you want it off again

Set `AI_ENDPOINT` back to `""` and push. The site goes back to working only on the visitor's computer.

## Caps

In `worker/wrangler.toml`:

- `DAILY_CAP` is the most requests the whole site will make in a day. It starts at 40.
- `IP_HOURLY_CAP` is how many a single visitor can make in an hour. It starts at 5.
- `IP_DAILY_CAP` is how many a single visitor can make in a day. It starts at 12.

If Google starts refusing calls, lower `DAILY_CAP` and deploy again with `npx wrangler deploy`. Do not add a card to "fix" a refusal. A refusal means the free allowance is used up.

Without the KV lines, the cap still runs, but it forgets its count when Cloudflare recycles the Worker. Turn KV on so the daily cap actually holds.
