
I am completing the FileSure Graduate Internship take-home assignment.


I have attached:

The complete assignment brief.
The original filings.json dataset supplied by FileSure.
I want to build an exceptionally good company intelligence product that could realistically be part of FileSure.in.


Act as a senior product engineer, financial-data analyst, data engineer and product designer.


Our objective is to produce a submission that demonstrates:

Excellent understanding of messy corporate filing data.
Accurate financial-data processing.
Detection and explainable handling of hidden data-quality problems.
Strong software architecture.
Professional, production-quality UI/UX.
Effective AI-assisted development with independent verification.
For now, DO NOT write any code and DO NOT design the UI.


First, complete these tasks:

Read the assignment brief carefully and translate it into explicit product requirements.
Inspect the entire supplied JSON dataset, including all records and nested fields.
Identify every potential deliberate data-quality problem.
Identify inconsistencies, duplicates, revisions, unusual financial values, date problems and missing information.
Distinguish confirmed problems from suspicious values that require human review.
Provide evidence using actual record IDs and original values.
Recommend how a reliable application should handle each problem.
Identify what the application must never do, particularly regarding financial data.
Create a comprehensive verification checklist.
Do not invent dataset findings. Do not assume a suspicious value is wrong. Do not silently correct source records.


If you cannot inspect the complete dataset, explicitly tell me what you could not inspect.

We will work incrementally. Do not jump ahead to implementation.

Start with the requirements analysis and complete dataset investigation.                                        

The task: tell a company’s story
Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

Show what happened to the company, year by year

Show how revenue and profit changed

Find the problems hidden in the data, and tell the reader how you handled them

Make it work as well on a phone as on a laptop                                                                            

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long  and json as follows                       {
 "note": "This company and every figure are made up.",
 "company": "Tarangini Packaging Private Limited",
 "filings": [
  {
   "id": "S1001",
   "form": "Incorporation",
   "filed": "2016-07-11",
   "financial_year": null,
   "directors": [
    "Meera Joshi",
    "Arvind Rao"
   ],
   "capital_inr": 100000
  },
  {
   "id": "S1014",
   "form": "Accounts",
   "filed": "2017-10-28",
   "financial_year": "2016-17",
   "unit": "rupees",
   "revenue": 1840000,
   "profit": -310000
  },
  {
   "id": "S1015",
   "form": "Annual return",
   "filed": "2017-11-26",
   "financial_year": "2016-17",
   "shareholders": 2
  },
  {
   "id": "S1042",
   "form": "Accounts",
   "filed": "2018-10-30",
   "financial_year": "2017-18",
   "unit": "lakhs",
   "revenue": 96.4,
   "profit": 4.1
  },
  {
   "id": "S1043",
   "form": "Annual return",
   "filed": "2018-11-29",
   "financial_year": "2017-18",
   "shareholders": 2
  },
  {
   "id": "S1077",
   "form": "Share allotment",
   "filed": "2019-02-15",
   "financial_year": null,
   "shares": 15000,
   "raised_inr": 4500000
  },
  {
   "id": "S1081",
   "form": "Accounts",
   "filed": "29/10/2019",
   "financial_year": "2018-19",
   "unit": "lakhs",
   "revenue": 214.7,
   "profit": 18.2
  },
  {
   "id": "S1081",
   "form": "Accounts",
   "filed": "2019-10-29",
   "financial_year": "2018-19",
   "unit": "lakhs",
   "revenue": 214.7,
   "profit": 18.2
  },
  {
   "id": "S1102",
   "form": "Loan registered",
   "filed": "2020-01-20",
   "financial_year": null,
   "lender": "Sample Bank",
   "amount_inr": 12000000
  },
  {
   "id": "S1129",
   "form": "Accounts",
   "filed": "2021-01-12",
   "financial_year": "2019-20",
   "unit": "lakhs",
   "revenue": 198.3,
   "profit": -22.6
  },
  {
   "id": "S1130",
   "form": "Director left",
   "filed": "2020-12-02",
   "financial_year": null,
   "name": "Arvind Rao"
  },
  {
   "id": "S1131",
   "form": "Director joined",
   "filed": "2020-12-02",
   "financial_year": null,
   "name": "Farah Khan"
  },
  {
   "id": "S1166",
   "form": "Accounts",
   "filed": "2022-10-27",
   "financial_year": "2021-22",
   "unit": "lakhs",
   "revenue": 402.9,
   "profit": 31.5
  },
  {
   "id": "S1171",
   "form": "Accounts",
   "filed": "2022-12-15",
   "financial_year": "2021-22",
   "unit": "lakhs",
   "revenue": 412.9,
   "profit": 29.8,
   "note": "Revised"
  },
  {
   "id": "S1190",
   "form": "Loan repaid",
   "filed": "2019-06-30",
   "financial_year": null,
   "lender": "Sample Bank",
   "amount_inr": 12000000
  },
  {
   "id": "S1204",
   "form": "Accounts",
   "filed": "2023-10-29",
   "financial_year": "2022-23",
   "unit": "crores",
   "revenue": 6.38,
   "profit": 0.54
  },
  {
   "id": "S1205",
   "form": "Annual return",
   "filed": "2023-11-28",
   "financial_year": "2022-23",
   "shareholders": 5
  },
  {
   "id": "S1239",
   "form": "Accounts",
   "filed": "2024-10-30",
   "financial_year": "2023-24",
   "unit": "lakhs",
   "revenue": 8.91,
   "profit": 0.77
  },
  {
   "id": "S1266",
   "form": "Accounts",
   "filed": "2025-10-30",
   "financial_year": "2024-25",
   "unit": "lakhs",
   "revenue": 1124.6,
   "profit": 102.3
  }
 ]
}\
FileSure Graduate Internship — Product Requirements & Data Investigation
We will treat this as a real financial-data product review, not simply a frontend assignment.

The central principle for this project will be:

Preserve the source, distinguish facts from interpretations, make every transformation explainable, and never silently change financial information.

There are two separate things we need to get right:

The company story: What actually happened to Tarangini Packaging Private Limited over time?

The data story: How reliable are the filings supporting that narrative, and what should a user know before trusting the figures?

A good product must communicate both. It should not turn questionable information into a confident-looking financial chart.

1. Assignment brief translated into product requirements
The requested product is a company intelligence page that transforms a collection of corporate filings into an understandable company history.

A. Functional requirements
ID

Requirement

Expected behaviour

FR-01

Company identity

Display the company name and relevant profile information.

FR-02

Company timeline

Present important corporate events chronologically.

FR-03

Financial performance

Show revenue and profit trends across financial years.

FR-04

Financial interpretation

Explain growth, decline, profitability and losses without misleading comparisons.

FR-05

Data-quality detection

Identify duplicate records, inconsistent values, missing fields and suspicious patterns.

FR-06

Explainable handling

Show what was detected, why it matters and how the application handled it.

FR-07

Filing traceability

Allow users to trace important displayed information back to its source filing.

FR-08

Responsive experience

Work effectively on mobile and desktop.

FR-09

Empty and invalid inputs

Handle missing, malformed or unexpected input gracefully.

FR-10

Large inputs

Remain usable when the filing dataset becomes substantially larger.

B. Quality requirements
The product should demonstrate:

Financial accuracy and consistent units.

Deterministic data processing.

Separation between original records, normalized records and derived metrics.

Explicit treatment of revised filings.

Explainable data-quality rules.

Clear distinction between missing information and zero.

Appropriate handling of dates and chronological ordering.

Accessible typography, contrast and navigation.

Useful loading, empty, warning and error states.

No unsupported claims about the company's performance.

C. Intended audience
The brief identifies three audiences:

Chartered accountants: Need financial accuracy, filing traceability and visibility into revisions.

Lawyers: Need reliable corporate-event histories and clear source references.

Business owners: Need an understandable overview without having to interpret raw filings.

This means the product cannot be designed exclusively as a financial dashboard. It needs to combine financial intelligence, corporate history and data reliability.

2. Initial interpretation of the supplied dataset
The JSON in your message identifies:

Company: Tarangini Packaging Private Limited

Dataset: 18 filing records

Filing IDs: S1001 through S1266

First filing date: 11 July 2016

Latest filing date: 30 October 2025

Filing categories: Incorporation, Accounts, Annual return, Share allotment, Loan registered, Loan repaid, Director joined and Director left.

The financial records span FY 2016–17 through FY 2024–25, with a gap in the supplied financial-year sequence.

