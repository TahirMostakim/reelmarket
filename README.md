# রিলমার্কেট: Claude ভিডিও স্কিলের দোকান

`site/` ফোল্ডারটাই পুরো ওয়েবসাইট। কোনো বিল্ড লাগে না, `site/index.html` ডাবল ক্লিক করলেই খোলে।

## WhatsApp নম্বর
নম্বর আছে `site/data.js` এর `whatsapp` ঘরে, দেশের কোডসহ। বদলাতে হলে ওখানেই বদলান।

## দোকান আপডেট করা (সব `site/data.js` এ)
| কাজ | কী বদলাবেন |
|---|---|
| দাম বসানো | `price: null` এর জায়গায় `price: 500` |
| বিক্রি চালু করা | `status: "soon"` এর জায়গায় `status: "ready"` |
| আসল ডেমো বসানো | ভিডিওটা `site/videos/` এ রেখে `video` আর `poster` এ নাম দিন, `sample: false` করুন |
| YouTube ভিডিও | `video` তে YouTube লিংক দিন |
| নতুন স্কিল | একটা `{ ... },` অংশ কপি করে নিচে বসিয়ে বদলান |

Cloudflare Pages এ একটা ফাইল সর্বোচ্চ ২৫ MB। তার চেয়ে বড় ভিডিও YouTube এ দিন।

স্কিলের .zip ফাইল এই ফোল্ডারে বা পাবলিক GitHub রিপোতে রাখবেন না। তাহলে যে কেউ ফ্রি নামাতে পারবে।

## অনলাইনে তোলা (ফ্রি)
1. Cloudflare এ ফ্রি অ্যাকাউন্ট খুলে Workers & Pages এ যান।
2. Create application চেপে GitHub বেছে `reelmarket` রিপোটা দিন।
3. প্রজেক্টের নাম `reelmarket` রাখুন, `wrangler.jsonc` এর নামের সাথে মিলতে হবে। বাকি সব যেমন আছে তেমন রেখে Save and Deploy দিন।
4. এরপর GitHub এর `main` ব্রাঞ্চে ফাইল বদলালে সাইটও নিজে থেকে বদলাবে।

## ডেমো ক্লিপ
`demo-source/` এ নমুনা ক্লিপগুলোর কোড আছে। এগুলো স্টাইল বোঝানোর জন্য বানানো, আপনার স্কিল দিয়ে বানানো নয়। `node demo-source/render.js site/videos` চালালে আবার তৈরি হয় (Playwright আর ffmpeg লাগে)।

ফন্ট: Anek Bangla, লাইসেন্স `site/fonts/OFL.txt`।
