Chatbot integration (local)

Files added/changed:
- [biotech/index.html](biotech/index.html) : chatbot widget markup and script include
- [biotech/css/chatbot.css](css/chatbot.css)
- [biotech/js/chatbot.js](js/chatbot.js)
- [biotech/server/server.js](server/server.js)
- [biotech/server/package.json](server/package.json)
- [biotech/server/.env.example](server/.env.example)

Quick setup (Node.js required):

1. In `biotech/server` copy `.env.example` to `.env` and set `OPENAI_API_KEY`.

2. Install dependencies and start server:

```bash
cd biotech/server
npm install
npm start
```

3. Serve the `biotech` static files (open `index.html` via a static server) and open the page in your browser.
   - Quick static server example (Python):

```bash
# from inside the `biotech` folder
python -m http.server 8000
# then open http://localhost:8000 in browser
```

Notes:
- The frontend sends requests to `/api/chat` (same origin). If you serve the static files and server on different origins, update `js/chatbot.js` to point to the server origin (e.g., `http://localhost:3000/api/chat`).
- Replace `gpt-3.5-turbo` with a different model in `server/server.js` if you have access to other models.
- Keep your `OPENAI_API_KEY` secret. Don't commit `.env` to version control.
