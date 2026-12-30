# Portfolio guide

The portfolio guide runs entirely in the visitor's browser. It retrieves relevant passages from the knowledge chunks in `js/chatbot.js` and returns a concise answer with a link to the related portfolio page.

## Privacy and dependencies

- No OpenAI or other model API is called.
- No API key, server, Worker, or paid inference service is required.
- Questions stay in the current page session and are not sent to a server.
- Answers are grounded in the curated portfolio knowledge in `js/chatbot.js`; the guide does not generate facts beyond that content.

## Updating the knowledge

When Jasmine's portfolio changes, update the `knowledge` entries in `js/chatbot.js`. Each entry contains a title, retrieval tags, a grounded answer, and an allowed destination link. Add useful search terms to `tags` so common wording retrieves the right entry. Keep the `destinations` allowlist in sync with any new target links.

The guide uses local token matching and query synonyms. It works with the existing static GitHub Pages site and does not require a build step.
