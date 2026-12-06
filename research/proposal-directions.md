# Proposal directions and sources to discuss

Research date: 2026-12-05. **These are candidate directions, not a team decision.** The event asks for a roughly 2046 vision. The literature supports capabilities and identifies gaps; it does not establish that any proposed system below already works or is unprecedented.

Read alongside [clinical evidence](clinical-bci-and-closed-loop.md), [noninvasive/evaluation evidence](noninvasive-decoding-and-evaluation.md), and [ethics/human impact](ethics-governance-and-human-impact.md). This file is our synthesis; those files carry source appraisal and detailed caveats.

## Working recommendation

Start the team discussion with **agency-preserving neural communication**, with an **evaluation and long-term-support framework** as the concrete theory-track deliverable. It ties a tangible human benefit to a technical research gap and to AI transparency. It does not require promising general mind-reading or assuming that surgery-free means easy to deploy.

Do **not** claim that confirmation controls, privacy, or long-term care are new ideas. The possible contribution is a carefully specified combination, a comparison of alternatives, and a falsifiable evaluation plan. Establish novelty with a narrower follow-on search only after choosing a question.

## A — Communication that remains the user's own voice

**2046 vision / proposal:** A communication service for people with severe speech impairment in which the person controls when decoding is active, what assistance the AI is allowed to provide, and when an utterance becomes authorized speech. Recording modality should follow the person's needs and evidence, not a predetermined promise of an EEG headset.

