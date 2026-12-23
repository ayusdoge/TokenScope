# TokenScope — Inside the Language Model

**[Open the live demo](https://tokenscope-indol.vercel.app/)**

![TokenScope embedding graph for a sample sentence](./docs/screenshot.jpg)

TokenScope is a local, classroom-ready React + Vite application that makes a language-processing pipeline visible. It demonstrates how text can become vocabulary entries, tokens, numeric lookup IDs, feature vectors, and a 2D projection.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## What the app demonstrates

- **Vocabulary Lab:** case-normalized word inventory, frequencies, stable IDs, JSON import/export, and local persistence.
- **Tokenization Lab:** word tokenization and an explicitly labeled educational BPE-style simulation. Hover tokens to trace source characters and select one to inspect it.
- **Feature graph:** deterministic spelling features and sentence-level word co-occurrence vectors, projected with PCA-style power iteration. The graph supports zoom, pan, hover, dataset toggles, and sentence focus.
- **Session tools:** sentence history, deletion, local persistence, sentence comparison, a guided pipeline view, teach-me explanation, demo set, and presentation controls.

### Algorithm notes and limitations

Vocabulary keys are lowercased words; IDs are assigned in first-seen order and remain stable in browser LocalStorage until reset. The word tokenizer splits letter/number words from punctuation while preserving source character offsets. The machine mode is a small, rule-based educational simulation that divides selected common pieces; it is not an OpenAI tokenizer or production BPE implementation.

Spelling vectors use 16 transparent character features, including length, vowel/consonant ratio, first/last character, repeated letters, and hashed trigrams. Context vectors count inverse-distance co-occurrences within each submitted sentence. Both are deterministic feature spaces, not learned neural embeddings. The graph centers and projects vectors into two dimensions using a lightweight PCA-style power iteration. Two dimensions necessarily discard information; visual proximity is not proof of semantic equivalence. Token IDs are lookup addresses and do not themselves encode meaning.

History and vocabulary are stored in LocalStorage on the current browser/device. The app needs no backend and makes no external AI requests. The stylesheet loads DM Sans, Manrope, and DM Mono from Google Fonts when internet access is available, with system fallbacks.

## HOW TO PRESENT THIS PROJECT IN CLASS

A 2–3 minute flow:

1. **Start with a sentence (20 seconds).** Enter “The cat sat on the mat and the cat slept.” Point out total words, unique vocabulary, and repeated words.
2. **Build vocabulary (25 seconds).** Click **Build vocabulary**. Show the new words receiving stable IDs, then enter “The dog slept” and show that existing IDs remain while `dog` is added. Mention that these are lookup keys, not semantic numbers.
3. **Show tokenization (30 seconds).** Open **Tokenization** and hover a token to trace its characters. Toggle **Word** and **Machine** to show how a subword-style tokenizer can split a word. Call out the educational simulation label.
4. **Connect tokens to IDs (20 seconds).** Select one token and read its ID, position, and character count in the inspector. Explain that a model uses IDs to look up its learned representations.
5. **Reveal feature space (40 seconds).** Click **Run demo** or load the demo set. Open **Embedding Graph**. Toggle the green spelling and amber context spaces; hover points and focus a sentence. Point out that `king` and `queen`, or `dog` and `puppy`, share sentence contexts in this deliberately small example, while spelling features measure letter patterns.
6. **Close with the limitation (15 seconds).** Explain that this app uses deterministic teaching features and a 2D PCA-style projection, not a neural embedding service. Run **Explain what just happened** or open **Explore pipeline** for a concise recap.

For a projector, use **Present** and its Next/Previous controls to move through the teaching sequence.

## Deploy to Vercel from GitHub

This project is configured as a static Vite app. Vercel builds it with `npm ci` and `npm run build`, then serves the generated `dist` directory. The included route rewrite sends unknown paths back to the app entry point so client-side routes can load directly.

1. Create a GitHub repository and push this project, including `package-lock.json`, `.gitignore`, and `vercel.json`. Do not commit `node_modules`, `dist`, or local `.env` files.
2. In Vercel, choose **Add New → Project**, connect GitHub if prompted, and import the repository.
3. Keep the project root as the **Root Directory**. Vercel should detect Vite; the checked-in settings specify the install, build, and output directories if it needs overrides.
4. Click **Deploy**. Vercel will build the project and create a preview deployment. Commits to the connected production branch (usually `main`) will trigger production deployments; other branches and pull requests receive previews.

No environment variables or backend services are required. Vocabulary and sentence history stay in the visitor's browser LocalStorage, so they are local to each browser/device and are not shared across users. The GitHub Actions workflow also runs `npm ci` and `npm run build` on pushes and pull requests to catch build failures before merging.
