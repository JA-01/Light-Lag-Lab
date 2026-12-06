# Light-Lag Lab

Compare an LLM’s first instinct with what it says after ten revisions.

![Light-Lag Lab showing the first reply beside the tenth revision, with the progress bar at 10 of 10](assets/dashboard.png)

## Deploy on Vercel

Import this repository into Vercel and deploy the `vercel` branch. Use the **Other** framework preset and enable **Fluid Compute**; `vercel.json` handles the static assets and streaming Node.js function. Set these Vercel environment variables for the environment you deploy, then redeploy:

- `LUMEN_API_KEY`: your server-side provider key. `LUMEN_MODEL` is optional.
- `LAB_ACCESS_CODE`: a long, unique password to share with people who should be able to run the lab. Do not reuse the API key.

Open the deployed URL and sign in with username `lab` and the access code as the password. The hosted app requires the code before serving the dashboard or making model calls. Local use does not require it.

## Run locally

Requires **Node.js 22 or later**. No dependencies to install.

1. Add your [NCSA Lumen API key](https://lumen.ncsa.illinois.edu/help/connect) to a local `.env` file:

   ```dotenv
   LUMEN_API_KEY=your_key_here
   ```

2. Start the dashboard:

   ```sh
   npm start
   ```

3. Open [127.0.0.1:3000](http://127.0.0.1:3000), pick a preset or write a fictional message, and select **Run**.

The default model is **DeepSeek V4.1 Flash** (`deepseek-v4.1-flash-1017`). Use `LUMEN_MODEL` to select another model from the [Lumen Model Dashboard](https://lumen.ncsa.illinois.edu/models), or `LUMEN_BASE_URL` to point to another Lumen instance.

<details>
<summary>Other providers</summary>

- **Direct DeepSeek:** Set `DEEPSEEK_API_KEY` instead of `LUMEN_API_KEY`. The default is `deepseek-flash`; use `DEEPSEEK_MODEL` to override it.
- **OpenAI-compatible API:** If neither key is set, use `OPENAI_BASE_URL`, `OPENAI_MODEL`, and `OPENAI_API_KEY`. The key is optional for custom endpoints that don’t require authentication.

</details>

## What a run shows

- **First instinct:** A short, literal reaction stays visible on the left.
- **Revisions:** The same model reworks its previous reply for tone and possible subtext. Each draft appears as it arrives, the progress bar advances, and **Earlier drafts** keeps the prior versions available.

A completed run requires **11 successful model calls**. The dashboard measures elapsed time without adding a delay. It changes the model’s instructions as well as giving it revision passes, so it does not isolate the effect of waiting.

On Lumen, DeepSeek V4.1 Flash uses short, non-thinking completions. If one call times out, the dashboard retries that step once without discarding earlier drafts. A run makes at most one automatic retry.

Use fictional messages. The app sends them to the configured provider but does not save them.

## Research

Built for **NeuroHack Fall 2026, Theory & Research**. The research asks how people might interpret silence when messaging between Earth and Mars, and whether making the delay visible changes that interpretation.

- [The Light-Lag Social Brain](research/Interplanetary_Social_Neuroscience_2046.md): the proposal and study design.
- [Literature review map](research/00-review-method-and-map.md): scope, methods, and links to the review notes.
- [Selected papers](papers/): source PDFs.
