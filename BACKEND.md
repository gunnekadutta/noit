# Noit backend

Noit includes a Node.js server that serves the existing frontend and provides an ingredient checker and a free source lookup. Node 20 or newer is required.

## Run locally

```sh
npm start
```

Open `http://localhost:3000`. Both the ingredient checker and the source lookup work without a key. No paid AI API is used. An optional locally installed Ollama model can produce a source-grounded explanation: start Ollama on the same machine, install a model, and set `OLLAMA_MODEL` to its name before starting Noit. If no model is configured or available, Noit offers a link to the chemical record without showing its technical description as skincare advice. Running a model requires adequate computing resources.

## Deploy on Render

The existing Render static site cannot run the Node server. Create a **Web Service** from the same GitHub repository, with root directory at the repository root, build command `npm install`, and start command `npm start`. Choose Render's free instance if available; check its current limits and pricing before creating it. Render supplies `PORT`. Open the new Web Service URL; the existing static site will continue to be separate until you switch your domain or link. Do not use a static site to host the API. The free service can return PubChem descriptions without a local model; it is not assumed to have the resources to run Ollama.

## How the lookup works

The ingredient guide first searches Noit’s curated cards. If no card matches, the visitor can look up one ingredient by name. The server first checks a small, source-linked collection of plain-language skincare explanations, including retinal. For other names it uses PubChem’s public compound API to find a chemical record, while making clear that Noit has no skincare explanation for that ingredient yet. If an Ollama model is configured and running on the same machine, Noit sends the source description to it for an optional generated explanation. PubChem mainly supplies chemical information, so many records cannot answer questions about skincare benefits, safety, or a finished formula. Ingredient names can be ambiguous, and generated text still needs review.

The lookup is unavailable when PubChem is unavailable or has no suitable description. The checker uses a small curated set of notes and shows unrecognised ingredients separately; it does not diagnose safety or suitability. Ingredient-list requests are processed in memory and not deliberately saved by this application; server infrastructure may maintain its own operational logs. Lookup requests send the ingredient name to PubChem. The API includes basic same-origin checks and a per-process rate limit, which are not a substitute for production authentication, durable rate limiting and monitoring.

## Tests

```sh
npm test
```

Tests mock external services, so they do not prove PubChem, Ollama or a deployment is working.

