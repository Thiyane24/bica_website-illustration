# BICA Maputo | Specialty Coffee & Fresh Fruit Bar

An interactive web storefront and digital menu for **BICA Maputo**, a 100% dog-friendly specialty coffee shop and fresh fruit bar located at Mundo's Maputo (657 Av. Julius Nyerere, Maputo 1000, Mozambique).

**Live Demo:** [bicawebsite-illustration.vercel.app](https://bicawebsite-illustration.vercel.app/)

## Features

* **Interactive Signature Drinks Showcase:** Dynamic hero slider featuring custom visual compositions for signature blends (*Fruit Mix*, *Bica Cappuccino*, *Vietnamese*, *Filthy Chai*, and *Watermelon & Mint Freezo*).
* **Filterable & Searchable Digital Menu:** Real-time search and category filtering across **Breakfast** (10 items), **DIY Croissants** (16 items, including a custom filling builder), **Coffee** (11 items), **Hot Drinks** (6 items), **Cold Drinks** (11 items), **Other Drinks** (10 items), and **Extras** (6 items).
* **WhatsApp Order Integration:** Live receipt builder that calculates totals in Mozambican Meticais (Mt) and sends formatted customer orders directly to BICA's WhatsApp (`+258 84 399 0117`) for team confirmation.
* **Store Information & Location:** Opening hours (Mon–Fri 07:00–19:00, Sat 08:00–20:00, Sun 08:00–18:00), customer ratings (4.5 stars across 149+ reviews), and direct map navigation to 657 Av. Julius Nyerere, Maputo.

## Tech Stack

* **Frontend:** TypeScript, HTML5, CSS3
* **Build Tool:** Vite
* **Tooling & Automation:** Python, Shell, Playwright
* **Deployment:** Vercel & GitHub Pages

## Project Structure

```text
bica_website-illustration/
├── .agents/skills/      # Agent skill configurations
├── .claude/skills/      # Claude skill configurations
├── .playwright-mcp/     # Playwright browser automation assets
├── out/                 # Build output directory
├── public/              # Static assets and illustrations
├── src/                 # TypeScript source files, components, and styles
├── index.html           # Entry HTML template
├── package.json         # Project dependencies and scripts
├── skills-lock.json     # Skill dependency lockfile
├── tsconfig.json        # Base TypeScript configuration
├── tsconfig.app.json    # App-specific TypeScript configuration
├── tsconfig.node.json   # Node-specific TypeScript configuration
└── vite.config.ts       # Vite bundler configuration



```text
git clone [https://github.com/Thiyane24/bica_website-illustration.git](https://github.com/Thiyane24/bica_website-illustration.git)
cd bica_website-illustration
npm install
npm run dev
npm run build