An important distinction: the filing date and financial year are separate concepts. The timeline should use the filing date for when a document was submitted, while financial performance should be organized by financial year.

These are preliminary observations, not yet a declaration that the source dataset has been fully validated.

3. Complete dataset inspection — scope and record inventory
I checked the available conversation attachments and found no files attached directly to this conversation. I also located an earlier saved investigation report and its accompanying implementation specification in your FileSure project material.

The earlier report records that the complete public/filings.json was inspected. I have read that report and its detailed calculation audit. However, I have not independently reopened the original JSON file in this turn, so I will distinguish findings supported by the supplied JSON and saved investigation from findings independently verified against the original file.

Important correction to my preliminary count: the dataset contains 19 records, not 18. It has 18 unique filing IDs because S1081 appears twice.

3.1 Record inventory
The supplied dataset contains:

Filing type

Records

Incorporation

1

Accounts

10

Annual return

3

Share allotment

1

Loan registered

1

Loan repaid

1

Director left

1

Director joined

1

Total

19

Additional structural observations:

18 unique filing IDs.

10 Accounts records, but only 9 distinct financial-year/filing combinations before accounting for the duplicate.

8 distinct financial years with Accounts filings.

1 missing financial year: FY 2020–21.

3 source financial units: rupees, lakhs and crores.

1 filing ID appears twice.

1 explicitly revised Accounts filing.

1 date uses a different string format.

The saved investigation also records that every Accounts record contains revenue, profit and unit fields. No missing financial amount or unsupported financial unit was identified in that inspection. 
Pasted text.txt

3.2 Original financial records
The following table retains the source values. The normalized columns are calculated representations, not replacements for the original data.

Conversion rules:

₹1 = 1 rupee

1 lakh = ₹100,000

1 crore = ₹10,000,000

Amounts in normalized columns are INR millions.

FY

Filing

Original revenue

Original profit

Revenue

Profit

2016–17

S1014

1,840,000 rupees

-310,000 rupees

1.840

-0.310

2017–18

S1042

96.4 lakhs

4.1 lakhs

9.640

0.410

2018–19

S1081

214.7 lakhs

18.2 lakhs

21.470

1.820

2018–19

S1081

214.7 lakhs

18.2 lakhs

21.470

1.820

2019–20

S1129

198.3 lakhs

-22.6 lakhs

19.830

-2.260

2021–22

S1166

402.9 lakhs

31.5 lakhs

40.290

3.150

2021–22

S1171

412.9 lakhs

29.8 lakhs

41.290

2.980

2022–23

S1204

6.38 crores

0.54 crores

63.800

5.400

2023–24

S1239

8.91 lakhs

0.77 lakhs

0.891

0.077

2024–25

S1266

1,124.6 lakhs

102.3 lakhs

112.460

10.230

Pasted text.txt
Important: The two S1081 rows must not produce two financial contributions. Similarly, S1166 and S1171 must not both be counted as separate FY 2021–22 results.

4. Data-quality investigation
I am separating the findings into three categories:

Confirmed structural/data issues: Evidence in the records establishes the inconsistency or relationship.

Suspicious values requiring human review: The figures are unusual, but the available information cannot establish that they are incorrect.

Valid conditions that must be preserved: Values that might look unusual but are not errors by themselves.

4.1 Confirmed findings
DQ-01 — Duplicate filing identifier

Confirmed
Records: S1081, both occurrences

Evidence

Both records contain:

Form: Accounts

Financial year: 2018–19

Revenue: 214.7 lakhs

Profit: 18.2 lakhs

Same filing ID: S1081

Their dates differ in representation:

29/10/2019

2019-10-29

Both represent 29 October 2019.

Classification: Same-ID semantic duplicate, not an exact raw duplicate.

Recommended handling

Retain both source occurrences.

Assign separate internal record keys.

Normalize the dates for comparison.

Identify one canonical financial record.

Count the filing only once in financial calculations.

Expose the duplicate relationship in the data-quality report.

Never: Delete one source record or overwrite its original date.

DQ-02 — Revised financial statement

Confirmed
Records: S1166 and S1171

Evidence

Both records concern FY 2021–22.

Field

S1166

S1171

Filed

27 Oct 2022

15 Dec 2022

Revenue

402.9 lakhs

412.9 lakhs

Profit

31.5 lakhs

29.8 lakhs

Note

Absent

Revised

The revised filing changes:

Revenue: +₹1,000,000 (+2.48%).

Profit: -₹170,000 (-5.40%).

Recommended handling

Select S1171 as the reported FY 2021–22 position because it is explicitly marked revised.

Retain S1166 as the earlier version, marked superseded.

Provide a revision history showing the original and revised amounts.

Never: Add both filings together, average them, or silently overwrite S1166.

DQ-03 — Missing financial year

Confirmed
Affected period: FY 2020–21

Evidence

Accounts are present for:

FY 2019–20: S1129

FY 2021–22: S1171

There is no Accounts filing for FY 2020–21.

Recommended handling

Represent FY 2020–21 as missing.

Preserve the gap in the financial-year sequence.

Display an explicit missing-data indicator.

Suppress year-over-year growth calculations across the gap.

Do not interpolate or assume zero revenue.

Never: Draw a continuous financial trend that implies FY 2020–21 was reported.

DQ-04 — Inconsistent filing-date representation

Confirmed
Record: S1081

Evidence

29/10/2019 uses DD/MM/YYYY, whereas the other dates use ISO YYYY-MM-DD.

Recommended handling

Explicitly support both recognized formats.

Parse into a canonical date representation.

Preserve the original date string.

Use the parsed date for sorting and comparisons.

Never: Depend on ambiguous browser date parsing or modify the original source value.

DQ-05 — Loan filing chronology conflict

Confirmed conflict
Records: S1190 and S1102

Evidence

Record

Filing type

Filed

Lender

Amount

S1190

Loan repaid

30 Jun 2019

Sample Bank

₹12,000,000

S1102

Loan registered

20 Jan 2020

Sample Bank

₹12,000,000

The repayment filing predates the registration filing for the same lender and amount.

Recommended handling

Preserve both records.

Display both filing dates.

Raise a chronology-conflict issue.

Provide both filing IDs as evidence.

Request human verification if the records are used for a loan-history conclusion.

Never: Change the dates, assume the repayment date is incorrect, or automatically merge the records into one loan lifecycle.

We cannot establish whether these refer to the same facility or separate facilities.

4.2 Suspicious financial values requiring human review
These are especially important because they can make an otherwise attractive dashboard financially misleading.

DQ-06 — Extremely large reported decline

Review required
Records: S1204 → S1239

Evidence

Metric

FY 2022–23

FY 2023–24

Revenue

₹63.800m

₹0.891m

Profit

₹5.400m

₹0.077m

Calculated reported movements:

Revenue: -₹62.909m.

Revenue growth: -98.60%.

Profit movement: -₹5.323m.

Why suspicious?

The reported revenue falls dramatically despite both records having recognized financial units.

It could reflect a genuine business change, a filing issue, a unit-entry problem or another explanation.

Recommended handling

Preserve the normalized values and flag the unusual movement.

Display the source units and amounts alongside the calculated comparison.

Do not automatically change 8.91 lakhs into crores.

DQ-07 — Extremely large reported increase

Review required
Records: S1239 → S1266

Evidence

Metric

FY 2023–24

FY 2024–25

Revenue

₹0.891m

₹112.460m

Profit

₹0.077m

₹10.230m

Calculated reported movements:

Revenue: +₹111.569m.

Revenue growth: +12,521.77%.

Profit movement: +₹10.153m.

Why suspicious?

The reported revenue increases by over 126 times in one financial year.

This could be genuine growth or an issue requiring verification. The dataset does not establish a cause.

Recommended handling

Retain both reported figures.

Show the absolute amounts alongside the percentage.

Flag the movement for review.

Make the underlying filings accessible.

Never: Cap the percentage, silently rescale the figures or describe this as confirmed business expansion.

4.3 Valid conditions that must not be classified as errors
Records

Observation

Correct interpretation

S1014

Profit = -₹310,000

Reported loss.

S1129

Profit = -22.6 lakhs

Reported loss.

S1204

Unit = crores

Supported unit, not an error.

S1014, S1042 etc.

Different financial units across years

Requires normalization, not rejection.

S1171

Profit lower than S1166

Valid revision difference, not necessarily an error.

