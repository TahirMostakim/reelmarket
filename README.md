# রিলঘর: Claude ভিডিও স্কিলের দোকান

`site/` ফোল্ডারটাই পুরো ওয়েবসাইট। কোনো বিল্ড লাগে না, `site/index.html` ডাবল ক্লিক করলেই খোলে।

## প্রথম কাজ
`site/data.js` খুলে `whatsapp` ঘরে নম্বর দিন, যেমন `"8801712345678"`। নম্বর না দিলে WhatsApp বাটন কাজ করবে না।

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
1. আপনার অন্য GitHub অ্যাকাউন্টে একটা রিপো বানিয়ে এই ফোল্ডারের সব ফাইল তুলুন।
2. Cloudflare এ ফ্রি অ্যাকাউন্ট খুলে Workers & Pages থেকে Pages প্রজেক্ট বানান, GitHub রিপোটা কানেক্ট করুন।
3. Build command ফাঁকা রাখুন, Build output directory তে `site` লিখুন, Deploy দিন।
   Cloudflare যদি Pages এর বদলে Workers এর পাতা দেখায়, প্রজেক্টের নাম `reelmarket` দিয়ে বাকি সব যেমন আছে তেমন রেখে Deploy দিন। `wrangler.jsonc` ফাইলটা সেজন্যই আছে।
4. `নাম.pages.dev` (Workers হলে `workers.dev`) ঠিকানায় সাইট চালু হবে। এরপর GitHub এ ফাইল বদলালে সাইটও বদলাবে।

## ডেমো ক্লিপ
`demo-source/` এ নমুনা ক্লিপগুলোর কোড আছে। এগুলো স্টাইল বোঝানোর জন্য বানানো, আপনার স্কিল দিয়ে বানানো নয়। `node demo-source/render.js site/videos` চালালে আবার তৈরি হয় (Playwright আর ffmpeg লাগে)।

ফন্ট: Anek Bangla, লাইসেন্স `site/fonts/OFL.txt`।
