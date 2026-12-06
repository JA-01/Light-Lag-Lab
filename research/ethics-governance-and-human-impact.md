# Ethics, governance, and human impact of neurotechnology

Research date: 2026-12-05. Track: **Theory & Research**. Status: source-linked working note; not a systematic review, not legal advice, and not clinical guidance. Companion files: [review method and map](00-review-method-and-map.md), [clinical BCI evidence](clinical-bci-and-closed-loop.md), [noninvasive decoding](noninvasive-decoding-and-evaluation.md).

Scope: what governance instruments and enacted law actually say today, what empirically documented user experiences show, and what those imply for a defensible 2046 proposal. Every major claim below is grounded in a source I inspected, with access level stated. Publication coverage is selective — the research date does not mean all relevant publications through that date were found.

## How to read authority labels

- **[REC]** non-binding recommendation; not itself a directly enforceable domestic statute. National implementation may create binding obligations.
- **[LAW]** enacted legislation or binding court ruling in a named jurisdiction.
- **[REG]** regulator pathway/guidance (jurisdiction-specific).
- **[PEER]** peer-reviewed primary study or systematic review.
- **[CASE]** documented individual case, published peer-reviewed.
- **[COMP]** company/organizational self-description — evidence of what is claimed, not of what is verified.
- **[NEWS]** journalistic or perspective coverage; secondary reporting, not independently verified evidence of every underlying claim.

Each entry distinguishes **measured** (what the source observed), **interpretation** (what it plausibly means), and **projection** (what it implies for ~2046, which is not a measured result).

## 1. What present brain decoding cannot establish (baseline for every ethics claim)

Governance debates get distorted when measurement capability is assumed rather than stated. From the companion evidence notes (verified by this team; see [noninvasive decoding](noninvasive-decoding-and-evaluation.md) for full details):

- Lévy et al. (Brain2Qwerty, *Nature Neuroscience* 2026) recruited 35 participants (20 EEG / 19 MEG analyzed), decoding **actual typing** with known keystroke times. Mean character error was about 29% for MEG and 65% for EEG. This was not covert-thought decoding or real-time continuous communication; it does not establish the limits of every noninvasive task.
- Semantic "story decoding" (Tang et al. 2023) works on gist, not verbatim text (perceived-story word error rates 0.92–0.94 across 3 healthy subjects trained ~16 h each), and cooperation/resistance changes the result — the "decoding is conditional on the person's participation" property matters for any privacy claim.
- High-accuracy speech BCI results (Section 6) come from *attempted speech* in single implanted participants, not from reading arbitrary private thought.

**Defensible statement:** these inspected studies do not establish unrestricted, covert, uncooperative mind-reading. That does **not** make privacy risk merely hypothetical: collected neural data, unwanted outputs, secondary uses, and even inaccurate inferences can matter now. No field-wide impossibility claim or guarantee of permanent privacy follows from this review.

## 2. Official international instruments: what exists, and what force it has

### UNESCO Recommendation on the Ethics of Neurotechnology [REC]

