# 🎒 NULP Lost & Found

**The NU Las Piñas lost and found board, a place to check before you buy a replacement.**

NULP Lost & Found is a website where the campus **Security Office** posts every item that gets turned in, and students **search for, claim and pick up** what they lost. Each item gets a tag number and a photo, and every claim is checked by staff before anything is released.

🔗 **Live site:** [mclianmalvar.github.io/NULPLF](https://mclianmalvar.github.io/NULPLF/) · **Demo with sample items:** [mclianmalvar.github.io/NULPLF/?demo](https://mclianmalvar.github.io/NULPLF/?demo)

> A student project prototype for **Science, Technology and Society (STS)** at National University – Las Piñas, supporting **SDG 16** (Peace, Justice and Strong Institutions) and **SDG 11** (Sustainable Cities and Communities). It is not an official NU Las Piñas service.

---

## 📸 Screenshots

**Browse and filter found items**

![Find your lost item: the browse page with category filters and item cards](screenshots/browse-items.jpg)

**Item details and claiming**

![Item detail page for a found NU student ID with the claim button](screenshots/item-detail.jpg)

---

## 🔄 How it works

1. **Item is turned in.** Someone finds an item and hands it to the Security Office.
2. **Staff post it here,** with where and when it was found, a tag number and a photo if there is one. IDs and wallets are blurred.
3. **You check and claim.** Search from your phone, sign in, and describe something only the owner would know.
4. **Pick it up once.** Show your NU ID at the Security Office when your claim is approved, and sign the release slip.

Only Security Office staff post found items. Students who find something bring it to the Security Office instead of posting it online. Gadgets like phones and laptops need ownership verification before they are claimed.

---

## ✨ Features

### For students
- **Search** by item name or tag number, and **filter** by 18 categories (ID, phone, umbrella, calculator, bag and more), by where on campus it was found, and by date.
- **Item pages** show where and when an item was found and how long it will be kept, with **share links** and a **Save** button.
- **Claim an item** by describing proof only the owner would know.
- **Report a lost item** and get an **email alert** when a matching item is posted.
- **My activity** tracks your claims and reports in one place.
- Works on phones, with Philippine-time dates.

### For the Security Office
- **Staff panel:** post found items (with a camera button), compare all claims for an item, approve the rightful owner, and mark items as claimed.
- **Release slips** to print and sign at pickup, plus a **reminder email** if an approved item isn't picked up after 3 days.
- **Office numbers:** items on hand, where items are found, what gets turned in, and daily visit counts.
- **Printable QR poster** that points students to the site.
- **Email alerts** for every new claim, with a warning in the panel if emails stop working.

### Privacy
- Claimants' names, student numbers and contact details are **cleared automatically 30 days** after a claim is closed.
- IDs and wallets are **blurred** before their photos are uploaded.
- Visits are counted without recording who visited.
- The staff password is stored only as a hash.

---

## 🛠️ Built with

| Part | Technology |
|---|---|
| Website | HTML, CSS and JavaScript in a single page, hosted on **GitHub Pages** |
| Back end / API | **Google Apps Script** web app (`apps-script/Code.gs`) |
| Database | **Google Sheets** (Items, Claims, Reports and Visits tabs) |
| Photos | **Google Drive** |
| Emails | Apps Script **MailApp** |
| Tests | **Playwright** browser tests with a simulated Apps Script server |

---

## 🚀 Set it up

**Try it instantly:** open the site with `?demo` at the end. It runs with sample items and needs no setup.

**Connect it to your own Google Sheet** (about 10 minutes, free): follow **[SETUP.md](SETUP.md)**. In short:
1. Create a Google Sheet and paste `apps-script/Code.gs` into **Extensions → Apps Script**.
2. Deploy it as a **Web app** and copy the `/exec` link.
3. Set the staff login from the **NULPLF** menu in the sheet.
4. Paste the link into `API_URL` in `index.html`.

---

## 🧪 Tests

The tests run the real `Code.gs` against fake Sheets, Drive and Mail services, so no Google account or internet connection is needed.

```bash
npm install --no-save playwright
npx playwright install chromium
node tests/api.test.js        # Sheet API: post, claim, approve, staff login, 30-day deletion
node tests/features.test.js   # edit items, claims with photos, emails, report alerts
node tests/extras.test.js     # kept-until dates, share links, pickup slips, reminders, visits
node tests/demo.test.js       # demo mode, phone layout, Philippine-time dates
```

See [tests/README.md](tests/README.md) for details.

---

## 📁 Project structure

| Path | What it is |
|---|---|
| `index.html` | The whole website: browse, item pages, claims, reports and the staff panel |
| `poster.html` | Printable A4 QR poster |
| `apps-script/Code.gs` | Google Apps Script API that connects the site to Sheets, Drive and email |
| `SETUP.md` | Step-by-step guide to connect your own Google Sheet |
| `tests/` | Playwright tests and the simulated Apps Script server |