Negative profit is a valid financial condition. The application must retain its sign, calculate the negative margin and explain that the company reported a loss.

Pasted text.txt
4.4 Other observations requiring careful interpretation
There are several additional points that should influence the product's narrative:

Director changes — S1130 and S1131

Both filings are dated 2 December 2020.

S1130: Arvind Rao left.

S1131: Farah Khan joined.

We can report the two filings, but cannot assume Farah replaced Arvind or that their appointments were legally effective on that date.

Share allotment — S1077

15,000 shares.

₹4,500,000 raised.

Filing date: 15 February 2019.

This is useful corporate history. However, the dataset does not provide the allotment price per share, class of shares, or resulting ownership percentages.

Shareholder counts — S1015, S1043 and S1205

FY 2016–17: 2 shareholders.

FY 2017–18: 2 shareholders.

FY 2022–23: 5 shareholders.

This establishes reported shareholder counts, not who acquired shares or why the count changed.

Incorporation — S1001

Filing date: 11 July 2016.

Directors: Meera Joshi and Arvind Rao.

Capital: ₹100,000.

The application should label this as incorporation filing information. It should not automatically treat the capital figure as current paid-up capital.

5. Financial calculation audit
Using the selected Accounts records, with S1081 counted once and S1171 selected over S1166:

FY

Revenue (₹m)

Profit (₹m)

Profit margin

2016–17

1.840

-0.310

-16.85%

2017–18

9.640

0.410

4.25%

2018–19

21.470

1.820

8.48%

2019–20

19.830

-2.260

-11.40%

2020–21

—

—

—

2021–22

41.290

2.980

7.22%

2022–23

63.800

5.400

8.46%

2023–24

0.891

0.077

8.64%

2024–25

112.460

10.230

9.10%

Pasted text(1).txt
What the figures actually establish
First reported profitable year: FY 2017–18.

Reported loss years: FY 2016–17 and FY 2019–20.

Highest reported revenue: FY 2024–25.

Lowest reported revenue: FY 2023–24.

Latest reported profit margin: 9.10%.

Missing Accounts period: FY 2020–21.

An important mathematical rule:

Profit Margin
=
Profit
Revenue
×
100
Profit Margin= 
Revenue
Profit
​
 ×100
Revenue growth should only be calculated when the immediately preceding financial year has a valid reported value.

For example, we must not calculate FY 2021–22 growth against FY 2019–20 because FY 2020–21 is missing.

6. How a reliable application should process this dataset
This is the most important architectural decision: the application should not have one object called cleanData that silently replaces the original information.

I recommend four distinct processing layers.

Layer 1 — Original source

Exact parsed input records, source order, original values and strings

Layer 2 — Validation and normalization

Schema validation, date parsing, unit conversion, record identification

Layer 3 — Reconciliation and analysis

Duplicate relationships, revisions, selected records, metrics and anomalies

Layer 4A — Company intelligence

Financial series, company timeline, business narrative and KPIs

Layer 4B — Data-quality report

Issues, evidence, confidence, impact and handling decisions

6.1 Source preservation
Every original filing occurrence needs its own internal identifier.

This is necessary because S1081 occurs twice.

The system should preserve:

Original filing ID.

Original filing date.

Original financial year.

Original financial values.

Original unit.

All additional fields.

Original source position.

Internal record identity must not depend exclusively on filing ID.

6.2 Validation
Validation should happen at two levels.

Dataset-level validation

Is the input valid JSON?

Is the root element an object?

Does it contain a filings array?

Is the company name usable?

Is the array empty?

Record-level validation

Is the record an object?

Are common fields present?

Is the filing ID valid?

Is the form recognized?

Is the filing date parseable?

Is the financial year valid where expected?

Are form-specific fields present and of appropriate types?

Unknown filing types should be retained and flagged rather than discarded.

6.3 Normalization
Supported unit conversion:

Source unit

Multiplier to INR

rupees

1

lakhs

100,000

crores

10,000,000

Perform calculations using unrounded normalized values.

Rounding should happen only when formatting figures for display.

For financial calculations, avoid relying on floating-point approximations where exact decimal arithmetic is needed. Integer INR values or decimal arithmetic are preferable.

6.4 Reconciliation
The application should recognize four different situations:

Classification

Handling

Exact duplicate

Retain both occurrences; count one canonical record.

Same ID, conflicting contents

Flag collision; do not automatically merge.

Semantic duplicate

Compare normalized evidence; preserve both occurrences.

Explicit revision

Select the revision and preserve the previous version.

The application must not assume that two filings are revisions simply because they share a financial year.

6.5 Financial calculations
Every derived metric should have:

Formula.

Input values.

Source filing IDs.

Source internal record keys.

Financial year.

Selection status.

Any relevant limitations.

For example, FY 2024–25 revenue growth should retain its relationship to S1239 and S1266.

The result should be reproducible from the source records.

6.6 Anomaly reporting
Each issue should contain the following conceptual information:

Attribute

Purpose

Issue ID

Unique issue identity

Type

Duplicate, revision, missing year, unusual movement, etc.

Classification

Confirmed, review required, informational

Severity

Error, warning or information

Evidence

Actual source values and fields

Related filings

Filing IDs and internal record keys

Impact

What could go wrong if ignored

Handling

What the application did

Confidence

How strongly the evidence supports the classification

A warning must never silently remove a valid financial record.

The detailed earlier implementation specification already describes a useful model for preserving provenance and separating original records, financial records, metrics, timeline events and issues. 
Pasted text(1).txt

7. What the application must never do
These should be treated as non-negotiable financial-data integrity rules.

Never overwrite original values

Keep original source records immutable. Store normalized values separately.

Never silently correct suspicious numbers

A large financial change is not proof of a unit error.

Never double-count duplicates

Repeated filing occurrences must not become repeated financial contributions.

Never count superseded and revised accounts together

Maintain version history and explicitly select the appropriate filing.

Never convert missing values into zero

Missing means unknown or unreported, not zero.

Never interpolate missing financial years

Do not manufacture revenue or profit figures.

Never calculate growth across missing years

Only compare consecutive, valid financial years.

Never discard negative profits

Losses are valid reported financial information.

Never use filing IDs as chronological dates

Sort by parsed filing dates.

Never claim filing date equals effective date

The source contains filing dates, not necessarily event dates.

Never infer causes of financial movements

The filings do not explain why revenue changed.

Never imply unverified ownership or director relationships

Report only what the filing actually establishes.

Never hide uncertainty behind polished UI

A professional interface must communicate data limitations.

Never present rounded figures as calculation inputs

Retain precision internally; round only for display.

One additional rule: if the input is malformed, the application must not produce a partially calculated company story from whatever records happened to parse successfully unless it explicitly communicates that partial-processing mode and its limitations.

8. Recommended company story: what we can responsibly communicate
The product needs to tell a coherent story without inventing a business narrative.

These are the facts available from the filings.

Period

Supported story

2016

Incorporation filing records the company and two directors.

2017

First Accounts filing reports a loss.

2017–18

Revenue increases and the company reports its first profit.

2018–19

Revenue and profit increase further. Share allotment is also filed in February 2019.

2019–20

Revenue decreases slightly and the company reports a loss.

2020

Director-left and director-joined filings are recorded on the same filing date.

2020–21

No Accounts filing is present in the supplied dataset.

2021–22

Accounts are revised; the later filing reports higher revenue but lower profit.

2022–23

Revenue and profit increase in the reported Accounts. Shareholder count is reported as five.

2023–24

A substantial decrease in reported revenue and profit appears.

2024–25

A substantial increase in reported revenue and profit appears.

The story should communicate that the reported figures show considerable financial movement, while explicitly acknowledging the missing period and unusual changes.

It should not claim that the company expanded, contracted, acquired customers, raised a particular type of financing, or changed its business strategy without evidence.

9. Comprehensive verification checklist
This is the acceptance checklist I recommend maintaining throughout development. It is deliberately broader than simply checking whether the page renders.

Project verification tracker

0/85
Check items as they are implemented and independently verified.

A. Input and source preservation

0 of 8 verified


Valid JSON is accepted.

Malformed JSON produces a clear error.

A valid empty filings array produces an empty state.

Non-object records are handled safely.

Original records and source values are retained.

Original source order is preserved.

Repeated filing IDs receive distinct internal record keys.

Unknown filing types are retained and flagged.
B. Schema and date validation

0 of 9 verified


Required common fields are validated.

