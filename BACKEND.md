# Noit backend and ingredient research

Noit runs on Node.js 20 or newer. Run `npm start` and open `http://localhost:3000`.

## Source-grounded ingredient answers

The ingredient checker and guide send one selected ingredient name to the backend. It searches NCBI PubMed for research abstracts mentioning the exact name and skin-related terms, then fetches and checks up to two matching abstracts. When a model is configured, those abstracts and the selected name are sent to the model, which is instructed to use only the provided evidence and cite the supplied articles. The response includes direct PubMed links. Noit does not use the hardcoded ingredient-answer file for this lookup.

Noit uses OpenRouter's **nvidia/nemotron-3.5-lightning:free** model variant, with **nvidia/nemotron-3.5-super-vl:free** as a fallback. The code specifies free variants explicitly and has no paid-model fallback. OpenRouter's free usage is rate-limited; availability and terms can change. A separate free OpenRouter account and API key are needed to enable model answers. To set it up:

1. Create an OpenRouter account and remain on its Free plan. Review the free model's provider terms and privacy policy.
2. Create an API key. In the Render web service, add an environment variable named `OPENROUTER_API_KEY` with that key as its value. Save it as a secret; do not put the key in GitHub or send it through chat.
3. Redeploy and test a lookup. No payment method or paid plan is needed for the free model variant. If the model becomes unavailable or the free quota is exhausted, Noit shows the research links rather than switching to a paid model.

Without a key, Noit can search for research but cannot generate an AI answer. The free variant and OpenRouter's free plan limits are documented at https://openrouter.ai/nvidia/nemotron-3.5-lightning:free and https://openrouter.ai/collections/free-models. Keeping an account on a free plan is a user account setting; Noit cannot control changes made to it.

The model receives only the selected ingredient name and retrieved abstracts, not the full pasted ingredient list or skin profile. The selected name is also sent to NCBI. The provider may log or retain submitted information, so users should enter ingredient names, not personal information. The user interface discloses these lookups.

Abstracts can be incomplete, irrelevant to the product, or unavailable; the matching check is not expert review. AI responses may be incorrect even with citations. Noit avoids generating an answer when no matching source is found. The experimental score still uses its separate, limited ingredient rules; the research answer does not change the score or establish safety, effectiveness or personal suitability. The checker processes pasted lists in memory and does not deliberately save them; infrastructure may keep operational logs.

## Tests

Run `npm test`. Tests mock NCBI and the model provider; a real key is required to verify live AI inference. The free Render instance may spin down after inactivity.

