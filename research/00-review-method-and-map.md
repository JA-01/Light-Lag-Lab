# Literature-review working map

Research date: 2026-12-05. Track: **Theory & Research**. Status: exploratory, source-linked working notes; not a systematic review, clinical guidance, or a finished submission.

## What we are doing

The goal is to identify a defensible future-neurotechnology proposal, not to collect impressive demonstrations without their limitations. We are reviewing three connected questions:

1. What can brain–computer interfaces and closed-loop systems actually do in human studies?
2. What prevents those demonstrations from becoming useful, reliable, accessible everyday systems?
3. What ethical and governance commitments should be part of the proposed technology, rather than added afterward?

No project topic has been selected by the team in these notes. Candidate directions are recommendations for discussion, not a decision made on the team's behalf.

## Event grounding

Sources inspected: [Devpost overview](https://neurohack-fall-2026.devpost.com/), [rules](https://neurohack-fall-2026.devpost.com/rules), and [resources](https://neurohack-fall-2026.devpost.com/resources).

- The challenge is to construct or conceptualize neuroscience/neurotechnology **20 years from now**, approximately **2046** for this event.
- The supplied slide describes Theory & Research as exploring future neuroscience concepts, real-world applications, ethics, and human impact through **research-backed proposals and structured frameworks**.
- The overview lists functionality, usability, potential impact, and AI transparency as judging criteria.
- The overview requests organizer idea approval before building; the rules also say projects must be approved. Devpost submission and a presentation to judges are required according to the overview.
- The public pages are inconsistent: the overview specifies UIUC/college/age/residency restrictions, while the rules give a shorter campus-student requirement; prize descriptions also differ. Do not treat these notes as an eligibility determination. Confirm relevant requirements with organizers.
- The resources page currently provides headings and a contact address, not a substantive reading list. We therefore searched the scientific and policy literature independently.

## Reading map

| File | Purpose |
| --- | --- |
| [Clinical BCI and closed-loop evidence](clinical-bci-and-closed-loop.md) | Implanted communication, rehabilitation, adaptive stimulation; human evidence and deployment gaps |
| [Noninvasive decoding and evaluation](noninvasive-decoding-and-evaluation.md) | What EEG/fMRI results mean, benchmark validity, negative evidence, and practical research standards |
| [Ethics, governance, and human impact](ethics-governance-and-human-impact.md) | Agency, mental privacy, consent, disability priorities, access, and long-term responsibility |
| [Proposal directions and discussion questions](proposal-directions.md) | Research-backed candidate proposals, falsifiable questions, comparisons, and a possible presentation structure |

## Search and selection approach

This is a **targeted narrative/scoping review**. We use landmark studies to establish capabilities, newer studies to check whether those capabilities progressed, controlled or negative evidence to test the claims, and official documents to ground governance. We do not have a preregistered search, duplicate screening, an exhaustive database export, or a formal risk-of-bias assessment; no PRISMA completeness claim is justified.

Search families used across the review:

| Area | Example search terms | Selection intent |
| --- | --- | --- |
| Communication | speech neuroprosthesis; handwriting BCI; streaming brain-to-voice; long-term/home BCI | Human primary studies with interpretable task, sample, and output metrics |
| Closed-loop interventions | brain–spine interface; adaptive deep brain stimulation; randomized feasibility trial | Distinguish proof of concept, controlled efficacy evidence, and regulatory status |
| Noninvasive sensing | semantic reconstruction fMRI; EEG BCI reproducibility MOABB; cross-subject evaluation | Test portability and generalization claims rather than equating modalities |
| Evidence quality | neurofeedback blinded meta-analysis; CRED-nf; EEG leakage | Include null/mixed findings and reporting standards |
| Human impact | BCI user priorities; device abandonment; neural data privacy; UNESCO neurotechnology; OECD; FDA | Combine empirical experience, normative arguments, and official guidance without confusing their authority |

Selection favors peer-reviewed primary human studies; systematic reviews are used for broader efficacy questions. Official policy and regulatory sources establish what a document or authorization says, not whether a technology works. Preprints, press releases, and company claims must be identified as such. We searched beyond these examples where a source exposed a useful gap. Publication coverage is selective; **research date does not mean all publications through that date were found**.

## How to read a finding

Each source note should distinguish:

- **Observed evidence:** what the source actually measured or states, in which population and setting.
- **Interpretation:** what that finding suggests, and its limitations.
- **Proposal:** a future system or study we could argue for. A plausible future is not a measured result.
- **Access:** full-text inspection versus an abstract, official summary, or other limited view. Do not imply that unread supplementary materials were checked.

The number of trials, sentences, or recording hours is not the number of independent participants. A one-person study can establish an important capability without establishing population-level effectiveness. An approval for one device/indication is not approval for all BCIs.

## Evidence traps to avoid

- **Attempted speech ≠ arbitrary private thought.** Perceived language, imagined speech, attempted speech, handwriting, and selecting an on-screen command are different tasks.
- **Noninvasive ≠ portable.** fMRI avoids surgery but still requires a scanner. Performance is not automatically transferable to EEG or fNIRS.
- **Fluent AI output ≠ faithful intended meaning.** Language-model assistance can improve readability while also supplying content that the neural measurements do not uniquely determine.
- **Offline accuracy ≠ usability.** Calibration, false activations during rest, fatigue, setup, correction time, support, and device downtime belong in the evaluation.
- **Signal learning ≠ clinical benefit.** Changing a neural measure does not by itself establish improvement in symptoms or daily life.
- **Recommendation ≠ law; trial ≠ approval; approval ≠ universal access.** Label each source's authority and jurisdiction.
- **2046 forecasts are conditional.** Use milestones and failure conditions, not invented adoption percentages or exact timelines.

## What we deliberately are not doing

No neural data collection, stimulation, diagnosis, or medical advice. A theory-track contribution can be an evidence-grounded architecture, evaluation protocol, governance framework, or roadmap. Any later work with human participants or identifiable neural data requires appropriate institutional and ethics review; a hackathon is not a substitute.
