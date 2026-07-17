# ahm-applet-standalone-html

A standalone HTML/JS page loaded by the shell inside an `<iframe>`.

## File layout

```
.
├── app.json
├── dist/
│   ├── index.html
│   ├── app.js
│   └── style.css
└── README.md
```

## How it works

- `app.json` declares `"type": "iframe"` and points `entry` at `dist/index.html`.
- The shell renders the page full-screen in an `<iframe>`.
- The page is fully self-contained — it can use any stack or none.

## Publish

1. Push this repo to GitHub.
2. Add the topic `ahm-applet`.
3. Ensure `dist/` is committed.

No build step is required.