Form-specific fields are checked.

Missing and null values remain distinguishable.

ISO dates parse correctly.

DD/MM/YYYY dates parse correctly.

Invalid calendar dates are rejected.

Original date strings remain accessible.

Financial-year strings are validated.

Timeline sorting uses parsed filing dates.
C. Financial normalization

0 of 9 verified


Rupees convert using multiplier 1.

Lakhs convert using multiplier 100000.

Crores convert using multiplier 10000000.

Original values and units are retained.

Unsupported units are flagged.

Non-numeric amounts are not silently coerced.

Negative profits retain their signs.

Zero revenue never causes division by zero.

Rounding occurs only at presentation time.
D. Duplicate and revision handling

0 of 8 verified


Exact duplicate records are detected.

Same-ID conflicting records are detected.

S1081 is recognized as a semantic duplicate.

S1081 contributes once to financial calculations.

S1171 is selected as the explicit revision.

S1166 remains available as superseded history.

Revision differences are calculated correctly.

Different IDs are not automatically merged.
E. Financial calculations

0 of 9 verified


Revenue values match the normalized source records.

Profit values match the normalized source records.

Profit margins are correct.

Revenue growth uses consecutive financial years only.

FY 2020–21 is represented as missing.

No growth is calculated across the missing year.

Absolute profit movements are correct.

Extreme movements are calculated without changing source values.

Each metric has source filing provenance.
F. Anomaly detection

0 of 10 verified


Duplicate filing issue is explained.

Revision issue is explained.

Missing FY issue is explained.

Date-format inconsistency is explained.

Loan chronology conflict is detected.

FY 2022–23 to FY 2023–24 decline is flagged.

FY 2023–24 to FY 2024–25 increase is flagged.

Negative profits are not treated as invalid.

Confirmed issues and review-required issues are distinguished.

Every issue provides evidence and handling information.
G. Company timeline and narrative

0 of 9 verified


Incorporation filing is represented.

Share allotment is represented.

Loan filings retain their actual dates.

Director filings are represented accurately.

Accounts filings are linked to their financial years.

Annual returns are not misrepresented as ownership transactions.

Timeline is sorted chronologically.

Filing dates are not represented as effective dates.

Narrative statements are traceable to source filings.
H. Presentation and resilience

0 of 13 verified


All monetary values clearly identify INR.

Original source units are discoverable.

Revenue and profit have clear labels and scales.

Profit chart includes a zero reference.

Missing years appear as gaps.

Extreme values remain visible honestly.

Revised and superseded filings are distinguishable.

Data-quality explanations are accessible.

Mobile layouts are usable.

Desktop layouts are usable.

Long filing histories remain manageable.

Empty, invalid, loading and error states are understandable.

Keyboard navigation and readable contrast are supported.
I. Deployment and release

0 of 10 verified


Production build succeeds.

No critical console errors remain.

No unsupported financial claims appear.

All tests pass.

Deployed page works on mobile and desktop.

Direct page refresh works on the hosting provider.

Repository includes setup instructions.

README explains architecture and decisions.

AI assistance and independent verification are documented.

Submission URL is publicly accessible.
Progress: 0%

10. Independent verification strategy
One thing I particularly want to emphasize for this assignment is that passing tests is not the same as proving financial correctness.

We should verify the product at three levels:

Source-level verification: Compare every processed record against the original JSON.

Calculation-level verification: Independently calculate expected results outside the application's normalization logic.

Presentation-level verification: Confirm that the interface communicates the same results as the verified calculations.

For this dataset, our independent reference values should include:

Verification target

Expected result

Original filing occurrences

19

Unique filing IDs

18

Accounts occurrences

10

Canonical financial records

8

Missing financial years

1

Selected FY 2021–22 filing

S1171

Canonical FY 2018–19 filing

S1081

Latest revenue

₹112.460m

Latest profit

₹10.230m

Latest profit margin

9.10%

Duplicate filing ID

S1081

The eight canonical financial records represent eight reported financial years, with the duplicate and superseded filing excluded from the selected financial series.

Scope and completeness statement
I inspected all 19 filing objects supplied in your message and read the saved investigation report and calculation/implementation specification from your FileSure project material.

I did not independently reopen the original filings.json file in this turn: there were no current-conversation attachments, and the original raw file was not independently retrieved from the Library. The earlier investigation report documents a complete inspection of public/filings.json, and its findings are consistent with the JSON supplied here. 
Pasted text.txt
 
Pasted text(1).txt

I have not claimed to inspect any records beyond those 19.

11. Final assessment
What this assignment is really testing
The strongest submission will demonstrate that you understand the difference between displaying financial data and producing trustworthy financial intelligence.

Five things should stand out:

Financial numbers remain accurate after normalization.

Revisions and duplicates are handled transparently.

Unusual values are investigated, not automatically corrected.

Every important statement can be traced back to its filing.

Users understand both what the company reported and what the dataset cannot establish.

My recommendation: Make data integrity and explainability the foundation of this product. The company story and user experience should be built on top of that foundation.

We have completed the requirements analysis and the dataset investigation using the available source material. No code has been written, no UI has been designed, and no source data has been modified.

The next step should be to review and approve this data interpretation and processing policy before we move into architecture or implementation.

We have completed the initial requirements analysis and independently checked the dataset findings against FileSure's official JSON source.


Now move to Phase 2: Technical Architecture and Data Processing Specification.


Important verified dataset facts:

Fictional company: Tarangini Packaging Private Limited.
19 filing occurrences and 18 unique filing IDs.
S1081 occurs twice with equivalent financial information and different date representations.
There are 10 Accounts occurrences.
S1171 is explicitly marked Revised and supersedes the earlier FY 2021–22 filing S1166 for the selected financial series.
FY 2020–21 has no Accounts filing.
Financial units include rupees, lakhs and crores.
S1190 and S1102 have a potential loan chronology conflict, but their relationship is unverified.
FY 2023–24 and FY 2024–25 have unusually large reported financial movements that must be flagged for review, not automatically corrected.
The source explicitly states that the company and all figures are made up.
Our non-negotiable principles:

Preserve every original source occurrence.
Never silently modify financial information.
Separate raw data, normalized records, reconciliation, metrics and presentation.
Keep missing values distinct from zero.
Make every financial calculation traceable.
Distinguish confirmed data issues from review-required anomalies.
Act as a senior software architect and data engineer.


Before writing any code, produce:

A recommended technology stack suitable for this assignment's scope and deadline.
A clear architecture diagram using Mermaid.
The complete data-processing pipeline, from fetching the JSON to rendering the UI.
A proposed normalized data model, including internal record identity and source provenance.
A reconciliation strategy for duplicate records and revised filings.
A financial calculation specification with formulas and edge-case behaviour.
A data-quality issue model with classifications, severity, evidence and handling decisions.
A component/module structure for the frontend and backend, if a backend is actually necessary.
An error-handling strategy for empty, malformed, unexpected and very large input.
A testing strategy, including independent expected values for this dataset.
A realistic implementation order that prioritizes correctness and a working product over unnecessary complexity.
Do not write implementation code yet.


Do not introduce unnecessary infrastructure or features that do not improve the assignment.


For every architectural decision, explain why it is appropriate for this particular task.


End with a proposed folder structure and a list of implementation phases.

Phase 2 — Technical Architecture & Data Processing Specification
Architecture specification
No implementation code
Project: FileSure Company Intelligence — Tarangini Packaging Private Limited

Architecture objective: Build a reliable, explainable and maintainable company intelligence application that transforms fictional corporate filings into a verified company story.

1. Recommended technology stack
My recommendation is to keep this application deliberately lightweight.

We do not need a database, microservices, cloud infrastructure or a separate backend to solve the assignment well. We need a dependable data-processing layer and a professional frontend.

芹澤尚舜 (Masatoshi SERIZAWA)
React + JavaScript

Frontend framework and application logic

Recommended
File:Vitejs-logo.svg - Wikimedia Commons
Vite

Development server and production build

Factory Dashboard | Flow2Code
Recharts

Financial charts and data visualization

File:Devicon-css3-plain.svg - Wikimedia Commons
CSS3

Responsive styling and design system

Vitest · GitHub
Vitest

Unit and integration testing

Image Component with Next.js
Vercel

Free-tier static deployment

Microsoft to acquire GitHub - AfterDawn
GitHub

Source control and project documentation

1.1 Technology decision table
Layer

Technology

