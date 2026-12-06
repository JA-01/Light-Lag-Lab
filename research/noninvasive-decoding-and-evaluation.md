# Noninvasive decoding: capabilities, limits, and evaluation

Research date: 2026-12-05. Targeted narrative review; see [scope and method](00-review-method-and-map.md). **Evidence** below means an observed result. **Proposal implications** are our interpretations, not results reported by the authors. Full-text access means the relevant main-text sections were inspected; supplementary files were not independently audited.

## Main finding

Noninvasive recordings contain useful information for carefully specified decoding tasks. The evidence does **not** establish a general-purpose, wearable, zero-calibration system that reads arbitrary thoughts or reliably restores conversation in all people with paralysis. Recording modality, task, evaluation split, and language-model assistance change what a result means.

## N1 — Semantic reconstruction with fMRI

**Citation:** Tang J, LeBel A, Jain S, Huth AG. *Semantic reconstruction of continuous language from non-invasive brain recordings.* Nature Neuroscience 26, 858–866 (2023). [DOI](https://doi.org/10.1038/s41593-023-01304-9) · [open author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC11304553/).

**Evidence / inspected:** Peer-reviewed primary human study; abstract, results, discussion, and relevant methods inspected in the open manuscript.

- Main decoding analyses used **three healthy adults**, with approximately **16 hours of narrative-listening fMRI training per person**. Seven participants contributed to the separate cross-subject analysis; seven is not the main decoding sample.
- A language model proposes word sequences; a subject-specific encoding model scores their compatibility with the measured blood-oxygen-level-dependent signal. This is model-assisted semantic reconstruction, not a direct transcript extracted from individual neurons.
- For a held-out perceived-speech story, **word error rate was approximately 0.92–0.94**. The paper reports semantic correspondence above its null model and useful gist, despite poor verbatim recovery. Its finding that 72–82% of story time points had significantly above-null BERTScore is **not** “72–82% of words decoded correctly.”
- Imagined-story identification was tested against **five reference stories**. The reported 100% identification result must not be described as unrestricted perfect transcription.
- Training on other people produced much poorer decoding; some deliberate competing cognitive tasks reduced performance. Those results support a cooperation requirement **in this experiment**, not a permanent technical privacy guarantee.

**Limits:** Tiny main sample; healthy, cooperative participants; extensive individual calibration; scanner infrastructure; slow hemodynamic signals; semantic paraphrases can change the speaker's wording. Spatially smoothing fMRI to approximate fNIRS resolution is **not** an actual portable-fNIRS language-decoding demonstration.

**Proposal implication:** Build user authorization, correction, and uncertainty into a future communication architecture. Do not promise that fluent model output is necessarily the user's exact intended statement.

**Discussion prompt:** If a decoder preserves gist but changes a negation or a person's name, who authorizes publication of the sentence?

## N2 — Perceived-speech retrieval with EEG/MEG

**Citation:** Défossez A, Caucheteux C, Rapin J, Kabeli O, King J-R. *Decoding speech perception from non-invasive brain recordings.* Nature Machine Intelligence 5, 1097–1107 (2023). [DOI / full text](https://doi.org/10.1038/s42256-023-00714-5).

**Evidence / inspected:** Peer-reviewed primary analysis of four public datasets; abstract, principal results, model description, splitting procedure, and evaluation definitions inspected.

- **175 healthy volunteers across four datasets**, using EEG or MEG while listening to stories/sentences. This is perception, not attempted speech by people unable to speak.
- Given **three seconds of MEG**, the model identified the corresponding speech segment from **more than 1,000 candidates**, with top-1 accuracy up to **41.3% averaged across participants in a dataset**, and above 80% for the best participant. A separate top-10 result reaches 70.7%; the two metrics are not interchangeable.
- The architecture shares substantial model structure across people but includes a participant-specific layer. Multi-participant training is not synonymous with zero-calibration deployment to a new person.
- The authors kept repeated/overlapping speech segments from crossing train/test partitions. That protects against one kind of stimulus leakage; it does not convert the task into open-ended text generation.

**Limits:** Candidate-segment retrieval is not unconstrained transcription or conversation. Results differ markedly between EEG and MEG. Different datasets also differ in stimuli and recording conditions; the paper explicitly asks for more closely matched comparisons.

**Proposal implication:** A future sensing roadmap should name the desired task and infrastructure. Cite this as representation-learning evidence, not proof that a consumer EEG headset can recover free speech.

**Discussion prompt:** What information does the decoder recover beyond what a strong language/audio prior already predicts?

## N3 — Brain2Qwerty: important 2026 progress, still overt typing

**Citation:** Lévy J, Zhang M, Pinet S, Rapin J, Banville H, d'Ascoli S, King J-R. *Noninvasive decoding of typed sentences from human brain activity.* Nature Neuroscience 29, 2438–2444 (published 29 June 2026). [DOI / full text](https://doi.org/10.1038/s41593-026-02303-2).

**Evidence / inspected:** Peer-reviewed primary human study; abstract, main results, limitations, cohort/task, preprocessing, and train/test-split methods inspected.

- Recruited **35 healthy adults**, native Spanish speakers selected for typing proficiency. Twenty participated in each recording modality, with five overlapping; **one MEG participant was excluded**, leaving EEG **n = 20** and analyzed MEG **n = 19**.
- Participants **physically typed briefly memorized sentences**. Main results report mean **character error rate (CER) of 29% for MEG and 65% for EEG**; best MEG performance was 18% CER. CER is not word error rate, and a best participant is not the population average.
- Neural windows were aligned to **known keystroke times**. Sentence-level processing means this version does **not run as a real-time continuous communication system**.
- A pretrained character-level language model improves results. The paper includes ablations; the final corrected output and neural-only output should be reported separately.
- Unique/similar sentences were grouped before train/validation/test assignment. This addresses sentence memorization; it does not demonstrate deployment to an unseen patient without calibration.

**Version caution:** The earlier [2025 preprint](https://arxiv.org/abs/2502.17480), *Brain-to-Text Decoding: A Non-invasive Approach via Typing*, reports 32% MEG / 67% EEG mean CER and 19% for the best participant. These differ from the final article. Cite the **2026 final article** for the 29% / 65% / 18% figures; do not count preprint and journal article as independent replications.

**Limits:** Overt movement is not imagined or attempted movement after paralysis. Clinical transfer and continuous decoding without known keystroke triggers remain unestablished here. The MEG system is laboratory equipment, not proof of a practical everyday wearable. The recruited cohort does not establish broad population generalization.

**Proposal implication:** A credible 2046 noninvasive communication roadmap must cross three separate bridges: overt-to-attempted task transfer, externally timed-to-continuous decoding, and laboratory-to-home sensing. Improving one decoder score does not solve all three.

**Discussion prompt:** What would falsify our claim that a system can communicate without actual hand movements or externally supplied event timestamps?

## N4 — Broad BCI benchmarking: stronger baselines before bigger models

**Citation:** Chevallier S et al. *The largest EEG-based BCI reproducibility study for open science: the MOABB benchmark* (2024). [arXiv record](https://arxiv.org/abs/2404.15319) · [project results and protocol](https://moabb.neurotechx.com/docs/paper_results.html).

**Evidence / inspected:** Open computational benchmark; arXiv abstract plus official project evaluation description/results inspected. The inspected [coauthor page](https://salimkhazem.github.io/publication/benchmark_bci) labels it Journal of Neural Engineering but supplies a preprint citation; **a final publisher record/DOI was not independently verified here**. Use the linked preprint as the identified version rather than asserting journal bibliographic details.

- The 2024 record describes **30 pipelines** over **36 public datasets**: 14 motor-imagery, 15 P300, and seven SSVEP datasets. These are datasets, not 36 participants or 36 clinical trials.
- Spatial-covariance/Riemannian approaches were strong performers in the evaluated settings. This supports including established baselines, **not** a universal claim that deep learning cannot work.
- The official results page explicitly describes **within-session**, five-fold evaluation. In the motor-imagery scenarios, two-class scores use **ROC-AUC**, while multiclass scenarios use **accuracy**. Do not relabel all percentages in its tables as classification accuracy.
- Current software dataset counts can change. The scope of the 2024 paper is not the same as the current size of the MOABB library.

**Limits:** Offline benchmark datasets and specified pipelines do not establish clinical usefulness, transfer across devices, or unattended home operation. Within-session scores are not new-session or new-person results.

**Proposal implication:** An evaluation-framework project can be scientifically useful without inventing a new neural sensor. Require clear dataset versions, split definitions, simple baselines, calibration budgets, and uncertainty.

**Discussion prompt:** Would the proposed advance still matter if a cheap established model achieved similar performance with less calibration and compute?

## N5 — A concrete leakage failure, not just a theoretical warning

**Citation:** Brookshire G et al. *Data leakage in deep learning studies of translational EEG.* Frontiers in Neuroscience 18 (2024). [DOI / full text](https://doi.org/10.3389/fnins.2024.1373515).

**Evidence / inspected:** Peer-reviewed reanalysis of two datasets and a non-exhaustive literature survey; main text inspected.

- An Alzheimer's-versus-subjective-cognitive-impairment classifier used **49 participants per group**. With random EEG-segment holdout, reported test accuracy was **99.8%**; with whole-person holdout, it was **53.0%**, with a confidence interval including chance.
- A seizure analysis used a dataset with **14 patients and 47 seizures**. Reported accuracy fell from **79.1% with segment holdout to 65.1% with subject holdout**.
- In a survey of 63 translational EEG papers, only 17 unambiguously avoided this subject-information leakage. The search was non-exhaustive; this is not a prevalence estimate for all neuroscience or all EEG research.

**Limits:** These are particular datasets, models, and target tasks; the numerical inflation is not a universal correction factor. The Alzheimer's comparison has other potential confounds, including different group ages. Several authors report employment by a company developing diagnostic aids; this disclosed conflict belongs in source appraisal.

**Important distinction:** Holding out people is necessary to support a **new-person generalization** claim. A legitimate personalized BCI may train and test on the same person, provided its future-trial/session evaluation is independent and the claim is correspondingly narrow. “Same person in both sets” does not make every within-person BCI study invalid.

**Proposal implication:** Split by the unit the deployment claim requires. Protect against overlapping windows, repeated stimuli, preprocessing fit on held-out data, and test-driven model selection as separate risks.

**Discussion prompt:** Are we testing prediction of the intended phenomenon, or recognition of a person/session already seen by the model?

## N6 — Negative/mixed clinical evidence: neurofeedback for ADHD

**Citation:** Westwood SJ et al., European ADHD Guidelines Group. *Neurofeedback for Attention-Deficit/Hyperactivity Disorder: A Systematic Review and Meta-Analysis.* JAMA Psychiatry 82(2), 118–129 (online 11 December 2024; issue February 2025). [DOI](https://doi.org/10.1001/jamapsychiatry.2024.3702) · [open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11800020/).

**Evidence / inspected:** Peer-reviewed systematic review/meta-analysis; abstract, key points, background, and search/eligibility methods inspected. This is a synthesis, not an additional primary trial.

- **38 randomized trials, 2,472 participants aged 5–40**. Literature search ended **25 July 2023**; a 2024/2025 publication date does not mean trials through 2025 were included.
- For probably blinded total-symptom ratings: **20 trials, 1,214 participants; standardized mean difference 0.04, 95% CI −0.10 to 0.18**. This did not support meaningful group-level benefit as a stand-alone ADHD treatment.
- Restricting to established standard protocols gave a small positive symptom effect (**nine trials, 681 participants; SMD 0.21, 95% CI 0.02–0.40**). Processing speed also showed a small positive effect, with uncertainty. These nuances should not be erased to make a simple negative headline.

**Limits:** Probably blinded does not mean every rater's blinding was certain; protocols and populations differ. This result cannot be generalized to every form of neurofeedback, every condition, or implanted closed-loop stimulation.

**Proposal implication:** A future “focus headset” or neurofeedback claim needs a meaningful user outcome, credible control conditions, and blinded assessment where feasible. Learning to modulate a signal is not enough. Do not describe unproven neurofeedback as established treatment.

**Discussion prompt:** Would the proposed benefit survive a comparison with matched attention/training and equal expectations?

## N7 — A usable reporting framework

**Citation:** Ros T et al. *Consensus on the reporting and experimental design of clinical and cognitive-behavioural neurofeedback studies (CRED-nf checklist).* Brain 143(6), 1674–1685 (2020). [DOI](https://doi.org/10.1093/brain/awaa009) · [open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7296848/).

**Evidence / inspected:** Consensus reporting/design guidance from more than 80 researchers; main-text framework and checklist descriptions through control measures inspected. Not an efficacy trial or binding regulation.

The inspected recommendations include preregistration, justified sample size, clear primary versus exploratory outcomes, appropriate controls, blinding where feasible, and checking whether blinding succeeded. The article separates feedback-specific mechanisms from expectancy, general training/context, repetition, and natural change. Its checklist complements rather than replaces general trial-reporting standards.

**Limits:** Following a checklist does not guarantee efficacy. Applying these principles to a different BCI task requires judgment; do not claim a new evaluation template is already validated merely because it references CRED-nf.

**Proposal implication:** Use it as an existing foundation. A hackathon contribution should add a specific missing dimension—such as user-authorized AI output or service continuity—not rename established good practice as novel.

## Working comparison: what exactly is being decoded?

| Evidence line | Input / task | What the result supports | What it does not establish |
| --- | --- | --- | --- |
| Tang 2023 | Individual fMRI during language tasks | Semantic reconstruction under study conditions | Verbatim, portable, covert universal thought-reading |
| Défossez 2023 | EEG/MEG during listening | Retrieval/ranking of perceived speech segments | Free-form intended-speech transcription |
| Lévy 2026 | EEG/MEG during actual typing | Offline character-sequence decoding with known keystroke times | Real-time attempted typing by paralyzed users |
| MOABB 2024 | EEG in specified BCI paradigms | Reproducible comparisons under defined benchmark protocols | Universal cross-person/home reliability |
| Westwood 2024/2025 | Neurofeedback trials in ADHD | A bounded efficacy estimate with mostly null blinded primary results | That all closed-loop neurotechnology fails |

## Proposed minimum evaluation contract

The following is **our synthesis**, grounded in N1–N7, not an externally validated standard:

1. **Name the use case.** Intended users, recording modality, clinical/nonclinical setting, voluntary task, and output/action.
2. **Name the deployment claim.** Same-session held-out trials, future sessions, new people, or new sites/devices. Report each separately; do not imply the hardest from the easiest.
3. **Describe all model assistance.** Neural-only baseline, language-only/shuffled-neural controls where appropriate, and combined output. Explain how candidate sets and priors limit interpretation.
4. **Freeze data boundaries before fitting.** Keep repeated/overlapping content together; fit preprocessing and tuning only inside training/validation partitions. Preserve an untouched final evaluation.
5. **Report burden and failure.** Setup/calibration time, corrections, latency, false activations during intentional silence, failures to communicate, dropout, and support needs—not just average accuracy.
6. **Use target-appropriate metrics.** CER, WER, semantic similarity, retrieval accuracy, ROC-AUC, and symptom change are different quantities. Give denominators, participant-level variation, and uncertainty.
7. **Include agency and access.** Accessible stop/correct/confirm paths; error audits for unusual names, negation, and language differences; user-valued outcomes and ongoing support. These are proposed evaluation requirements, not benefits already measured by every cited study.

## Claims safe to discuss

- Noninvasive decoding is progressing, including a peer-reviewed 2026 overt-typing result; translating to practical clinical communication remains a separate challenge.
- AI can exploit useful structure in neural measurements, but output plausibility and fidelity to the user are different targets.
- Evaluation design can change the apparent result enough to reverse a deployment conclusion.
- Controlled negative evidence strengthens a proposal by identifying what must be demonstrated, not merely assumed.