- **Source:** *Recommendation on the Ethics of Neurotechnology*, UNESCO General Conference, 43rd session, **2025**. [Official text](https://www.unesco.org/en/legal-affairs/recommendation-ethics-neurotechnology) · [adoption announcement](https://www.unesco.org/en/articles/ethics-neurotechnology-unesco-adopts-first-global-standard-cutting-edge-technology) · [instrument record](https://unesdoc.unesco.org/ark:/48223/pf0000394866). **Access:** official Legal Affairs text and announcement inspected during research; a later integration fetch of the text was rate-limited, and the document-record viewer did not expose the text.
- **What the text recommends:** protections extend to neural data and certain indirect/non-neural data enabling mental-state inference, including examples such as eye tracking and typing dynamics. It calls for prior, free, informed, dynamic/iterative consent; protection against coercive disclosure and advertising uses; restrictions and safeguards for children; voluntary workplace use; and protection against manipulation. These are **normative recommendations**, not evidence that such inferences are accurate or that these practices are already prohibited everywhere.
- **Caveat:** a UNESCO Recommendation is not a treaty or domestic law. Distinguish its recommended restrictions from enforceable rules in a particular jurisdiction. The linked instrument's administrative status does not make all its provisions directly binding on companies.
- **Implication [proposal]:** use its broader inference scope as a voluntary design benchmark, while separately checking actual local legal obligations. It is a foundation to reuse, not a novel framework invented by our team.

### OECD Recommendation on Responsible Innovation in Neurotechnology [REC]

- **Source:** *Recommendation of the Council on Responsible Innovation in Neurotechnology*, OECD/LEGAL/0457, adopted 11 Dec 2019. Official text: <https://legalinstruments.oecd.org/api/print?ids=658&Lang=en>. **Access:** full text inspected (PDF render of the official instrument).
- **Measured:** first international standard in this domain; nine principles (safety; inclusivity; collaboration; societal deliberation; oversight capacity; **safeguarding personal brain data**; stewardship/trust; anticipating misuse). It defines **personal brain data** as "data relating to the functioning or structure of the human brain of an identified or identifiable individual that includes unique information about their physiology, health, or mental states" — the definition Chilean and other analyses have leaned on. Principle 7 asks actors to promote "opportunities for individuals to choose how their data are used," protection against discrimination "in the context of legal processes, employment, or insurance," and traceability. Principle 8 explicitly asks actors to foster public communication that "avoids hype, overstatement, and unfounded conclusions, both positive and negative."
- **Caveat:** the OECD's own Compendium text states Recommendations "are adopted by Council and are **not legally binding**… a political commitment… an expectation that Adherents will do their best to implement them." The instrument is health-focused; consumer neurotechnology is addressed mainly through the general principles.
- **Implication:** the anti-hype clause (8c) and the discrimination-in-insurance/employment clause (7d) are directly usable as design commitments in a 2046 proposal, and they predate UNESCO by six years — useful for showing the concern is stable, not a 2025 novelty.

### UN Human Rights Council: resolution 51/3 and Advisory Committee report [REC/STUDY]

- **Source:** HRC res. 51/3 (2022) requested a study; Advisory Committee report *Impact, opportunities and challenges of neurotechnology with regard to the promotion and protection of all human rights*, A/HRC/57/61, presented at the 57th session (Sept 2024). Landing page with links incl. easy-read versions: <https://www.ohchr.org/en/hr-bodies/hrc/advisory-committee/neurotechnologies-and-human-rights>; document record: <https://undocs.org/A/HRC/57/61>. **Access:** OHCHR project page inspected in full; the report document itself did not render usable content through the UN document viewer, so I am citing its existence, mandate, and publication metadata, **not its findings**.
- **Source statement (from the inspected page):** the study used a public call for contributions, including disability/civil-society organizations, and an easy-to-read version was made available. This documents an accessibility effort, not a comparative claim about how rare it is among human-rights documents.
- **Caveat:** resolution and report are not binding; the UN Human Rights Office's public position (as reported in Section 5) is that existing human-rights standards already reach much of this terrain.
- **Implication:** the contribution record offers examples of disability/civil-society engagement. It does not establish that every affected group was represented or that consultation was effective.

## 3. Enacted law and regulatory status: what is actually binding, where

### Chile: constitutional amendment and a reported deletion remedy [LAW; secondary-source access]

- **Sources:**
  1. Constitutional amendment via Law No. 21.383 (Oct 2021), amending art. 19 No. 1: scientific and technological development "with respect for life and physical and psychological integrity," with the law to regulate its use "with particular emphasis on safeguarding brain activity and the information derived from it."
  2. Supreme Court of Chile, *Girardi v. Emotiv Inc.*, Rol No. 105065-2023, decided 9 Aug 2023 (unanimous): ordered Emotiv to delete all stored brain-activity data of former senator Guido Girardi and to do so "without further procedure"; instructed the public-health authority (ISP) and customs to act within their powers.
  3. ISP Resolución No. 3147 (31 May 2024), classifying the Emotiv Insight headset as *not* a medical device under Chilean sanitary-control rules because it is marketed for research/personal use, not diagnosis or treatment.
  - **Inspected via:** Cornejo-Plaza et al., "Chilean Supreme Court ruling on the protection of brain activity: neurorights, personal data protection, and neurodata," *Front. Psychol.* 15 (27 Feb 2024), <https://doi.org/10.3389/fpsyg.2024.1330439> (full text; peer-reviewed legal analysis of the ruling) and Lee, "Even Chile's Neurorights Leave Inferred Mental Data in a Gray Zone," Stanford Law School Law & Biosciences Blog (27 Apr 2026), <https://law.stanford.edu/2026/04/27/even-chiles-neurorights-leave-inferred-mental-data-in-a-gray-zone/> (full text; blog analysis with primary citations to the law, the case Rol number, and the ISP resolution). **Access:** the ruling and resolutions were *not* read in the original Spanish (the Poder Judicial site was unreachable); my knowledge of them is via these two inspected secondary sources.
  - **Supported account from these analyses:** the constitutional amendment and Girardi ruling provide a concrete example of protection of brain-activity data. The Stanford analysis reports a later nonmedical-device classification and discusses an implementing bill's status **as of April 2026**. That is not independent verification of legislative status in December 2026, nor proof that all nonmedical or inferred data is outside existing law.
- **Caveat:** Chilean legal experts are split on whether the neurorights provision did the work in this case, or whether ordinary privacy/data-protection law would have reached the same result (see the JMIR source in Section 5). The court's remedy was data *deletion*; it did not classify downstream inferred outputs. Stanford's piece is a law-school blog, not peer review.
- **Implication:** discuss the remedy and classification questions with the **secondary-access limitation** visible. This note cannot establish a world-first legal claim, resolve competing interpretations, or supply current Chilean legal advice.

### United States: state consumer-privacy amendments [LAW]

- **California SB 1223:** [CPPA official staff analysis, 11 July 2024](https://cppa.ca.gov/meetings/materials/20240716_item7_sb_1223.pdf), inspected in full, describes adding neural data to CCPA sensitive personal information and expressly excluding information inferred from nonneural information from that **particular definition**. **Access limit:** this document predates enactment. The official [bill-analysis page](https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240SB1223) was accessible, but its linked chaptered PDF hit a security challenge. The final statutory wording, signing date, and current amendments were not independently verified here; use the staff analysis for the definition it actually discusses, not as final-law proof.
- **Colorado HB24-1058 (signed 17 Apr 2024, effective 7 Aug 2024):** expands Colorado Privacy Act "sensitive data" to include "biological data," defined as data generated by technological processing/measurement of "biological, genetic, biochemical, physiological, or neural properties… used or intended to be used… for identification purposes," explicitly including neural data. **Inspected via:** the Colorado General Assembly's official bill page, <https://leg.colorado.gov/bills/hb24-1058> — full page read, including the enacted bill summary. **Access:** official legislature summary of the enacted bill; full statute text not read.
- **Caveat (scope):** California and Colorado instruments differ in definitions, applicability, exceptions, and enforcement. Exclusion from one specially defined category does **not** imply no privacy protection under other provisions. Do not infer blanket exemptions for all trials, researchers, or employers from these summaries. Current applicability requires checking the actual law and context.
- **Coverage limit:** this is not a census of US state laws. Other reported state amendments were not verified and are not used as evidence here.
- **Implication [proposal]:** create a data map spanning raw measurements, inferred states, derived features, and downstream uses. Treat broader privacy protections as an explicit design choice, not a claim that UNESCO overrides state law.

### US FDA: research authorization versus market approval [REG]

- **Source:** FDA, [*Regulatory Overview for Neurological Devices*](https://www.fda.gov/medical-devices/neurological-devices/regulatory-overview-neurological-devices), inspected during research. It identifies the final 2021 guidance on implanted BCIs for paralysis/amputation and the significant-risk investigational-device pathway. Guidance, permission to conduct a study, and permission to market a device are different things.
- **Direct approval example:** the [FDA SSED P960009/S478](https://www.accessdata.fda.gov/cdrh_docs/pdf/P960009S478B.pdf), opening/device-description sections inspected at integration, dates approval of a particular adaptive-DBS feature for a defined Parkinson's indication to **20 February 2025**. See [clinical B5](clinical-bci-and-closed-loop.md) for the scope. It is not approval of implanted communication BCIs generally.
- **Caveat:** an IDE or announced pivotal study is not proof of efficacy or marketing approval. Company “first” claims are not needed to establish this distinction and are not relied on here.
- **Implication:** specify both the scientific evidence stage and regulatory status of the exact application; do not borrow authorization from another device or indication.

## 4. Mental privacy and inference

**Measured evidence:**

- UNESCO recommends broader treatment of some inference data; the California staff analysis discusses a narrower special definition; the Chilean analyses describe a stored-data remedy. These illustrate different scopes, not proof that inferred mental-state data is unprotected worldwide or governed by one uniform rule.
- **[PEER]** van Stuijvenberg et al., "Developer perspectives on the ethics of AI-driven neural implants: a qualitative study," *Sci Rep* 14:7880 (3 Apr 2024), <https://doi.org/10.1038/s41598-024-58535-4> — full text inspected. Four focus groups, **n = 19 developers** (cochlear implant, visual neuroprosthesis, speech-BCI). A speech-BCI developer raised that decoding (motor) speech intentions could reach "thoughts or internal monologues… users do not intend to externalize," i.e., mental-privacy risk arises *within the intended clinical pipeline itself*.
- **[PEER]** Card et al., [*Long-term independent use of an intracortical brain–computer interface for speech and cursor control*](https://doi.org/10.1038/s41591-026-04414-6), *Nature Medicine* 32:2504–2510 (2026), main text and relevant extended-data description inspected during research. One participant used a privacy mode disabling recording. The extended-data account also describes occasional false attempted-speech detections producing nonsense sentences while he was nominally asleep. This is evidence of erroneous decoder output, **not recovered dream content or proof of deliberate communication**; output generation and transmission to other people should be evaluated separately.

**Interpretation:** actionable risks include continuous collection, erroneous activation, inappropriate attribution of decoder output, and secondary inference/use. False output during sleep is not evidence that private thoughts were successfully read. A developer's concern about internal monologue is a reported risk perception, not an empirical demonstration.

**Projection for 2046:** evaluate scenarios in which mental-state inference becomes more capable **and** scenarios in which it remains unreliable but is nonetheless used consequentially. Propose safeguards for collection, attribution, and use without assuming accurate inference will inevitably become routine.

## 5. Cognitive liberty, consent, and the neurorights debate

**Measured evidence:**

- **[NEWS]** Spichak, [“The Controversial Push for New Brain and Neurorights”](https://doi.org/10.2196/72270), *Journal of Medical Internet Research* 27:e72270 (2025), inspected in full; **news/perspectives, not a peer-reviewed efficacy study**. Reports debate over new rights versus enforcement of existing privacy/human-rights protections. Its account of an advocacy-group user-agreement survey was not checked against the original survey or the agreements and is not treated here as verified market prevalence.
- Chilean enforcement accounts above illustrate a real reported remedy but contested legal reasoning; they do not settle the broader doctrinal debate.

**Interpretation:** new neurorights versus better implementation of existing rights remains contested. These sources support identifying specific enforcement gaps, not saying all consumer contracts permit data sales or that new constitutional rights are the only solution.

**Implication:** a proposal should not hinge on whether "neurorights" as such are adopted; it should specify mechanisms (consent architecture, deletion rights, inference disclosure, anti-discrimination rules in employment/insurance per OECD 7d) that work under either doctrine.

## 6. Authentic communication and AI assistance

**Measured evidence:**

- **[PEER]** Card et al. 2026 ([full text](https://doi.org/10.1038/s41591-026-04414-6); one participant, T15) reports more than 3,800 hours of personal use and 183,060 sentences at an average 56 words/minute. Across rated outputs, 53.3% were completely correct, 12.9% corrected by the user, and 26.1% mostly correct—about 92% at least mostly correct including corrections. **These are whole-sentence self-ratings, not word-level accuracy or a direct authenticity score.** Formal copy-task accuracy reached 99.2% with a newer decoder; vocalized versus silent speaking comparisons used other benchmark subsets. The participant retained full-time employment and used the interface as his primary communication/computer pathway, with care-partner setup. See the clinical note for observation versus researcher-free-use intervals.
- **[PEER]** van Stuijvenberg et al. 2024 (n = 19 developers): predictive language models "may lead to the expression of sentences that are not in fact specifically what the user wanted to say, and biases of the AI model may leak into the performance of the device"; the authors name the tension explicitly — AI-based decoding "has a risk of overshadowing user's intentions and causing semantic inaccuracies that challenge users' authenticity" against its real benefit in speed/efficiency. Developers considered accuracy and reliability "conditional for users' safety, authenticity, and mental privacy," and discussed 'veto control' mechanisms to let users block externalization of speech.

**Interpretation:** utility, word-level fidelity, whole-sentence correctness, and experienced authorship are related but different. A long utterance can fail an all-correct sentence criterion while most words remain correct. Card's ratings cannot identify whether each error came from the neural model, language model, intended-speech ambiguity, or another factor, and do not establish that the system was “unfaithful” overall.

**Projection for 2046:** explicitly evaluate fluency, user-rated authorship, semantic errors, and correction burden. Log model suggestions and user decisions where technically possible, but do not promise perfect causal provenance for every word in an integrated neural/language decoder.

## 7. Participant agency and post-trial responsibility

**Measured evidence:**

- **[CASE]** Gilbert, Ienca & Cook, [“How I became myself after merging with a computer: Does human-machine symbiosis raise human rights issues?”](https://doi.org/10.1016/j.brs.2023.04.016), *Brain Stimulation* 16(3):783–789 (2023). **Access:** abstract inspected during research; additional case discussion through the reviews below. Interviews with one seizure-prediction-device participant describe increased agency during use and distress after discontinuation/removal following sponsor financial difficulties. This documents one person's experience, not the prevalence of such outcomes or a demonstration that every person becomes dependent.
- **[PEER / REVIEW]** Vooijs et al., [*Ethical, legal, and sociocultural considerations in neural device explantation: a systematic review*](https://doi.org/10.3389/fnins.2025.1568800), *Frontiers in Neuroscience* 19:1568800 (2025). **Access:** full text inspected during research. Among **100 included publications**, 83% discussed medical complications as a central explantation consideration; 12% addressed autonomy. These are **publication counts**, not percentages of patients undergoing removal or experiencing complications. The review also identifies identity, emotional well-being, financial concerns, and post-trial responsibilities. Heterogeneous devices/reports prevent treating it as a single pooled complication-risk estimate.
- **[PEER / CONSENSUS]** Higgins et al., [*Recommendations on post-trial responsibility in implantable neural device research: a multidisciplinary consensus study*](https://doi.org/10.1186/s12910-026-01475-7), *BMC Medical Ethics* 27:153 (2026). **Access:** full text inspected during research; abstract, methods, results, and early recommendation sections also checked at integration. **24 workshop experts; final consensus data from 14 eligible survey respondents**. Eleven recommendations passed an 80% acceptance threshold, covering disclosure, supported consent, appropriate family/clinician involvement, lived-experience input, harm mitigation, assignment of responsibility, access, insurance, and governance. **Australia-specific; no current/former device user sat on the panel.** Consensus is guidance, not demonstrated effectiveness or binding law.
- **Secondary lead:** the Vooijs review also discusses participant interviews on trial expectations and exit. The original interview paper was not separately inspected here; do not count that discussion as an independently reviewed primary study.

**Interpretation:** individual harm reports, literature synthesis, and expert consensus establish a substantive responsibility problem. They do not quantify abandonment across all trials or validate one financing solution. The consensus study's absence of actual device users is an important limitation despite inclusion of advocates.

**Projection for 2046:** compare pre-funded support, transferable stewardship, insurance, and public/private care arrangements. A removal decision should have a separate, accessible informed-consent process addressing current circumstances and clinical risks; initial implantation consent should not be treated as blanket authorization for later removal. No one financing model is established as “the workable” solution by these sources.

## 8. Disability/user-centered priorities and equitable access

**Measured evidence:**

- **[PEER]** Huggins, Wren & Gruis, [*What would brain-computer interface users want? Opinions and priorities of potential users with amyotrophic lateral sclerosis*](https://doi.org/10.3109/17482968.2011.572978), *Amyotrophic Lateral Sclerosis* 12(5):318–324 (2011). **Access:** full text inspected during research. **61 people with ALS** answered BCI questions in a telephone survey; some responses required caregiver relay or nonverbal communication. Desired properties included high command accuracy, useful communication speed, manageable setup, and few false exits from standby. The paper reports substantial hypothetical willingness to consider different interfaces, including surgery. Historical stated preferences in one clinic are not universal acceptance thresholds, observed adoption, or informed consent to a particular implant.
- **[PEER]** Nakamura et al., [*Dilemma in patients with amyotrophic lateral sclerosis and expectations from brain–machine interfaces*](https://doi.org/10.1080/07853890.2024.2386516), *Annals of Medicine* 56(1):2386516 (2024). **Access:** full text inspected during research. **460 of 1,640 invited association members responded (28.0%)**; 49.3% expressed an intention to use an implantable BMI under the questionnaire's hypothetical conditions. Communication was a prominent priority and baseline awareness was low. About **70% of questionnaires were completed by family**, raising proxy-response concerns. Information-related changes in stated preferences are not observed clinical decisions or causal proof that BMI availability changes outcomes.
- **[PEER]** Card 2026 provides a complementary behavioral example: one participant actually chose a BCI for extensive communication/computer use. That is stronger than hypothetical interest for that individual, but does not establish general demand or access.
- **[REC]** UNESCO recommends equitable access, including attention to disability and resource differences, while distinguishing justified medical/assistive uses for children from nontherapeutic performance uses. These are recommended protections, not a blanket statement of current law.
- **[PEER]** van Stuijvenberg 2024: developers themselves framed success as enabling participation/employment; the authors flag that needs were sometimes phrased in an "ableist" manner and that developer-perceived needs may not match user priorities.

**Interpretation:** communication, reliability, burden, and participation are important recurring themes in these selected sources. Preferences differ; illness stage, support, culture, available alternatives, and hypothetical risk descriptions matter. Surveys cannot determine what every person with ALS wants or justify an enhancement-versus-restoration binary for all neurotechnology.

**Projection for 2046:** co-design with intended users, distinguish their responses from proxies', compare existing assistive options, and communicate uncertainty without recruitment hype. Use historical survey thresholds as discussion prompts, not standards imposed on everyone.

## 9. A practical governance checklist (design commitments, not legal advice)

Each item states a *measurable research question* a team could actually answer, with the source basis. None of this is legal advice; none of it authorizes human-subjects work without ethics review.

**A. Consent architecture**

- **A1. Separate and supported decisions.** Implantation consent is not blanket explantation consent (Vooijs; Gilbert; Higgins). *Proposed measure:* can the participant understand and express preferences about continued support, discontinuation, and removal through an accessible process with clinical risks and responsibilities explained? Do not promise an unconditional right to continued use regardless of safety or feasibility.
- **A2. Post-trial disclosure quality.** Higgins 2026 Rec. 1 (100% consensus): participants must know what continues, who pays, what happens if the company fails. *Measure:* can a participant correctly answer, at enrollment and at exit, who funds maintenance, updates, and explantation, and for how long?

**B. Data governance**

- **B1. Inference-layer coverage.** As a proposed design commitment, extend the data map beyond raw neural measurements to sensitive derived features and mental-state estimates. *Proposed measure:* are those outputs governed explicitly, rather than assuming exclusion from a special statutory definition means unrestricted use?
- **B2. Data rights and essential function.** Separate nonessential retention/research/advertising from processing genuinely required for the device to work. *Proposed measure:* can a user revoke secondary-use consent, export appropriate data, and delete nonessential stored copies without losing core service? Explain necessary retention and legal/technical limits rather than promising impossible deletion (UNESCO; OECD).
- **B3. Unwanted output.** Card reports false activations and a privacy mode. *Proposed measure:* use appropriately consented, annotated evaluation data to estimate false outputs during intentional inactivity, their externalization, and the effect/burden of activation or confirmation controls. Detecting sleep is not by itself a sufficient authorization mechanism.

**C. Worker, child, and consumer protections**

- **C1. Workplace choice.** UNESCO recommends voluntary use. *Proposed measure:* can a worker decline or disable collection without disadvantage? A hardware switch is one possible implementation, not a universal technical requirement stated by this review.
- **C2. Children and vulnerable users.** Apply the Recommendation's distinctions between justified therapeutic/assistive uses and nontherapeutic performance uses, with appropriate consent/assent safeguards. *Proposed measure:* do claims, intended users, safeguards, and access arrangements make those distinctions explicit?
- **C3. Downstream-use audit.** Map advertising, ranking, personalization, and consequential decisions using neural/inference data. *Proposed measure:* verify purpose, authorization, restrictions, and ability to refuse; consent alone does not necessarily make every use acceptable or lawful.

**D. Equity and access**

- **D1. User-defined outcomes.** Historical surveys motivate asking about accuracy, speed, idle-state errors, and setup. *Proposed measure:* are relevant current users involved in selecting outcomes and acceptable burdens, with heterogeneity recorded rather than averaged away?
- **D2. Expectation management.** *Proposed measure:* do recruitment materials state capability limits as prominently as benefits, and can potential participants distinguish research aims from promised care? Any prospective participant study requires appropriate review and accessible consent.

**E. Authenticity of AI-assisted communication**

- **E1. Fidelity and authorship.** Report task-specific error rates, user corrections, and independently collected authorship/agency ratings where feasible. *Proposed measure:* record AI suggestions and user decisions without claiming those logs perfectly reveal the causal origin of every word.
- **E2. Accessible veto/confirmation.** Developer interviews discuss control mechanisms. *Proposed measure:* compare stop/correct/confirm effectiveness and burden, including for users who cannot operate a separate control channel. Do not assume a veto button solves that unsolved accessibility problem.

**F. Long-term responsibility**

- **F1. Funded responsibilities.** Higgins supports explicit post-trial arrangements. *Proposed measure:* identify who funds maintenance, security updates, repair, transfer, or clinically appropriate removal, under which failure scenarios. Escrow/insurance are alternatives to assess, not validated requirements derived from the study.
- **F2. Discontinuation harms.** *Proposed measure:* does the protocol plan accessible transition, clinical/psychological support where appropriate, and follow-up on device-loss effects? A promised support service is not evidence that it is actually available.

## 10. Limitations and unresolved uncertainties

- **Access limits:** Chilean law/ruling details were inspected through secondary analyses; the OHCHR report through its landing page only; the California source is a pre-enactment staff analysis, not verified current statute text. The UNESCO text was inspected during research but rate-limited at integration. Primary sources are linked so these limitations can be revisited before legal claims in a submission.
- **Generalizability:** Card and Gilbert concern individual participants; developer interviews are not user interviews; the ALS surveys have clinic/association selection, nonresponse, and communication/proxy limitations; Higgins is expert consensus in an Australian context without device users on the panel. None provides a population-level estimate of all neurotechnology harms or preferences.
- **Scope:** reported contracts, unverified state-law updates, and company-first/pivotal claims are not relied on as independently established facts. Law and regulation require a final current-status check before use as legal claims.
- **Normative versus empirical:** a recommendation can identify a good practice without demonstrating its efficacy. Our governance checklist is a proposal for evaluation, not a validated standard.

## 11. Defensible takeaways

1. **Reuse existing governance work.** UNESCO and OECD supply non-binding principles; state privacy measures and FDA authorization have different scopes and authority. Recommendation ≠ law; research permission ≠ marketing approval; approval ≠ access.
2. **Use concrete problems rather than mind-reading hype.** Unwanted outputs, secondary-use risks, consent quality, loss of support, and distress after device discontinuation are actionable concerns, with different levels of evidence.
3. **Ask intended users.** Selected surveys and actual-use studies support attention to communication and reliability, but not universal preferences or blanket willingness to accept surgery.
4. **Do not confuse sentence correctness with authenticity.** Card's 53.3% all-correct sentence rating is not 53.3% word accuracy, nor proof that the rest was wholly wrong or wholly AI-authored.
5. **Post-trial care has an actionable consensus foundation.** Higgins offers 11 recommendations; adopting/adapting them with device-user participation is more defensible than inventing an unsupported lifetime-care promise.

## 12. Discussion prompts

- Should a 2046 proposal treat mental-state *inference* as the primary governance object (UNESCO's move), or does that over-extend "neurotechnology" into ordinary biometrics?
- Chile shows a rights-first strategy yields a real remedy but unfinished implementation. Would a data-classification-first strategy (California/Colorado's) scale better, and what does each miss?
- If a participant's identity integrates with a device (patient R), is there an enforceable "right to continued function," and who funds it when the sponsor cannot — without making trials impossible to run (the sustainability objection raised in the literature)?
- Nakamura reports information-associated changes in hypothetical preferences, with substantial proxy and nonresponse limitations. How should a proposal inform people without presenting future technology as guaranteed care?
- Card documents full-time work supported by a BCI for one person, with wired, home-based equipment and care-partner setup. Which access constraint should a proposed system address first, and what evidence would justify that priority?