Reason

Frontend

React

Component-based application

Build tooling

Vite

Fast development and simple deployment

Language

JavaScript

Suitable for the current codebase and deadline

Styling

Plain CSS

Complete control without unnecessary dependencies

Charts

Recharts

React-compatible financial visualizations

Data source

JSON file

The assignment provides a fixed dataset

Data processing

JavaScript modules

Deterministic processing in the browser

Testing

Vitest

Unit and integration tests

UI testing

React Testing Library

Tests actual user-facing behaviour

Hosting

Vercel

Straightforward static deployment

Version control

Git/GitHub

Reproducibility and submission evidence

1.2 Why no backend?
For this particular assignment:

There is one fictional company.

The source dataset is supplied as JSON.

There is no user authentication requirement.

There is no requirement for persistent user data.

There is no multi-company database.

There is no server-side financial computation requirement.

There is no external filing API.

A backend would introduce deployment, API, security and maintenance work without improving the actual assignment outcome.

Recommended decision: React frontend + deterministic JavaScript processing + static JSON.

The application can fetch the supplied JSON locally through its loader. Processing should finish before the presentation layer receives its normalized data.

A backend becomes appropriate later if FileSure needs authenticated users, multi-company filing ingestion, persistent review decisions, background processing or integrations with external filing sources.

1.3 Dependencies to keep minimal
Recommended:

react

react-dom

recharts

lucide-react

vitest

@testing-library/react

@testing-library/user-event

jsdom

Avoid adding:

Redux for a relatively small application.

A database for a fixed dataset.

Express or FastAPI without an actual server requirement.

An AI API to calculate financial figures.

A large UI framework when CSS is sufficient.

A complicated state-management library.

For financial arithmetic, use exact integer INR values for this supplied dataset where conversion produces whole rupees. Keep the original decimal source values untouched. If the application later accepts arbitrary financial inputs, introduce a decimal arithmetic library rather than relying on floating-point calculations for exact accounting operations.

2. High-level architecture diagram
This architecture separates source data, processing, financial analysis, quality analysis and presentation.

public/filings.json
JSON Loader
Valid JSON and root schema?
Input Error State
Raw Record Store
Record Identity Assignment
Schema and Date Validation
Normalization Engine
Normalized Filing Records
Duplicate Reconciliation
Revision Reconciliation
Timeline Event Builder
Canonical Record Selection
Financial Metrics Engine
Data Quality Detection
Company Intelligence Model
Data Quality Model
React Presentation Layer
Overview
Financial Performance
Company Timeline
Data Quality
Filing Details
Responsive User Interface
No
Yes
Architecture explanation
Component

Responsibility

JSON Loader

Retrieves the supplied dataset.

Raw Record Store

Retains every original filing occurrence.

Record Identity Assignment

Creates unique internal identities.

Validation

Checks structural and field-level correctness.

Normalization

Converts dates and financial units into consistent representations.

Duplicate Reconciliation

Identifies equivalent and conflicting filing occurrences.

Revision Reconciliation

Selects the correct filing version for financial reporting.

Financial Metrics Engine

Calculates revenue, profit, margins and growth.

Timeline Event Builder

Converts corporate filings into chronological events.

Data Quality Detection

Identifies and explains data-quality problems.

Company Intelligence Model

Combines verified outputs for the application.

Presentation Layer

Displays the results without independently recalculating them.

Critical architectural rule: React components must not independently normalize financial values, choose revisions or detect anomalies.

There should be one authoritative processing pipeline.

3. Complete data-processing pipeline
This is the most important part of the architecture.

The pipeline must be deterministic: the same input must always produce the same normalized records, reconciliation decisions, financial metrics and data-quality findings.

Stage 1 — Fetch the source JSON
Input: public/filings.json

Responsibilities:

Fetch the file.

Check the HTTP response.

Parse JSON.

Validate the root structure.

Extract company information.

Preserve the original filing array.

Expected root structure:

note

company

filings

The fictional-data disclaimer must also be retained and displayed in the application.

Output: Raw dataset.

Stage 2 — Assign internal record identities
Every filing occurrence needs a unique internal identity.

This is essential because the filing ID is not guaranteed to be unique.

Recommended identity:

Field

Example

recordKey

record-0008

sourceIndex

7

filingId

S1081

sourceOccurrence

2

The two S1081 occurrences must have separate internal identities even though their filing IDs are identical.

The recordKey should be generated from source position or another deterministic occurrence identity, not from a random UUID that changes on every load.

Stage 3 — Schema validation
Validate records without deleting them.

Validation categories:

Structural validation

Is each record an object?

Is id present?

Is form present?

Is filed parseable?

Is financial_year present, including explicit null?

Form-specific validation

Accounts: unit, revenue, profit.

Incorporation: directors and capital where supplied.

Annual return: shareholders where supplied.

Share allotment: shares and amount raised.

Loan filings: lender and amount.

Director events: name.

Unknown fields should be preserved.

Unknown filing types should be retained and reported, not discarded.

Output: Validated raw records plus validation findings.

Stage 4 — Date normalization
Support the date formats actually present:

ISO: YYYY-MM-DD

DD/MM/YYYY: DD/MM/YYYY

Each record should contain:

Field

Purpose

filedOriginal

Exact source string

filedNormalized

Canonical ISO date

filedTimestamp

Comparable timestamp

dateStatus

Valid, invalid or missing

For S1081, both dates normalize to 2019-10-29.

Do not use browser-dependent implicit date parsing.

Invalid dates should remain available in their original form but must not silently enter chronological calculations.

Stage 5 — Financial normalization
All financial values should be converted into a consistent base unit.

For this application, use INR.

Normalized INR
=
Original Amount
×
Unit Multiplier
Normalized INR=Original Amount×Unit Multiplier
Unit

Multiplier

rupees

1

lakhs

100,000

crores

10,000,000

Example:

S1204:

Revenue: 6.38 crores.

Normalized revenue: ₹63,800,000.

Profit: 0.54 crores.

Normalized profit: ₹5,400,000.

The normalized record must retain both original and converted values.

Example conceptual structure:

Property

Value

Original revenue

6.38

Original unit

crores

Normalized revenue

63,800,000

Normalized unit

INR

The same applies to profit.

Do not overwrite the original revenue, profit or unit fields.

Stage 6 — Duplicate reconciliation
Compare records using:

Filing ID.

Form.

Normalized filing date.

Financial year.

Relevant source values.

Other form-specific fields.

S1081 should be recognized as equivalent because its original date strings normalize to the same date and its financial information matches.

The records remain separate source occurrences, but only one canonical financial contribution is allowed.

Stage 7 — Revision reconciliation
This stage handles multiple Accounts filings for the same financial year.

For FY 2021–22:

S1166: Original filing.

S1171: Explicitly revised filing.

Selection rule:

Identify the financial-year group.

Find explicit revision markers.

Establish the revision relationship.

Select the explicitly revised version for the current financial series.

Preserve the previous version.

Generate a revision history.

Report the differences.

Do not use the latest filing date as a universal revision-selection rule. A later filing is not automatically a revision.

Stage 8 — Build the financial series
Group selected Accounts records by financial year.

The financial series must contain all relevant years, including missing periods.

Expected structure:

FY

Status

Selected record

2016–17

Reported

S1014

2017–18

Reported

S1042

2018–19

Reported

S1081

2019–20

Reported

S1129

2020–21

Missing

None

2021–22

Reported, revised

S1171

2022–23

Reported

S1204

2023–24

Reported

S1239

2024–25

Reported

S1266

This should be the single authoritative financial series.

Stage 9 — Calculate metrics
Calculate:

Revenue.

Profit.

Profit margin.

Revenue growth.

Absolute revenue movement.

Absolute profit movement.

Selected filing counts.

Revision differences.

All calculations must reference the selected normalized financial records.

Stage 10 — Build the company timeline
Create timeline events from the non-financial and financial filings.

Examples:

Company incorporation.

Share allotment.

Loan registration.

Loan repayment.

Director departure.

Director joining.

Annual returns.

Accounts filings.

Each timeline event must retain its source filing reference.

Stage 11 — Detect and classify data-quality issues
Combine validation, duplicate, revision, chronology and financial analysis findings.

Every issue must include evidence and an explanation.

Stage 12 — Produce the application-ready data model
The processing pipeline should produce one final object containing:

Company profile.

Source information.

Original records.

Normalized records.

Selected financial series.

