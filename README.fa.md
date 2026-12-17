# TAVOOS — علی طاووسی

یک سایت برند شخصی پریمیوم که به‌عنوان مقصد اصلی لینک در بیوی اینستاگرام ساخته شده است. چیدمان ادیتوریال کرمی، تایپوگرافی بزرگ Anton، امضای برند لایم و سه کارت شبکهٔ اجتماعی سفارشی.

محتوای زندهٔ سایت از یک فایل کنترل می‌شود: [`src/config/site.ts`](src/config/site.ts).

---

## اجرا

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # بررسی تایپ + بیلد production در dist/
npm run preview    # پیش‌نمایش بیلد production
```

به Node نسخهٔ ۲۰ یا بالاتر نیاز دارد.

---

## سفارشی‌سازی

### پرتره

۱. عکس خود را با نسبت **۴:۵** برش بزنید (پیشنهاد: **۱۲۰۰ × ۱۵۰۰**).
۲. فایل `public/portrait.jpg` را جایگزین کنید. نام فایل را نگه دارید یا مقدار `portrait` را در `src/config/site.ts` به‌روز کنید.
۳. مقدار `portraitAlt` را با توضیح کوتاهی از تصویر به‌روز کنید.

پرترهٔ موجود یک جای‌نگهدار طراحی‌شده است، نه چهرهٔ تولیدشده. هر وقت خواستید می‌توانید آن را دوباره بسازید:

```bash
pip install pillow
npm run assets
```

### نام، بیو، لینک‌ها و متن‌ها

همه‌چیز در فایل `src/config/site.ts` قرار دارد:

| فیلد | کنترل می‌کند |
| --- | --- |
| `brand`، `name`، `nameUpper` | لوگوی متنی و کپشن پرتره |
| `role`، `headline*`، `description` | متن بخش Hero |
| `availability`، `meta` | خط وضعیت |
| `socials[]` | کارت‌های شبکهٔ اجتماعی و لینک‌های فوتر (`name`، `handle`، `label`، `description`، `cta`، `href`) |
| `interests[]` | ردیف‌های تمرکز ویژه |
| `about` | متن بخش درباره و کارت مشکی «Currently» |
| `footer` | کپی‌رایت و متن پایانی |
| `portrait`، `portraitAlt` | تصویر Hero |
| `url` | آدرس اصلی سایت برای ابزارها |

لینک‌های خارجی از قبل در تب جدید و با `rel="noopener noreferrer"` باز می‌شوند.

### دامنه و پیش‌نمایش شبکه‌های اجتماعی

دامنهٔ جای‌نگهدار: `https://tavoos.example`. آن را در این فایل‌ها جایگزین کنید:

- `index.html` — canonical، Open Graph، Twitter و JSON-LD
- `public/robots.txt` — آدرس sitemap
- `public/sitemap.xml` — آدرس صفحه
- `src/config/site.ts` — مقدار `url`

اگر ترجیح می‌دهید، فایل `public/og-image.png` را با یک تصویر اشتراک‌گذاری واقعی بر پایهٔ پرتره جایگزین کنید (۱۲۰۰ × ۶۳۰). تصویر فعلی از سیستم برند تولید شده است.

---

## سیستم طراحی

- **پالت رنگ** — کرمی `#F5F1E8`، مشکی `#111111`، لایم `#C8FF00`، خاکستری ملایم `#8A8A84` (تزئینی)، همراه با تون‌های ink-alpha برای متن ثانویهٔ دسترس‌پذیر.
- **تایپوگرافی** — Anton (نمایشی)، Instrument Serif (ایتالیک ادیتوریال)، Instrument Sans (متن و رابط کاربری)، IBM Plex Mono (متادیتا)، به‌صورت self-hosted از طریق Fontsource.
- **حرکت** — انیمیشن‌های ورودی CSS، marquee و کامپوننت `Reveal` با IntersectionObserver. همه‌چیز در حالت `prefers-reduced-motion` غیرفعال می‌شود.
- **دسترس‌پذیری (A11y)** — لینک پرش (skip link)، حلقه‌های فوکوس قابل مشاهده، نشانه‌های معنایی (landmark)، بخش‌های برچسب‌دار، کنتراست متن ۴.۵:۱ یا بیشتر، هدف‌های لمسی ۲۴ پیکسل یا بزرگ‌تر و متن توصیفی برای لینک‌های خارجی.
- **سئو** — عنوان و توضیح توصیفی، canonical، Open Graph، کارت Twitter، JSON-LD از نوع Person، فاوآیکن، آیکن Apple touch، وب‌مانیفست، robots و sitemap.

### ساختار

```text
src/
  config/site.ts        همهٔ محتوای شخصی و لینک‌ها
  components/           Nav, Hero, Portrait, Ticker, About, Focus, Socials, Footer, Reveal, icons
  styles/base.css       توکن‌ها، ریست، تایپوگرافی، حرکت، دسترس‌پذیری
  styles/sections.css   چیدمان و طراحی ریسپانسیو
public/                 پرتره، تصویر OG، آیکن‌ها، فاوآیکن، نویز، مانیفست، robots، sitemap
scripts/make_assets.py  بازتولید تصاویر برند با Pillow
scripts/qa.mjs          تست دود چیدمان و دسترس‌پذیری با Puppeteer در چند اندازهٔ نمایشگر
```

---

## کنترل کیفیت (QA)

سایت در عرض‌های ۳۶۰، ۳۹۰، ۷۶۸، ۱۲۸۰، ۱۴۴۰ و ۱۹۲۰ پیکسل بررسی شده است: بدون اسکرول افقی اضافی، بدون خطای کنسول، همهٔ revealها اجرا می‌شوند، وضعیت فعال ناوبری بخش‌ها را دنبال می‌کند، حالت hover کارت‌ها کار می‌کند و reduced-motion رعایت می‌شود. لایت‌هاوس: **دسترس‌پذیری ۱۰۰، بهترین روش‌ها ۱۰۰، سئو ۱۰۰** پس از بررسی نهایی.

برای اجرای دوبارهٔ بررسی چیدمان:

```bash
npm install --no-save puppeteer-core
npm run qa               # نوشتن qa/report.json + اسکرین‌شات‌ها
```

اگر کروم در مسیر پیش‌فرض ویندوز نیست، متغیر `CHROME_PATH` را تنظیم کنید.

---

## انتشار (Deploy)

دستور `npm run build` یک پوشهٔ استاتیک `dist/` تولید می‌کند. آن را روی Vercel، Netlify، Cloudflare Pages، GitHub Pages یا هر هاست استاتیکی منتشر کنید — به سرور یا قانون مسیریابی نیاز نیست. بعد از انتشار، آدرس‌های canonical/OG و sitemap را به دامنهٔ واقعی به‌روز کنید.
