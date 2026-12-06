# Light-Lag Lab

**[View the project on Devpost](https://devpost.com/software/lightlag-effects-of-delayed-messaging-on-brain)**

Compare an LLM’s first instinct with what it says after ten revisions.

![Light-Lag Lab showing the first reply beside the tenth revision, with the progress bar at 10 of 10](assets/dashboard.png)

## Deploy on Vercel

Import this repository into Vercel and deploy `main`. Use the **Other** framework preset and enable **Fluid Compute**. Set `LUMEN_API_KEY` as a server-side environment variable and redeploy. `LUMEN_MODEL` is optional.

The app does not require sign-in. To share the URL publicly, use an environment without Vercel Deployment Protection. Public runs use your provider quota; consider a Vercel Firewall rate limit on `POST /api/compare` before sharing widely.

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

- **First instinct:** The first reply is written as if the model had only a few seconds to react. It stays visible on the left.
- **Revisions:** Each revision tells the model that 4.4 more minutes have passed, reaching 44 minutes at revision 10: the minimum Earth–Mars reply loop at 22 minutes each way. The model reworks or keeps its previous draft. Each draft appears as it arrives, the progress bar advances, and **Earlier drafts** keeps the prior versions available.

A completed run requires **11 successful model calls**. Every call uses the same instructions except for the stated thinking time, which is fictional: the dashboard measures real elapsed time without adding a delay. Because the instructions describe how replies change with time, the shift from blunt to considered is prompted; it does not isolate an effect of waiting.

On Lumen, DeepSeek V4.1 Flash uses short, non-thinking completions. If one call times out, the dashboard retries that step once without discarding earlier drafts. A run makes at most one automatic retry and stops after 285 seconds, inside the hosted function's 300-second limit; completed drafts stay visible.

Use fictional messages. The app sends them to the configured provider but does not save them.

## Research

Built for **NeuroHack Fall 2026, Theory & Research**. The research asks how people might interpret silence when messaging between Earth and Mars, and whether making the delay visible changes that interpretation.

- [The Light-Lag Social Brain](research/Interplanetary_Social_Neuroscience_2046.md): the proposal and study design.
- [Literature review map](research/00-review-method-and-map.md): scope, methods, and links to the review notes.
- [Selected papers](papers/): source PDFs.