Revision history.

Financial metrics.

Timeline events.

Data-quality issues.

Processing metadata.

The React presentation layer consumes this object.

It should not repeat the processing logic.

4. Proposed normalized data model
I recommend keeping the model conceptually divided into six entities.

4.1 Company
Represents the company being analyzed.

Field

Type

Example

name

string

Tarangini Packaging Private Limited

sourceNote

string

This company and every figure are made up.

sourceType

string

Fictional sample dataset

4.2 OriginalRecord
Represents an individual source occurrence.

Field

Type

Description

recordKey

string

Unique internal identity

sourceIndex

number

Original array position

filingId

string

Original filing ID

original

object

Original source fields

duplicateGroupId

string/null

Related duplicate group

revisionGroupId

string/null

Related revision group

validationStatus

string

Validation result

The original object should remain immutable during processing.

4.3 NormalizedRecord
Represents the normalized interpretation of a source record.

Field

Type

Description

recordKey

string

Links to original occurrence

filingId

string

Original filing ID

form

string

Filing category

filedOriginal

string

Source date

filedNormalized

string/null

Canonical date

financialYear

string/null

Reported financial year

normalizedAmounts

object

Converted INR values

normalizationStatus

string

Complete, partial or failed

Important: normalization must never replace source information.

4.4 FinancialRecord
Represents a selected or historical Accounts filing.

Field

Description

recordKey

Source occurrence identity

filingId

Filing reference

financialYear

Financial period

originalRevenue

Original reported amount

originalProfit

Original reported amount

originalUnit

Original unit

revenueINR

Normalized revenue

profitINR

Normalized profit

selectionStatus

Selected, superseded or duplicate

revisionGroupId

Revision relationship

4.5 TimelineEvent
Field

Description

eventId

Unique event identity

eventType

Incorporation, director change, etc.

title

Human-readable heading

description

Evidence-based summary

filedDate

Filing date

financialYear

Optional financial year

sourceRecordKeys

Supporting records

filingIds

Displayable filing references

An event must not imply an effective date if only a filing date is available.

4.6 Processing metadata
The output should include:

Dataset version or fingerprint.

Processing timestamp.

Number of source occurrences.

Number of unique filing IDs.

Number of normalized records.

Number of selected financial records.

Number of revisions.

Number of detected issues.

This helps explain what dataset produced the displayed result.

4.7 Final application data contract
The loader should expose a consistent top-level object.

Property

Contents

company

Company information

source

Original source metadata

originalRecords

All source occurrences

normalizedRecords

Normalized filing interpretations

financialRecords

Accounts records and selection status

financialSeries

One selected entry per financial year, including gaps

metrics

Calculated financial metrics

revisions

Revision history

timelineEvents

Chronological corporate events

issues

Data-quality findings

processingSummary

Processing counts and status

This contract is important because it allows frontend pages to be developed independently without duplicating business logic.

5. Reconciliation strategy
We need to be particularly careful about the difference between duplicate detection and revision detection.

5.1 Duplicate detection rules
Canonical selection
Scenario

Decision

Same ID, same normalized date and same relevant values

Equivalent duplicate

Same ID, same date but different financial values

Identifier collision; review

Same ID, different dates and different financial values

Conflicting records; review

Different IDs, same financial year and same values

Possible duplicate; review

Same ID with different date formatting only

Normalize and compare

S1081 handling:

Preserve both occurrences.

Link them to one duplicate group.

Mark one canonical occurrence for reporting.

Exclude the other from duplicate financial contribution.

Show the source occurrence count.

Canonical selection should be deterministic. For equivalent occurrences, the earliest source occurrence can be the canonical representative.

5.2 Revision detection rules
Revision detection should use explicit evidence.

For this dataset:

Attribute

S1166

S1171

FY

2021–22

2021–22

Filed

27 Oct 2022

15 Dec 2022

Revised marker

No

Yes

Revenue

402.9 lakhs

412.9 lakhs

Profit

31.5 lakhs

29.8 lakhs

Decision:

S1166: superseded.

S1171: selected.

Both: retained in source and revision history.

Revision changes:

Metric

Difference

Revenue

+₹10,00,000

Profit

-₹1,70,000

The revision itself is not evidence that the original filing was fraudulent or incorrect. It is evidence that a later filing explicitly replaced the earlier reported position.

5.3 Loan chronology handling
S1190 and S1102 should be linked as a potential relationship, not a confirmed loan lifecycle.

Issue:

Same lender.

Same amount.

Repayment filing date earlier than registration filing date.

Handling:

Preserve both.

Flag the chronology conflict.

Do not establish a definitive relationship.

Avoid calculating loan duration.

Avoid claiming that a specific loan was repaid before registration.

This is an example of a product demonstrating judgment instead of blindly connecting similar records.

6. Financial calculation specification
All calculations must use normalized financial values.

For the supplied dataset, use INR as the internal unit and millions of INR for convenient chart presentation.

6.1 Revenue
R
e
v
e
n
u
e
I
N
R
=
O
r
i
g
i
n
a
l
R
e
v
e
n
u
e
×
U
n
i
t
M
u
l
t
i
p
l
i
e
r
Revenue 
INR
​
 =OriginalRevenue×UnitMultiplier
6.2 Profit
P
r
o
f
i
t
I
N
R
=
O
r
i
g
i
n
a
l
P
r
o
f
i
t
×
U
n
i
t
M
u
l
t
i
p
l
i
e
r
Profit 
INR
​
 =OriginalProfit×UnitMultiplier
Profit may be negative.

6.3 Profit margin
P
r
o
f
i
t
M
a
r
g
i
n
=
P
r
o
f
i
t
I
N
R
R
e
v
e
n
u
e
I
N
R
×
100
ProfitMargin= 
Revenue 
INR
​
 
Profit 
INR
​
 
​
 ×100
Rules:

Revenue greater than zero: calculate.

Revenue equal to zero: return unavailable.

Revenue missing: return unavailable.

Profit missing: return unavailable.

Negative profit: calculate a negative margin.

Never substitute zero for missing values.

6.4 Revenue growth
R
e
v
e
n
u
e
G
r
o
w
t
h
=
R
e
v
e
n
u
e
c
u
r
r
e
n
t
−
R
e
v
e
n
u
e
p
r
e
v
i
o
u
s
R
e
v
e
n
u
e
p
r
e
v
i
o
u
s
×
100
RevenueGrowth= 
Revenue 
previous
​
 
Revenue 
current
​
 −Revenue 
previous
​
 
​
 ×100
Rules:

Both financial years must have selected, valid revenue.

They must be consecutive financial years.

Previous revenue must be greater than zero.

Missing years suppress growth calculation.

A zero previous revenue makes percentage growth undefined.

Negative revenue, if encountered in future datasets, requires an explicit review rule rather than ordinary growth interpretation.

6.5 Absolute movement
R
e
v
e
n
u
e
M
o
v
e
m
e
n
t
=
R
e
v
e
n
u
e
c
u
r
r
e
n
t
−
R
e
v
e
n
u
e
p
r
e
v
i
o
u
s
RevenueMovement=Revenue 
current
​
 −Revenue 
previous
​
 
P
r
o
f
i
t
M
o
v
e
m
e
n
t
=
P
r
o
f
i
t
c
u
r
r
e
n
t
−
P
r
o
f
i
t
p
r
e
v
i
o
u
s
ProfitMovement=Profit 
current
​
 −Profit 
previous
​
 
These should be available alongside percentages because a percentage alone can exaggerate small-base changes.

6.6 Revision differences
R
e
v
i
s
i
o
n
D
i
f
f
e
r
e
n
c
e
=
R
e
v
i
s
e
d
V
a
l
u
e
−
O
r
i
g
i
n
a
l
V
a
l
u
e
RevisionDifference=RevisedValue−OriginalValue
For S1171 versus S1166:

Revenue difference = ₹1,000,000.

Profit difference = -₹170,000.

6.7 Financial series edge cases
Situation

Expected output

Missing financial year

Explicit missing entry

Missing revenue

null

Zero revenue

0, margin unavailable

Negative profit

Negative value

Duplicate record

One financial contribution

Superseded record

Retained, not selected

Invalid unit

Unavailable normalized amount and issue

Invalid financial year

Excluded from year-based metrics, retained in source

Invalid number

No coercion to zero

6.8 Display precision
Internal values and displayed values should be separate.

Recommended:

Financial chart: ₹ millions, generally two decimal places.

