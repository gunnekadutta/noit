# Noit

**Know what’s in it.** Noit is an early-stage skincare product and ingredient checker. It helps people explore product labels, read ingredient notes and see an experimental score for a selected skin type.

Live site: [noit-backend-1opo.onrender.com](https://noit-backend-1opo.onrender.com/)

## What it does

- Search a skincare catalogue by product name or ingredient. Records include community-contributed [Open Beauty Facts](https://world.openbeautyfacts.org/) data and a selection of brand-sourced ingredient lists. Records can be incomplete, out of date or different from the product in your country.
- Paste an ingredient list, select a product type and skin type, and view the experimental score and recognised ingredient signals. Only the cleanser selection currently changes the product-type weighting.
- Explore an ingredient guide and request a research-based explanation of an ingredient. The backend searches PubMed and, when a model key is configured, uses retrieved abstracts to generate an answer with links to the papers.
- Save a skin profile and ingredients to avoid in the browser. Noit can check these preferences against the available label.

The product score is a **hand-built, experimental heuristic**, not a trained machine-learning model. It needs at least two recognised types of skin-related ingredient signals to give a score; fragrance can adjust a score but does not count toward that minimum. It recognises selected occlusive and emollient ingredients as separate groups, alongside the other signals. These thresholds and weights are design choices, not clinical validation. For pasted lists, cleansers use smaller weights for hydration, barrier and oil-based signals because they are typically rinsed off; the other product types currently share the same weights. This is an illustrative choice, not a validated adjustment or a measure of product performance. The score uses a small number of label signals and skin-type rules; it is not a measure of product safety or proven effectiveness. The research lookup does not change the score. Noit is educational and does not diagnose skin conditions or allergies. Check the ingredient list on your own packaging.

## How the research lookup works

```text
Selected ingredient → PubMed search → matching abstracts
                                          ↓
                           free model + source passages
                                          ↓
                    generated explanation + PubMed links
```

The lookup searches by ingredient name and skin-related terms. If it finds no matching abstracts, it says so rather than generating an unsupported explanation. AI output may still be wrong, and studies on an ingredient do not automatically establish how a finished product will perform.

Noit uses the open-weight **Nemotron 3.5 Lightning free variant** through OpenRouter, with Nemotron 3.5 Super VL's free variant as a fallback. The application requests only those free variants and does not fall back to a paid model. Free usage is rate-limited and availability may change. Without an API key, Noit can show matching research links but cannot produce an AI explanation.

The selected ingredient name goes to NCBI; when the model is enabled, the selected name and retrieved abstracts also go to OpenRouter and its model provider. The full pasted list and skin profile are not sent to the model. Pasted lists are processed in memory; hosting providers may retain operational logs.

## Run locally

Requires Node.js 20 or newer.

```sh
npm start
```

Open `http://localhost:3000`. The server serves the frontend and APIs. The research lookup needs network access; a model API key is optional.

To enable AI answers, create an [OpenRouter](https://openrouter.ai/) account on its Free plan, review the [free model’s terms](https://openrouter.ai/nvidia/nemotron-3.5-lightning:free), and set `OPENROUTER_API_KEY` as a server environment variable before starting Noit. On Render, add it in the web service’s Environment settings. Keep the key out of GitHub and chat.

The code selects a free model only; the account's billing settings remain under the account owner's control. Free-tier request limits apply. See [BACKEND.md](BACKEND.md) for details.

## Tests

```sh
npm test
```

The tests cover the checker, score, research lookup and interface. External research and model calls are mocked; live model responses require a configured key and separate verification.

## Project files

- `outputs/index.html` — interface and client-side checker.
- `server.cjs` — HTTP server, PubMed retrieval and model integration.
- `ingredient-data.cjs` — curated rules for the existing ingredient checker.
- `outputs/catalogue-index.json` and `outputs/brand-products.json` — bundled catalogue data.
- `tests/` — automated checks.

Open Beauty Facts product data is contributed by its community and is available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/); product images have separate attribution and licence requirements.

