# neurohack-light-lab

## Working literature review

Working literature review for NeuroHack Fall 2026, **Theory & Research**.

Start with [the review map and method](research/00-review-method-and-map.md).

- [Clinical BCI and closed-loop evidence](research/clinical-bci-and-closed-loop.md)
- [Noninvasive decoding and evaluation](research/noninvasive-decoding-and-evaluation.md)
- [Ethics, governance, and human impact](research/ethics-governance-and-human-impact.md)
- [Proposal directions and discussion questions](research/proposal-directions.md)

These are exploratory research notes, not a finished submission or systematic review. Findings include source links, evidence limits, and distinctions between demonstrated results and proposed 2046 scenarios. No project direction has been selected for the team.

## The Light-Lag Social Brain

**Neurohack presentation:** [Editable PowerPoint with speaker notes](presentation/Neurohack_Light_Lag_Social_Brain.pptx) · [PDF](presentation/Neurohack_Light_Lag_Social_Brain.pdf). Five-minute talk with sources and methods in two backup slides.

[Read the research brief](Interplanetary_Social_Neuroscience_2046.md): what Earth–Mars communication delays might change about rejection, empathy, and close relationships, and how to test a delay-aware protocol before deploying it.

[Selected papers and source notes](papers/README.md)

## Light-Lag Lab

A local dashboard for the presentation’s LLM simulation. The first pass asks for a short, literal reaction. The same model then revises it ten times for tone and possible subtext. Each draft appears beside the first reply as it arrives, with a progress bar and an expandable history. The wait comes from those extra calls, not a timer.

Requires Node.js 22 or later. Set credentials in your environment or a local `.env` file:

- **NCSA Lumen:** Set `LUMEN_API_KEY`. The default model is DeepSeek V4.1 Flash (`deepseek-v4.1-flash-1017`). Set `LUMEN_MODEL` to override it with a model ID from the [Lumen Model Dashboard](https://lumen.ncsa.illinois.edu/models). The server defaults to `https://lumen.ncsa.illinois.edu/v1`; `LUMEN_BASE_URL` overrides it for a different Lumen instance.
- **Direct DeepSeek:** Set `DEEPSEEK_API_KEY`. The default model is `deepseek-flash`; `DEEPSEEK_MODEL` overrides it. Direct DeepSeek uses non-thinking mode for both replies so the additional wait comes from revising.

Start the dashboard:

```sh
npm start
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). Pick a fictional example or write your own and select **Run**. A completed run makes 11 model requests.

Lumen settings take precedence over a direct DeepSeek key. If neither is set, `OPENAI_BASE_URL`, `OPENAI_MODEL`, and `OPENAI_API_KEY` can still configure an OpenAI-compatible provider. A custom endpoint can omit the key if it does not require authentication. The app does not save prompts or responses; the configured provider may handle them differently.
