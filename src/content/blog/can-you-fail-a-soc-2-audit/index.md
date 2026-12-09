---
title: "Can You Fail a SOC 2 Audit? What Really Happens"
description: "You can't pass or fail a SOC 2 audit, but the auditor can modify its opinion. See how exceptions differ from qualified opinions and how to avoid both."
summary: "You can't pass or fail a SOC 2 audit, but the auditor can modify its opinion. See how exceptions differ from qualified opinions and how to avoid both."
pubDate: 2026-12-07
cover: "./can-you-fail-a-soc-2-audit-dec07.jpeg"
coverAlt: "Illustration for failing a SOC 2 audit: exceptions, qualified opinions and how to avoid them"
author:
  name: "Travis Good"
  image: "./team_tg.webp"
  bio: "Travis Good is Co-founder and CISO of Workstreet, where he previously served as CEO from launch in December 2023 through June 2025, building the go-to-market team that brought on its first 500+ customers. He is the author of \"Complete Cloud Compliance\" and a member of the HITRUST Third-Party Assurance Council. He writes and speaks on startup security, HITRUST and AI governance."
source: "https://www.workstreet.com/blog/can-you-fail-a-soc-2-audit"
---
**Short answer:** Not in a pass-or-fail sense, but yes in the way that matters. A SOC 2 audit ends with an opinion from an independent CPA firm, and that opinion is unmodified, qualified, adverse, or a disclaimer. "Failing" means landing on one of the last three, or on an unmodified report your buyer won't accept.

Control exceptions are a separate thing. A Type 2 report can list exceptions and still carry a clean opinion. The surprise modified opinion, which is what most teams are afraid of, usually traces back to causes you can see coming. This post covers what each opinion says, what pushes an exception over the line, what to do at each stage when you find a gap, and what to tell a buyer. If you want the basics of the attestation first, start with our [SOC 2 framework page](https://www.workstreet.com/frameworks/soc-2).

## What does a SOC 2 opinion actually say?

SOC 2 is an attestation report, so there is no pass mark to grant or withhold. Your auditor examines management's description of your system and the controls against the Trust Services Criteria in scope, then states a conclusion. AICPA attestation standards allow four of them (the [AICPA's SOC suite overview](https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services) describes the report structure).

| Opinion | What the auditor is saying | What usually drives it |
| --- | --- | --- |
| Unmodified | The description is fair and the controls meet the criteria in all material respects. Exceptions can still appear in the test results. | Controls were suitably designed (and, for Type 2, operated effectively), and any deviations don't change the overall conclusion. |
| Qualified | Favorable, except for a specific matter described in the report. | One criterion or area wasn't met, for example a key control that didn't operate for part of the period with nothing else covering the risk. Material, but not pervasive (confined to that area). It also applies when the auditor couldn't get evidence for one area. |
| Adverse | The description or controls don't meet the criteria, and the problem is material and pervasive (widespread, not confined to one area). | Failures across several in-scope areas, or a system description that misstates how things work. |
| Disclaimer of opinion | The auditor is not giving an opinion. | The auditor couldn't get enough evidence, and what it couldn't test could be material and pervasive. |

Adverse and disclaimer get confused. An adverse opinion is a conclusion: the auditor looked and found a material, pervasive problem. A disclaimer is the auditor declining to conclude, usually because evidence was missing or wasn't provided. They lead to different conversations with a buyer, so don't describe either one as "a few exceptions."

## Is a control exception the same as failing?

No. An exception is a test result: for a sampled item or a stretch of time, the control didn't operate the way it was written. It is recorded in the report's test results, next to the control and the test the auditor performed. The opinion is the separate conclusion at the front of the report.

One missed access review can produce an exception inside an unmodified report. The same review missing for the entire period, with no other control covering that risk, is the kind of thing that can support a qualified opinion. This is why "did we pass?" is the wrong question for sales to ask. The useful one is "what does the opinion say, and which exceptions did the auditor list?"

## What turns an exception into a modified opinion?

No exception count marks the line. The auditor is judging whether the criteria were met, not tallying misses. These five questions are a working frame for sorting a contained exception from a risky one. Answer them yourself before fieldwork starts.

1.  **Is the control in scope, and does it carry a criterion on its own?** A miss in a system outside the described boundary is a scoping conversation. A miss on the only control that supports a criterion is a much bigger problem.
2.  **Did it fail in design or in operation?** A design gap means the control, performed exactly as written, wouldn't address the risk. An access review that checks admin accounts only, when the risk is access to all production data, is an example. An operating gap means the design was fine and nobody ran it. Type 1 only tests design.
3.  **Is it one instance or a pattern?** A single late review is different from a control that was skipped every quarter, or the same failure showing up across several processes.
4.  **Does another control cover the same risk?** If so, be ready to show that control operating across the whole period. It speaks to the risk. It doesn't erase the original exception.
5.  **Can you prove what happened, and when?** The evidence has to name the system, the full set of items tested, the date and who acted. A screenshot taken today can't prove who approved a change back in May.

This is a working frame, not an AICPA checklist. Your auditor makes the call, and firms weigh gray areas differently. That is a good reason to raise a gap during fieldwork instead of discovering it in the draft report.