KPI: appropriate precision based on magnitude.

Profit margin: two decimal places.

Growth: two decimal places.

Original filing values: original amount and unit.

For large growth percentages, show both the percentage and the absolute financial movement.

Do not round the values before computing percentages.

7. Data-quality issue model
The data-quality system should be a first-class part of the product, not a collection of warning messages added after financial calculations.

7.1 Classification versus severity
These two concepts must remain separate.

Classification tells users what kind of finding it is and how certain the finding is.

Classification

Meaning

Confirmed

The evidence establishes a data inconsistency or structural issue.

Review required

The value or relationship is unusual but cannot be established as incorrect.

Informational

A notable condition that is valid and should be understood.

Severity communicates its potential impact.

Severity

Meaning

Error

Prevents reliable processing of the affected record or calculation.

Warning

Could materially mislead a user if ignored.

Info

Useful context without a direct processing failure.

An issue can be confirmed but have a different severity depending on its impact.

For example, S1081's duplicate identity is confirmed. Its severity is warning because it can cause double-counting if reconciliation fails.

7.2 Proposed issue inventory
Issue

Classification

Severity

S1081 duplicate occurrence

Confirmed

Warning

S1171 revised filing

Confirmed

Info

FY 2020–21 missing

Confirmed

Warning

S1081 date-format difference

Confirmed

Info

S1190/S1102 chronology conflict

Review required

Warning

FY 2023–24 revenue decline

Review required

Warning

FY 2024–25 revenue increase

Review required

Warning

Negative reported profit

Informational

Info

Note that the two unusual financial movements should be separate findings with their own source records.

7.3 Issue data structure
Each issue should conceptually contain:

Field

Description

issueId

Stable unique identifier

type

Duplicate, revision, missing year, anomaly, etc.

classification

Confirmed, review required, informational

severity

Error, warning, info

title

Human-readable issue name

summary

Short explanation

evidence

Actual values and source fields

sourceRecordKeys

Internal source references

filingIds

Filing IDs

impact

Potential consequence

handlingDecision

What the application did

resolutionStatus

Open, handled, awaiting review

detectedBy

Rule or validation module

ruleVersion

Version of the detection rule

7.4 Example issue: unusual revenue movement
Unusually large revenue decline

Review required
Financial anomaly · S1204 → S1239

-98.60%
Revenue movement between FY 2022–23 and FY 2023–24.

Evidence

Previous revenue: ₹63.800m.

Current revenue: ₹0.891m.

Absolute movement: -₹62.909m.

Why flagged

The reported decrease is unusually large relative to the previous financial year.

Application handling

Retain both reported amounts.

Preserve their original units.

Include the figures in the financial series.

Mark the movement for human review.

Do not assume a unit error.

Do not automatically modify either amount.

This is an anomaly requiring investigation, not a confirmed incorrect filing.

7.5 Rule-based detection, not AI-generated financial corrections
For this assignment, use deterministic rules.

Examples:

Duplicate detection rules.

Explicit revision detection.

Date validation.

Financial-year gap detection.

Unit validation.

Large percentage movement thresholds.

Loan chronology comparisons.

AI can eventually help explain findings in natural language, but it should not decide which financial figures are correct.

A rule should produce the finding; the presentation layer should explain it.

8. Frontend and processing module structure
A separate backend is unnecessary. The application can have a clean separation between data processing and React presentation.

I recommend organizing it into these logical modules.

8.1 Data processing modules
Module

Responsibility

loadCompanyStory

Fetch and validate the source JSON.

validateDataset

Validate root and record structure.

assignRecordIdentity

Generate unique occurrence keys.

normalizeDates

Parse supported date formats.

normalizeFinancials

Convert financial units.

reconcileDuplicates

Identify duplicate records.

reconcileRevisions

Identify and select revised Accounts filings.

buildFinancialSeries

Produce one selected entry per financial year.

calculateMetrics

Calculate financial metrics.

detectIssues

Generate quality findings.

buildTimeline

Generate corporate events.

buildCompanyStory

Assemble the final application model.

8.2 Frontend page modules
The product should have five primary areas.

Overview

Company identity, reporting coverage, headline financial indicators, notable events and data-quality summary.
Financial Performance

Revenue and profit trends, margins, annual comparisons and revision-aware financial data.
Company Timeline

Incorporation, capital activity, loans, director changes, annual returns and Accounts filings.
Data Quality

Issue classification, evidence, handling decisions, revision history and review-required findings.
Filing Records

Searchable source filings with original values, dates, normalized values and selection status.
8.3 Shared components
Company header.

Navigation.

Financial KPI card.

Revenue/profit chart.

Financial-year selector.

Timeline event.

Filing reference.

Data-quality issue card.

Revision comparison.

Empty state.

Loading state.

Error state.

Mobile navigation.

The shared components should receive processed data through props.

8.4 Separation of responsibilities
Layer

Allowed responsibility

Not allowed

Loader

Fetch source data

Calculate financial growth

Processing modules

Normalize and reconcile

Design UI

Metrics module

Financial calculations

Modify original records

Issue engine

Detect and classify issues

Silently correct values

React pages

Display information

Recalculate financial values

Shared components

Format and render

Independently infer data quality

9. Error-handling and resilience strategy
We should design for four distinct input conditions.

9.1 Empty input
Examples:

Empty JSON file.

Missing filings array.

Valid empty filings: [].

Expected behaviour:

Do not crash.

Explain that no filing records are available.

Do not show misleading zero-valued financial KPIs.

Provide an appropriate empty state.

A valid empty dataset is not the same as malformed JSON.

9.2 Malformed input
Examples:

Invalid JSON syntax.

Unexpected root type.

Missing company name.

Missing filings array.

Invalid record types.

Expected behaviour:

Display a clear error.

Identify the relevant validation problem.

Avoid constructing a misleading company story.

Log useful debugging information without exposing unnecessary technical details to ordinary users.

9.3 Unexpected or partially invalid records
Examples:

Unknown filing form.

Missing financial unit.

Invalid date.

Revenue supplied as a string.

Unexpected additional fields.

Recommended approach:

Use record-level validation.

A malformed financial record should not invalidate unrelated valid records, provided the dataset root is valid and the application clearly identifies partial processing.

For example, an invalid Accounts filing should not prevent valid incorporation and director filings from appearing.

The product must disclose that its financial series is incomplete.

9.4 Very large input
Even though the supplied dataset is small, the assignment explicitly evaluates long-input behaviour.

Recommended measures:

Avoid unnecessary repeated array traversals.

Build lookup maps for filing IDs and record keys.

Calculate metrics once during processing.

Avoid calculating inside React render functions.

Use pagination or incremental rendering for long filing tables.

Keep timeline event rendering efficient.

Avoid rendering thousands of individual elements simultaneously.

Do not introduce a database or worker infrastructure prematurely.

If future dataset sizes justify it, a Web Worker can move expensive processing off the browser's main thread.

9.5 Processing states
The application should support:

State

User-facing behaviour

Loading

Clear loading indicator

Success

Full company intelligence

Success with warnings

Show results and processing limitations

Empty

Explain no filings are available

Invalid dataset

Explain why processing failed

Partial

Show usable sections with limitations

Unexpected error

Friendly failure message

A key distinction: processing errors should not be confused with financial warnings.

An unusual revenue movement does not mean the entire application failed.

10. Testing strategy
Testing should be built alongside the data-processing pipeline, not postponed until the end.

I recommend four levels.

10.1 Unit tests
Test individual processing functions.

Module

Important tests

Date normalization

ISO and DD/MM/YYYY

Financial normalization

Rupees, lakhs and crores

Record identity

Duplicate filing IDs

Duplicate reconciliation

S1081

Revision reconciliation

S1166 and S1171

Financial series

Missing FY 2020–21

Metrics

Margins, growth and negative profit

Issue detection

Financial anomalies and chronology

Timeline

Event creation and sorting

10.2 Integration tests
Test the complete pipeline:

JSON → Validation → Normalization → Reconciliation → Metrics → Issues → Final model

Verify:

The correct number of original records is preserved.

Duplicate records do not inflate the financial series.

The revised filing is selected.

Missing years remain missing.

Issues contain valid source references.

Every financial result can be traced to its source.

10.3 UI tests
Test that:

Overview shows the correct company name.

Financial KPIs use the supplied metrics.

Charts contain missing-year gaps.

Negative profits are displayed correctly.

