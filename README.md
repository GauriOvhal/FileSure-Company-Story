# FileSure — Company Filing Intelligence

FileSure turns a fictional Indian company's filing JSON into a readable company story. The company and every filing shown here are made up. The dashboard brings together company overview details, annual financial performance, a filing timeline, data-quality observations, and a searchable filing explorer.

The project is built with React, Vite, JavaScript, plain CSS, Recharts, and Lucide React. It does not use TypeScript or Tailwind CSS.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

Other project commands:

```bash
npm test
npm run lint
npm run build
npm run preview
```

`npm run build` creates the production site in `dist/`. `npm run preview` serves that build locally.

## Dashboard features

- **Company header and overview:** Uses the company name, incorporation filing, initial capital, total and unique filing counts, and latest Accounts year available in the JSON. The headline summarizes calculated revenue growth, latest revenue and profit, and years with losses.
- **Financial story:** Uses the existing `calculateFinancialSeries()` utility and Recharts to display revenue and profit in lakhs. Profit and loss are visually distinct. A missing financial year is shown as missing, not as zero.
- **Filing timeline:** Groups every event by the financial year of its filing date (April–March) and describes known filing types. Duplicate events and original/revised Accounts filings remain identifiable.
- **Data quality:** Uses `detectIssues()` to show validation errors, review warnings, and informational items with explanations and affected filing IDs.
- **Filing explorer:** Collapsed by default; searches by filing ID or type, filters by type, and sorts by filing date when opened. It displays the original records, including duplicates and revisions.
- **Upload a filings JSON:** Select a local JSON file to analyze in the browser. The dashboard gives specific messages for empty or invalid files and missing required fields, and clearly reports when there are no Accounts filings. Use **Use sample data** to return to the included example.
- **Download:** The “Download filings JSON” button downloads the original JSON response, not a normalized or deduplicated representation.
- **Responsive layout:** The dashboard adapts across desktop, tablet, and mobile widths, including long company names and large filing lists.

## Data handling and interpretation

The source file is [`public/filings.json`](./public/filings.json). It is fetched from `/filings.json` at runtime and is not modified by the dashboard.

- Uploaded JSON is read and processed in the browser. It is not sent to a server. Required fields are a non-empty `company` name and a `filings` array; an empty `filings` array is valid.
- The original text of either the sample or uploaded JSON is kept for the download button. Normalized and display-corrected data is not substituted into the download.
- A file with no Accounts filings still displays company information and other filings, with a clear message in the financial section.
- Monetary values from Accounts filings are normalized to INR internally using the filing's declared unit (`rupees`, `lakhs`, or `crores`). Financial displays use lakhs.
- An exact duplicate is identified after supported filing dates are normalized. The original source records remain unchanged; the unique-record count treats an exact match as one filing and keeps a mapping back to every source entry.
- An explicitly revised Accounts filing is preferred as that financial year's primary record. Earlier filings remain in history.
- A separate display-only unit interpretation is considered for a `lakhs` Accounts year only when its revenue is at least 10 times below both immediately adjacent financial years and interpreting it as `crores` places it between their revenues. The dashboard labels the result **Corrected by us**, shows the filed values and reason, and leaves the source records and download unchanged.
- Financial year-over-year changes are calculated only for consecutive years. Percent changes are omitted when the earlier value is zero or negative.
- FY 2020–21 has no Accounts filing in the supplied dataset. No zero-value record is created for it.
- Revenue movements by a factor of 10 or more between consecutive available financial years are flagged for review; the one display-only unit correction is described above.
- Accounts are flagged as late when the first filing for a year is two or more months after the usual (median) filing month. Revisions are ignored. This is a timing pattern, not a compliance finding.
- Years with Accounts but no Annual Return are listed as "not found in this data", not as never filed.
- The loan observation describes a filing-date chronology inconsistency only. Filing dates alone do not establish when the underlying loan was repaid.
- No company registration number, status, address, industry, or other facts absent from the source are inferred.

## Project structure

```text
src/
├── App.jsx
├── App.css
├── index.css
├── main.jsx
├── components/
│   ├── CompanyHeader.jsx
│   ├── CompanyTimeline.jsx
│   ├── DataQualityPanel.jsx
│   ├── FileUploadControl.jsx
│   ├── FilingExplorer.jsx
│   ├── FinancialSection.jsx
│   └── OverviewCards.jsx
├── data/
│   ├── applyRevenueUnitCorrections.js
│   ├── applyRevenueUnitCorrections.test.js
│   ├── loadFilings.js
│   ├── parseFilings.js
│   ├── parseFilings.test.js
│   └── prepareDashboardData.js
└── utils/
    ├── normalizeData.js
    ├── detectIssues.js
    ├── financialCalculations.js
    ├── filingPresentation.js
    └── dataFoundation.test.js
public/
└── filings.json
```

### Responsibilities

- `App.jsx` coordinates loading, error/retry states, utility-derived data, and section components.
- `src/data/loadFilings.js` fetches the sample JSON, while `src/data/parseFilings.js` validates sample and uploaded content and detects whether Accounts filings are present.
- `src/components/FileUploadControl.jsx` provides the browser-only upload input; the original JSON text remains available for download.
- `src/data/applyRevenueUnitCorrections.js` applies the strictly gated display-only unit interpretation to analysis copies, then recalculates through the existing financial utility.
- `src/data/prepareDashboardData.js` combines the existing data utilities into component-ready data, including timeline entries for duplicate records.
- `src/utils/normalizeData.js`, `detectIssues.js`, and `financialCalculations.js` provide normalization, issue detection, and financial series calculations.
- `src/utils/filingPresentation.js` formats values and generates human-readable filing details for display.
- `src/components/` contains the reusable dashboard sections and filing explorer.
- `src/App.css` and `src/index.css` provide the plain CSS layout, responsive behavior, and visual design.
- `src/utils/dataFoundation.test.js` tests the data foundation against the supplied JSON and representative edge cases.

## Implementation walkthrough

1. **Inspect the source before building UI.** Read the complete JSON and identified its record types, units, duplicate ID, revision, missing year, filing date formats, loan filing-date chronology, and large financial movements.
2. **Build a data foundation.** Keep raw records and order intact, normalize supported dates and monetary units alongside the originals, identify exact duplicates and conflicting IDs separately, and select revised Accounts filings as primary without deleting history.
3. **Make issues explicit.** Return structured issue categories with explanations and affected filing IDs. Treat unusual movements as warnings, not corrections or proof of error.
4. **Apply a separate guarded interpretation.** After calculating the original financial series, a standalone step checks the adjacent-year conditions. If they all match, it creates analysis-only copies with the alternative declared unit and recalculates the series through the existing financial utility. Original filing objects are left unchanged for history and download.
5. **Prepare dashboard data through the existing utilities.** The app calls the normalization, issue-detection, and financial-calculation modules instead of reimplementing those rules in UI components.
6. **Build the story from reusable sections.** Add overview metrics, a financial chart, an April–March filing-year timeline, a data-quality panel, and an original-record explorer. Keep formatting helpers separate from analysis logic.
7. **Validate the application.** Run the unit tests, lint, and production build. Check the browser for the filing counts, duplicate visibility, timeline groups, filtering, sorting, upload validation, and narrow-screen layout.

## Validation status

The test suite covers the supplied dataset, upload validation (empty/invalid JSON, missing fields, no Accounts filings, long company names, and hundreds of records), the guarded unit interpretation, and data-foundation edge cases.

Commands last run successfully:

- `npm test` — 33 passed, 0 failed
- `npm run lint` — passed
- `npm run build` — passed