## What should you do when you find a gap, and when?

The right move depends on where you are in the audit. Work from the stage you're in:

-   **Before the period or as-of date starts.** Fix design gaps now. Have every in-scope control running on day one of the period. Evidence only counts from the date a control starts, so a control launched mid-period leaves a gap before that date.
-   **During the period.** If you catch a miss yourself, such as an access review nobody did in May, do it late, record the real completion date, and find out why it was missed. Mention it to your auditor early.
-   **During fieldwork.** Answer the auditor's question with the records that exist. Confirm the control wording, the item tested and the date before you send more documents. Never backdate or recreate an approval.
-   **At the draft report.** Read the opinion paragraph first, then the exceptions. Management's response can explain the fix, but it usually sits in a section the auditor doesn't give an opinion on, and it doesn't change when the control was performed.
-   **After issuance.** The report is final for its period. Fixes show up in the next one.

Keep three things separate in your own notes: what happened, when you found out, and what you changed. A review that was due in May and done in July is recorded as July. Then note the change that stops the next one from slipping.

## How do you keep a SOC 2 report clean?

Most modified opinions come from ordinary basics, not exotic failures. A control that has an owner, a due date and a place where its evidence lands rarely turns into an exception. The rest of the work sits in posts we've already written, so here is where to go for each piece:

-   Scope to what you can actually run, and find gaps while they cost nothing. The [SOC 2 readiness assessment guide](https://www.workstreet.com/blog/soc-2-readiness-assessment) covers how.
-   Take the audit in sequence, from scoping to evidence collection, with the [eight steps to a seamless SOC 2 audit](https://www.workstreet.com/blog/eight-steps-to-a-seamless-soc-2-audit).
-   Choose the report type for what your buyer needs, not to dodge exceptions. [SOC 2 Type 1 vs Type 2](https://www.workstreet.com/blog/soc-2-type-1-vs-type-2) lays out the trade.
-   Treat a failing test in your compliance platform as a signal to triage, not a verdict. The [post on routing failing platform tests to a vCISO](https://www.workstreet.com/blog/route-vanta-test-failures-to-a-vciso) shows one way to sort real control problems from noisy checks.

## What do you tell a buyer when the report has exceptions?

Lead with the opinion, then the period, then the exceptions the buyer asked about, then remediation status. One sentence each. A template with placeholders:

> Our SOC 2 Type 2 report covers \[period\]. The auditor's opinion is \[unmodified / qualified\]. It lists \[number\] exceptions; the one relevant to you is \[control and what happened\]. We \[what you changed\] on \[date\], and the next report covers \[next period\].

Quote the opinion rather than paraphrasing it into "clean" or "minor." Then ask the buyer which bar it is applying: any unmodified opinion, a clean result in one control area it names, or coverage of specific dates. Those are different requirements, and the buyer's review policy decides which one applies. Share the report through your usual NDA process.

## Can you redo a SOC 2 audit after a modified opinion?

You can't reopen a report that has been issued, but you can start a new examination. For Type 2, that means a new period with the fixed controls operating through all of it. For Type 1, it means a new as-of date once the design gap is closed. Agree on the timing and the evidence your auditor will need before you commit dates. A buyer in the middle of a deal may accept a dated remediation plan while the new period runs, but that is the buyer's call.

## Where does Workstreet fit?

Workstreet's [vCISO team](https://www.workstreet.com/services/vciso) works with growth-stage SaaS companies on SOC 2 readiness: scoping, control ownership and the evidence habits that keep exceptions small. We don't issue the opinion, and your people still run the controls. Only your independent CPA firm decides what the report says. If you're planning an audit and want to find the gaps before the auditor does, [talk to Workstreet about your SOC 2 readiness](https://www.workstreet.com/scheduler?cta=blog-body-can-you-fail-a-soc-2-audit).

## SOC 2 audit failure FAQs

### Does one failed control test mean I failed SOC 2?

No. A single exception doesn't automatically change the opinion. The auditor weighs what it means for the criteria in scope, including whether it was isolated and whether another control covers the same risk.

### Does an exception in my SOC 2 report mean the opinion is qualified?

Not on its own. An exception is one result in the test section. A qualified opinion is the auditor's overall conclusion: favorable, except for a matter it describes. Start with the opinion paragraph, and the basis-for-modification paragraph if there is one, then look at the finding.

### Do enterprise buyers reject a qualified SOC 2 report?

Some do and some don't. The buyer's vendor review policy and your contract decide it: some accept a qualified report with a remediation plan, others require an unmodified opinion. Share the exact wording and your remediation status, and let the buyer say what it needs.

### Can missing records lead to a disclaimer of opinion?

They can. If the auditor can't get enough evidence and judges that what it couldn't see could be material and pervasive, it declines to give an opinion. One missing record rarely does that on its own; a pattern of evidence you can't produce can.

### If we fix the control before the report comes out, does the exception go away?

No. Fix the control anyway, because the next period depends on it. The exception still stands for the period that was tested. Hand the auditor the true dates and whatever records exist.