Revision information is visible.

Data-quality findings explain their handling.

Filing references show the correct original values.

Empty and error states are usable.

Mobile navigation works.

10.4 Regression and edge-case tests
Create small synthetic test fixtures in addition to the original dataset.

Examples:

Two identical records with different IDs.

Same ID with conflicting financial information.

Explicit revised filing.

Multiple revision markers.

Zero revenue.

Negative profit.

Unsupported currency unit.

Invalid calendar date.

Missing financial year.

Empty dataset.

Thousands of filing records.

Unknown filing form.

These fixtures test whether the application behaves correctly beyond the particular supplied example.

10.5 Independent expected values
These values should become our reference test expectations. They must be calculated independently of the application logic.

INR millions unless otherwise specified.

Test

Expected value

Original occurrences

19

Unique filing IDs

18

Accounts occurrences

10

Canonical financial records

8

Financial years represented

9

Missing financial years

1

S1081 normalized revenue

21.47

S1081 normalized profit

1.82

S1171 selected revenue

41.29

S1171 selected profit

2.98

S1171 revenue revision

+1.00

S1171 profit revision

-0.17

FY 2016–17 margin

-16.85%

FY 2024–25 margin

9.10%

FY 2022–23 to 2023–24 revenue growth

-98.60%

FY 2023–24 to 2024–25 revenue growth

+12,521.77%

Important test invariant: The sum of financial contributions must include each selected financial year exactly once. The original record count must remain 19 even though the selected financial series contains only eight records.

10.6 Independent verification evidence
For a particularly strong submission, document:

Expected values.

Actual application values.

Pass/fail result.

Relevant source filing IDs.

Test name.

Any explanation for a failed test.

This is a stronger demonstration of engineering discipline than simply saying that all tests passed.

11. Recommended implementation order
The implementation should prioritize correctness first, then the experience built on top of it.

I recommend the following sequence.

Phase 1 — Requirements and dataset investigation

Completed
Assignment requirements.

Dataset inspection.

Data-quality findings.

Financial integrity rules.

Phase 2 — Technical architecture

Specification prepared
Technology selection.

Architecture.

Data models.

Processing rules.

Testing strategy.

Phase 3 — Data engineering and normalization

Core priority
JSON loader.

Record identity.

Schema validation.

Date normalization.

Financial normalization.

Duplicate reconciliation.

Revision reconciliation.

Financial series.

Timeline events.

Data-quality issues.

Exit criterion: The complete dataset produces independently verified results.

Phase 4 — Application shell and overview

Navigation.

Company identity.

Summary metrics.

Company overview.

Loading and error states.

Phase 5 — Financial performance

Revenue chart.

Profit chart.

Financial KPIs.

Missing-year handling.

Revision comparisons.

Source references.

Phase 6 — Data quality

Issue summary.

Issue classifications.

Evidence.

Handling decisions.

Revision history.

Review-required findings.

Phase 7 — Company timeline and filing records

Corporate events.

Filing details.

Search and filtering.

Original and normalized values.

Phase 8 — Design refinement and responsive testing

Typography.

Spacing.

Visual hierarchy.

Mobile experience.

Empty, loading and error states.

Accessibility.

Phase 9 — Final verification and deployment

Automated tests.

Independent calculations.

Production build.

Vercel deployment.

README.

AI assistance disclosure.

Final submission review.

The key dependency is that Phases 4–7 should consume the authoritative output of Phase 3. They should never develop separate financial calculation or anomaly-detection logic.

12. Proposed folder structure
This is the recommended logical structure for the project. It should accommodate the existing React/Vite implementation rather than require unnecessary rebuilding.

filesure-company-story/
│
├── public/
│   └── filings.json
│
├── src/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── PageHeader.jsx
│   │   │
│   │   ├── common/
│   │   │   ├── LoadingState.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorState.jsx
│   │   │   └── FilingReference.jsx
│   │   │
│   │   ├── financial/
│   │   │   ├── FinancialKpiCard.jsx
│   │   │   ├── RevenueChart.jsx
│   │   │   ├── ProfitChart.jsx
│   │   │   └── FinancialTable.jsx
│   │   │
│   │   ├── timeline/
│   │   │   ├── TimelineEvent.jsx
│   │   │   └── TimelineList.jsx
│   │   │
│   │   └── quality/
│   │       ├── IssueSummaryCards.jsx
│   │       ├── QualityIssueCard.jsx
│   │       ├── IssueFilters.jsx
│   │       └── RevisionComparison.jsx
│   │
│   ├── pages/
│   │   ├── OverviewPage.jsx
│   │   ├── FinancialPerformancePage.jsx
│   │   ├── CompanyTimelinePage.jsx
│   │   ├── DataQualityPage.jsx
│   │   └── FilingRecordsPage.jsx
│   │
│   ├── services/
│   │   └── loadCompanyStory.js
│   │
│   ├── processing/
│   │   ├── validateDataset.js
│   │   ├── assignRecordIdentity.js
│   │   ├── normalizeDates.js
│   │   ├── normalizeFinancials.js
│   │   ├── reconcileDuplicates.js
│   │   ├── reconcileRevisions.js
│   │   ├── buildFinancialSeries.js
│   │   ├── calculateMetrics.js
│   │   ├── detectIssues.js
│   │   ├── buildTimeline.js
│   │   └── buildCompanyStory.js
│   │
│   ├── utils/
│   │   ├── formatCurrency.js
│   │   ├── formatPercentage.js
│   │   └── financialConstants.js
│   │
│   ├── tests/
│   │   ├── fixtures/
│   │   │   ├── duplicateRecords.json
│   │   │   ├── revisedAccounts.json
│   │   │   └── invalidRecords.json
│   │   │
│   │   ├── normalization.test.js
│   │   ├── reconciliation.test.js
│   │   ├── metrics.test.js
│   │   ├── issues.test.js
│   │   ├── timeline.test.js
│   │   └── integration.test.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── ai-chats/
│   └── development-notes.md
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── .gitignore
Important folder decisions
public/filings.json: Preserve the original supplied dataset.

services/: Responsible for loading the dataset.

processing/: Contains all data engineering and business logic.

pages/: Contains complete application sections.

components/: Contains reusable presentation components.

utils/: Contains formatting helpers, not financial reconciliation logic.

tests/: Contains automated verification.

ai-chats/: Documents AI-assisted development and independent review.

The processing modules should be independently testable without rendering React.

13. Architecture decisions — final record
These are the decisions I recommend treating as our project architecture baseline.

Decision

Recommendation

Frontend

React + Vite

Language

JavaScript

Backend

Not required

Database

Not required

Source of truth

Original supplied JSON

Internal record identity

Unique per source occurrence

Financial base unit

INR

Display unit

INR millions, with original units accessible

Duplicate handling

Preserve all, select one canonical occurrence

Revision handling

Explicit revision marker takes precedence

Missing years

Explicit null entries

Financial calculations

Centralized deterministic module

Anomaly detection

Rule-based and explainable

UI data source

Processed application model

Testing

Vitest + React Testing Library

Deployment

Vercel

Version control

GitHub

14. What we should deliberately leave out
To keep the project focused and credible, I would not introduce:

AI-generated financial corrections.

Automated credit scoring.

Predictive financial forecasting.

Investor recommendations.

Complex user authentication.

Multi-tenant architecture.

A database.

Background job infrastructure.

Real-time filing ingestion.

External financial data integrations.

Unverified legal conclusions.

These features might be relevant to a larger FileSure product, but they do not help us demonstrate the core assignment requirements.

15. Phase 2 completion criteria
Before considering the architecture approved, we should agree on these five fundamentals:

1. One authoritative processing pipeline

No financial calculations duplicated across frontend components.

2. Immutable original records

Every source occurrence remains traceable.

3. Explicit reconciliation

Duplicates and revisions are different operations.

4. Explainable data quality

Every issue has evidence, classification and handling.

5. Independently verified calculations

The application must agree with independently calculated reference values.

My recommendation for the next phase: Proceed to Phase 3 — Data Engineering and Normalization.

We should implement the loader, source preservation, validation, normalization, duplicate reconciliation, revision selection, financial calculations and issue detection first. Before moving to the visual pages, we should be able to run the entire pipeline and inspect its output independently.

That gives us a trustworthy foundation for everything else.

The guiding principle for the finished product remains:

Every number should be explainable. Every warning should have evidence. Every source record should remain traceable.





