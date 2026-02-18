# Adi's Weekly Corner

A tiny static page that lives under this repo, collecting:

- a **Weekly corner** with a word of the week (plus Spanish, French, Hebrew),
  tip of the week, and a small challenge
- a **"What I've been up to"** section with copy and photos

No build step is required – it's just HTML, CSS, and a bit of JavaScript.

## Structure

- `index.html` – main page and sections
- `assets/styles.css` – layout, colours, and component styling
- `assets/script.js` – lightweight behaviour (footer date)

## Running locally

Because it's a static site, you can simply serve the folder with any static
file server. For example, from the root directory:

```bash
python3 -m http.server 1606  # Why 1606? Because it's my bday, of course :D
```

Then open:

- `http://localhost:1606/`

You can also open `index.html` directly in a browser, but using a small local
server is closer to how it would behave when deployed.