**Evidence bridge:** [Card 2026](https://doi.org/10.1038/s41591-026-04414-6) reports extensive home speech/computer use in one person with ALS, including user corrections and a privacy mode; authorizing output and preserving control are therefore existing design concerns, not inventions of this proposal. [Tang 2023](https://doi.org/10.1038/s41593-023-01304-9) demonstrates semantic reconstruction with high verbatim error and individual scanner training. [Lévy 2026](https://doi.org/10.1038/s41593-026-02303-2) demonstrates offline noninvasive overt-typing decoding, not continuous attempted typing after paralysis. These motivate separate requirements for useful output, faithful meaning, and deployability—not a claim that all modalities are equivalent.

**Central research question:** Can an uncertainty-aware, user-configurable authorization policy reduce unintended semantic changes while preserving acceptable communication speed, effort, and participation?

**Proposed architecture:**

```mermaid
flowchart LR
    A[User-controlled activation] --> B[Neural decoder]
    B --> C[Bounded language assistance]
    C --> D[Uncertainty and edit provenance]
    D --> E[Accessible confirm or reject]
    E --> F[Authorized communication]
    E --> G[Correct or cancel]
    G --> C
```

This is a proposed information flow, not an implemented or validated system. “Edit provenance” must distinguish model suggestions from user-approved speech; a model cannot perfectly explain which words came from neural evidence. Stop/reject must not depend solely on the same uncertain pathway that is failing. A secondary switch, residual movement, gaze, or another established accessible channel is useful only where the individual can actually use it. For users without an independent control channel, safe authorization remains an explicit unsolved problem—not a hidden assumption.

**Alternatives to compare:** Streaming output versus explicit confirmation; confirmation of every utterance versus only uncertain/high-impact output; strict character decoding versus bounded suggestions. Users may value spontaneity more than universal confirmation. The framework must expose that tradeoff and permit accessible choice rather than enforcing one interaction style on everyone.

**Proposed outcomes:** User-authorized messages per minute including correction time; unauthorized outputs per inactive hour; meaning-changing errors in negation, names, and unusual phrases; user-rated authorship, effort, and participation; calibration/setup/support time; service downtime. Confidence scores must be empirically calibrated on the relevant task, not merely displayed as authoritative percentages.

**Falsification / failure condition:** If authorization adds unacceptable burden, a separate stop channel is unavailable, uncertainty does not track serious errors, or AI assistance changes intended meaning without users detecting it, the proposed design has not met its goal. Do not hide these failures behind average WER improvement.

**Hackathon artifact:** A source-linked architecture, failure-mode analysis, evaluation matrix, example consent/assistance settings, and conditional roadmap. Any worked examples should be labeled synthetic, not real neural-decoding outputs or participant evidence.

## B — A deployment evidence standard for noninvasive BCIs

**2046 vision / proposal:** A common evidence label that makes “works in a laboratory” visibly different from “works for a new person, at home, next month.” This is primarily an evaluation/governance contribution, not a medical device.

**Evidence bridge:** [MOABB 2024](https://arxiv.org/abs/2404.15319) supplies reproducible benchmark foundations; its [results documentation](https://moabb.neurotechx.com/docs/paper_results.html) distinguishes evaluation and score types. [Brookshire 2024](https://doi.org/10.3389/fnins.2024.1373515) shows how random segment splits can radically overstate new-person EEG classification. [Ros 2020 / CRED-nf](https://doi.org/10.1093/brain/awaa009) already supplies rigorous reporting principles for neurofeedback. [Westwood 2024/2025](https://doi.org/10.1001/jamapsychiatry.2024.3702) shows why neural feedback claims still need meaningful controlled clinical outcomes.

**Central research question:** Which evidence dimensions are missing when a reported decoding score is used to justify an everyday-use claim?

**Proposed evidence label:** Report independent dimensions, not a single “trust score”: task and intended users; within-session/future-session/new-person/new-site performance; individual calibration budget; true idle-state testing; model-prior dependence; artifacts and exclusion rates; user outcomes; support and consent arrangements.

**Comparison:** Apply the framework to a small, explicitly selected set of published studies. Mark each field **reported**, **not reported in inspected material**, or **not applicable**. Absence in an abstract is not evidence that the experiment was never performed. A reporting appraisal is not a reanalysis of the original data.

**Falsification / failure condition:** If independent reviewers cannot apply the label consistently, or it simply repeats existing standards without resolving a specific ambiguity, the proposed contribution is weak. If developers can improve the score without improving users' outcomes, a scalar score is the wrong design.

**Hackathon artifact:** A reporting template, a claim-versus-evidence matrix with citations, and two worked study appraisals. Do not turn this into a checklist that certifies safety or clinical efficacy.

## C — Neurotechnology as a continuing service, not a one-time implant

**2046 vision / proposal:** A lifecycle responsibility framework for assistive neural devices: support, repair, software/data portability, cybersecurity updates, accessible fallback communication, and a responsible path if a trial or supplier ends. Continuing care does not necessarily mean keeping a device implanted; decisions belong in appropriate clinical care and participant choice.

**Evidence bridge:** [Gilbert 2023](https://doi.org/10.1016/j.brs.2023.04.016) documents an individual device-loss experience; [Vooijs 2025](https://doi.org/10.3389/fnins.2025.1568800) reviews broader explantation considerations; [Higgins 2026](https://doi.org/10.1186/s12910-026-01475-7) offers 11 post-trial recommendations from an Australian-context consensus exercise. The [ethics note](ethics-governance-and-human-impact.md) appraises their access and sample limits, including no current/former device users on the Higgins panel. These motivate responsibility planning but do not prove abandonment prevalence or the feasibility of a particular financing model.

**Central research question:** How should responsibilities be assigned across researchers, manufacturers, care providers, funders, and public institutions so participants are not left without usable support?

**Proposed framework:** For each lifecycle event—study completion, supplier exit, software incompatibility, hardware failure, user withdrawal—specify a responsible party, funding arrangement, service target, data-access/consent rule, and accessible communication fallback. Compare support reserves, public procurement, and service-transfer agreements as alternatives, not settled solutions.

**Proposed outcomes:** Time without functional communication; repair/support response time; out-of-pocket burden; whether participants understand the support commitment; portability that actually works; distribution of burden across income, geography, and caregiver availability. Targets would need stakeholder input and cost evidence before being presented as justified thresholds.

**Falsification / failure condition:** An unfunded care promise, a fallback the participant cannot operate, or a portability plan no other provider can support is not continuity. A guarantee on paper is not measured access.

**Hackathon artifact:** A responsibility map, lifecycle failure scenarios, comparison of financing/governance options, and a list of evidence needed to assess costs. Keep legal recommendations distinct from descriptions of current law.

## D — Closed-loop care evaluated by the life it enables

**2046 vision / proposal:** Adaptive neurological care in which algorithmic biomarker optimization is evaluated alongside daily function, comfort, autonomy, and treatment burden. Keep Parkinson's stimulation and spinal-injury rehabilitation as **separate applications**; a positive result in one does not validate another.

**Evidence bridge:** [Lorach 2023](https://doi.org/10.1038/s41586-023-06094-5) reports a walking brain–spine interface in one person with incomplete injury. [Oehrn 2024](https://doi.org/10.1038/s41591-024-03196-z) supplies a blinded randomized adaptive-DBS pilot in four men; [ADAPT-PD 2025](https://doi.org/10.1001/jamaneurol.2025.2781) supplies larger multicenter evidence with an open-label conventional-DBS comparison and a post hoc preservation threshold. The [clinical note](clinical-bci-and-closed-loop.md) explains these differences and the device-specific FDA authorization. Controlled neurofeedback evidence in the [noninvasive note](noninvasive-decoding-and-evaluation.md) is a methodological contrast, not evidence that these interventions share a mechanism or efficacy.

**Central research question:** When a neural control signal improves, how reliably does that improvement translate into outcomes users actually value—and for whom does it not?

**Proposed comparison:** A future, appropriately reviewed evaluation comparing an adaptive system with an optimized existing-care comparator, with relevant function, quality of life, adverse effects, and care burden reported separately from biomarker/control performance. Outcome selection should be co-designed with affected people. Do not specify experimental stimulation settings or run a human intervention at the hackathon.

**Falsification / failure condition:** If biomarker improvement has no meaningful functional benefit, increases side effects or burden, or depends on support unavailable outside the research center, the broad deployment claim fails even if the control algorithm works.

**Hackathon artifact:** An evidence-gap map and application-specific evaluation proposal. This direction is scientifically rich but demands a narrower clinical question to avoid superficial coverage.

## Tradeoffs, without invented numerical scores

| Direction | Strongest theory-track contribution | Main unresolved risk | Scope discipline |
| --- | --- | --- | --- |
| A: Authorship-preserving communication | Links technical decoding, AI transparency, and agency | Confirmation/control may be inaccessible or too burdensome | One user group and one communication pathway |
| B: Deployment evidence standard | Concrete, auditable framework built on reproducibility literature | Repackaging existing standards without a real addition | One specific gap, such as idle-state reliability or new-session claims |
| C: Continuity of support | Makes human impact and long-term responsibility concrete | Financing and service-transfer feasibility | One lifecycle failure and a justified responsibility model |
| D: User-valued closed-loop care | Bridges mechanism, efficacy, and real-world benefit | Strong clinical expertise and controlled evidence needed | One indication, not universal personalized neuroscience |

## Conditional roadmap, not a prediction

Use gates rather than invented dates or adoption rates:

1. **Define the need and comparator:** User priorities, existing assistive options, and where neural technology might add value. Include people for whom it would not be useful.
2. **Establish the bounded capability:** Exact task, population, recording method, training burden, and independent evaluation; no claims borrowed from a different modality.
3. **Demonstrate control and usable reliability:** Silence/activation, correction, uncertainty, session changes, and failure recovery.
4. **Demonstrate sustained value:** Appropriate longitudinal/home-use and comparative evidence, support needs, adverse effects, and user-valued outcomes.
5. **Establish a viable care/governance model:** Meaningful consent, data minimization, accessible withdrawal, long-term responsibilities, security, and access.
6. **2046 scenario:** Describe what becomes possible **if those gates are met**, and what more limited scenario follows if they are not. Evidence that a gate is hard is part of the research contribution.

## Starter reading for a team conversation

These are deliberately chosen for contrasting arguments, not ranked as a complete field bibliography.

| Source | Why talk about it? | Question it should provoke |
| --- | --- | --- |
| [Tang et al., 2023](https://doi.org/10.1038/s41593-023-01304-9) | Strong semantic-decoding demonstration with unusually useful privacy tests | Where does reconstructed meaning stop being the user's own wording? |
| [Lévy et al., 2026](https://doi.org/10.1038/s41593-026-02303-2) | Recent noninvasive progress with an explicit overt-typing/continuous-use gap | Which part of our future system is demonstrated, and which remains a bridge? |
| [Défossez et al., 2023](https://doi.org/10.1038/s42256-023-00714-5) | Shows the distinction between retrieval and generative communication | Are we comparing the same task and candidate space? |
| [Brookshire et al., 2024](https://doi.org/10.3389/fnins.2024.1373515) | A dramatic example of an evaluation conclusion depending on the split | What does our test actually generalize to? |
| [Chevallier et al., 2024](https://arxiv.org/abs/2404.15319) | Existing benchmark infrastructure and strong non-deep-learning baselines | What must we add beyond a bigger model or renamed checklist? |
| [Westwood et al., online 2024 / issue 2025](https://doi.org/10.1001/jamapsychiatry.2024.3702) | Negative/mixed blinded clinical evidence counters simple enhancement narratives | Are we optimizing a neural signal or improving someone's life? |
| [Ros et al., 2020](https://doi.org/10.1093/brain/awaa009) | An existing rigorous research-design framework | Which elements can we reuse rather than invent? |
| [Card et al., 2026](https://doi.org/10.1038/s41591-026-04414-6) | Substantial real-world use, with correction, care-partner setup, and one-person limits | What does independence mean when support is still needed? |
| [Oehrn et al., 2024](https://doi.org/10.1038/s41591-024-03196-z) | Blinded randomized pilot evidence complements a larger differently designed trial | Which design answers efficacy, and for which algorithm and population? |
| [Huggins et al., 2011](https://doi.org/10.3109/17482968.2011.572978) | A user-priority survey counters device-first assumptions | Which outcomes should current intended users choose for themselves? |
| [Higgins et al., 2026](https://doi.org/10.1186/s12910-026-01475-7) | Existing consensus recommendations make post-trial responsibility concrete | Who is responsible when the study or supplier ends, and whose voice is missing? |

For additional clinical breakthroughs and lived-experience/policy readings, use the companion source notes. This starter list is a conversation agenda, not the full bibliography.

## A possible presentation argument

1. A concrete human need—not a speculative gadget.
2. Two or three primary studies establishing the relevant capability, with sample size and task beside the result.
3. The unsolved gap: generalization, agency, support, or meaningful clinical value.
4. Our proposed framework and the alternatives it rejects, with reasons.
5. An evaluation plan that could show the idea is wrong, plus governance and access requirements.
6. A conditional 2046 vision, with evidence separated from forecasts and clear acknowledgment of AI assistance in the work.

**Avoid:** “We can read thoughts,” “noninvasive means safe and ready,” “one successful participant proves broad effectiveness,” “AI output is automatically what the user intended,” or “a recommendation is already binding law.”
