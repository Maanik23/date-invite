# 🐾 Date invite

A static, dog-themed "will you go on a date with me?" page. No build step: `index.html`, `style.css`, `script.js`, and local photos/fonts in `assets/`. Motion uses GSAP 3.15.1 from jsDelivr (pinned, with an integrity hash). Without it (blocked CDN, or "reduce motion" on her phone) the page still works, just without animation.

Flow: question (the No button runs away) → yay → date idea → day + time → food → ticket summary → send.

## 1. Fill in your details

Open `script.js`, top of the file:

```js
const CONFIG = {
  herName: "",      // "Lena" → "Hey Lena" at the top
  fromName: "",     // "Max"  → "Send it to Max 🐾"
  whatsapp: "",     // "4915112345678" (international, digits only)
  email: "",        // optional
  web3formsKey: "", // optional, see below
};
```

**How her answer reaches you.** The send button tries these in order:

1. **`web3formsKey` set:** her answer is emailed to you automatically. Get a free key at https://web3forms.com: enter your email, and the key arrives by mail. No account or server needed. If sending fails, she sees a message and can use the options below.
2. **`whatsapp` set:** WhatsApp opens with her answer pre-filled, sent to your number. She taps send.
3. **`email` set:** her mail app opens with the answer pre-filled.
4. **Nothing set (the default, made for Insta):** her phone's share sheet opens. Where there is none (Instagram's in-app browser), her answer is copied and she's told to paste it in your Insta chat. If the clipboard is blocked too, the text appears in a box for her to long-press and copy.

What you receive looks like this:

```
🐶 YES! It's a date

🎤 What: Karaoke
📅 When: Saturday 19 December
⏰ Time: 19:00
🍛 Food: Indian · Biryani
🌶️ Spice: Bring the fire

💬 loser buys dessert
```

Any options you fill in also appear as small "or send it via…" links.

> Anything in `CONFIG` is visible in the page source. The Web3Forms key is made to be public; your phone number and email will be public too.

## 2. Publish on GitHub Pages

```powershell
cd D:\date-invite
gh repo create date-invite --public --source . --push
gh api -X POST "repos/{owner}/date-invite/pages" -f "source[branch]=main" -f "source[path]=/"
```

After a minute or two it's live at `https://<your-username>.github.io/date-invite/`. After editing, `git commit -am "update"` then `git push` updates it. The page carries `noindex`, so search engines skip it.

## Check

`node test.js` checks the logic: where the No button can land, the date list, and the message text.

## Credits

Photos from Wikimedia Commons (resized): golden retriever puppy by MichaelMcPhee (CC BY 3.0), corgi puppy by Huoadg5888 (CC0), dog in snow by Patrick Henry (CC BY 2.0), golden retriever catching a treat by Dietmar Rabich (CC BY-SA 4.0), puppy in rose petals by Pink Sherbet Photography (CC BY 2.0). Links are in the page footer. Font: Instrument Serif (SIL OFL).
