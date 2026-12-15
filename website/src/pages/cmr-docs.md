%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
HOW TO USE THIS DRAFT

- Each page starts with a line: %%%% FILE: <path> %%%%
  Copy everything below that line (up to the next FILE line) into that path.
- Paths assume a Nextra 3 "pages" folder with the docs under pages/cmr/.
- Placeholders to replace before publishing:
  CMR_URL the public address of the Registry, e.g. https://carrot.ac.uk/registry
  CONTACT_EMAIL the Registry's contact / takedown email address
  API_URL the base address of the Carrot API (only if you keep the API callout)
- Delete this block.
  %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

%%%% FILE: pages/cmr/\_meta.js %%%%
export default {
index: 'About the Registry',
'why-share': 'Why share your mappings',
'sssom-explained': 'SSSOM in five minutes',
'is-it-safe': 'Is it safe to share?',
upload: 'Uploading mappings',
'carrot-mapper': 'Publishing from Carrot Mapper',
'find-and-reuse': 'Finding and reusing mappings',
rules: 'Rules and checks',
faq: 'FAQ',
glossary: 'Glossary',
help: 'Get help and report issues'
}

%%%% FILE: pages/cmr/upload/\_meta.js %%%%
export default {
'what-can-be-uploaded': 'What can be uploaded',
'minimum-file': 'The minimum file',
'from-csv': 'Turning a CSV into SSSOM',
'how-to-upload': 'How to upload',
'what-happens-next': 'What happens after you upload',
'new-versions': 'Updating your mappings'
}

%%%% FILE: pages/cmr/index.mdx %%%%
import { Callout } from 'nextra/components'

# Carrot Mapping Registry

The **Carrot Mapping Registry (CMR)** is a free, public library of **mappings**: records that say "this code in my data means the same as that code in a standard vocabulary".

For example, a Trusted Research Environment (TRE) might hold a local lab test code `HB01`. Someone has already worked out that `HB01` means the OMOP concept `3000963` (_Hemoglobin [Mass/volume] in Blood_). That small piece of knowledge took time to produce. The Registry is where it can be shared, so the next team doesn't have to work it out again.

## What you can do with the Registry

- **Search** for mappings other teams have published, by code, label or vocabulary. No login needed.
- **Download** any published set of mappings as a file you can use in your own pipeline.
- **Publish** your own mappings, either by uploading a file or directly from Carrot Mapper.
- **Get credit** for your work: every set shows who made it, which version it is, and the licence it is shared under.

## Who it is for

- **TREs and Secure Data Environments (SDEs)** converting data into the OMOP Common Data Model from a source code/term list.
- **Data engineers and data managers** who build and maintain code lists and mapping tables.
- **Researchers and clinical coders** who want to check how others have mapped a code or a source term.
- **Anyone** who has a spreadsheet of "our code → standard code" and is willing to share it.

## How it works, in one minute

1. You prepare a file of mappings. It is a normal table (one mapping per row) with a few short lines of information at the top. The format is called **SSSOM**. If you have a CSV, you are most of the way there; see [Turning a CSV into SSSOM](/cmr/upload/from-csv).
2. You upload it to the Registry. The Registry checks it and tells you clearly if anything needs fixing.
3. Once published, your mappings are public, searchable and downloadable, with your name and version attached.

<Callout type="info">
**New to SSSOM?** Don't worry. The minimum file needs only **4 columns** and **4 lines** of information at the top. Read [SSSOM in five minutes](/cmr/sssom-explained), then [The minimum file](/cmr/upload/minimum-file).
</Callout>

## Who runs it

The Registry is part of [Carrot](https://github.com/Health-Informatics-UoN/carrot-mapper), an open-source toolkit for mapping health data to OMOP, developed by the Health Informatics team at the University of Nottingham. It is free to search and free to publish to.

## Where to start

| I want to…                         | Go to                                                                                         |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| Understand why I should share      | [Why share your mappings](/cmr/why-share)                                                     |
| Check it is safe to share          | [Is it safe to share?](/cmr/is-it-safe)                                                       |
| Upload my mappings today           | [The minimum file](/cmr/upload/minimum-file), then [How to upload](/cmr/upload/how-to-upload) |
| Convert a CSV or spreadsheet       | [Turning a CSV into SSSOM](/cmr/upload/from-csv)                                              |
| Find mappings to reuse             | [Finding and reusing mappings](/cmr/find-and-reuse)                                           |
| Ask a question or report a problem | [Get help](/cmr/help)                                                                         |

%%%% FILE: pages/cmr/why-share.mdx %%%%
import { Callout } from 'nextra/components'

# Why share your mappings

Mapping local codes to standard vocabularies is slow, skilled work. Across the UK, many TREs and SDEs are mapping the same kinds of data (lab tests, diagnoses, medications) to the same standards, often from scratch. Sharing that work is one of the simplest ways to save everyone time.

## Save time, for you and for others

- **Don't start from zero.** Before mapping a new dataset, search the Registry. Someone may already have mapped the same codes.
- **Reuse your own work.** A mapping you publish today can be pulled straight into your next project, or by another team in your organisation.
- **Fewer repeated questions.** When a colleague asks "how did we map X?", you can send a link instead of digging through old spreadsheets.

## Better, more consistent mappings

- **Compare before you commit.** See how other teams mapped the same code. If three TREs agree, you can be more confident. If they disagree, that's worth knowing too.
- **Consistency across studies.** Research that pulls data from several TREs works best when the same source code is mapped the same way everywhere.
- **Transparency.** Each mapping records _how_ it was made (for example, by a person reviewing it, or by automatic text matching), so others can judge how much to rely on it.

## Credit and recognition

- **Your name on your work.** Each mapping set shows its creators. If you add your [ORCID iD](https://orcid.org), your work is linked to your research profile.
- **Something citable.** Every mapping set has a permanent ID and a version number, so it can be referenced in papers, reports, data management plans and funding applications.
- **Visible contribution.** Published mapping sets are evidence of your team's contribution to shared infrastructure, which funders and partners increasingly look for.

{/_ TODO: if DOIs (e.g. via Zenodo) are added, describe them here. _/}

## It follows the FAIR principles

FAIR is a widely used set of principles for sharing research outputs. Publishing to the Registry makes your mappings FAIR without extra work:

| Principle         | What it means                          | How the Registry does it                                                                   |
| ----------------- | -------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Findable**      | People can discover it                 | Every set is listed and every mapping is searchable by code and label                      |
| **Accessible**    | People can get it                      | Anyone can view and download published sets, no login needed                               |
| **Interoperable** | Machines and other tools can use it    | Files use SSSOM, an open community standard, with standard identifiers                     |
| **Reusable**      | People know if and how they can use it | Every set has a clear open licence, a version, its creators, and how each mapping was made |

## Why SSSOM?

We chose **SSSOM** (Simple Standard for Sharing Ontological Mappings) because:

- **It is just a table.** An SSSOM file is a tab-separated file you can open in Excel, Google Sheets or any text editor. No special software is needed.
- **It is an open community standard**, maintained by the [Mapping Commons](https://mapping-commons.github.io/sssom/) community and used widely in biomedical data and ontology projects. You are not locked in to Carrot.
- **It keeps the context a plain CSV loses:** who made the mapping, how it was made, how close the match is, and under what licence it can be reused.
- **It is easy to start small.** Only a few fields are required. You can add more detail later, if you want to.

<Callout type="info">
A plain CSV of "our code, standard code" is useful inside your team. But once it leaves your team, nobody knows what the codes refer to, who made it, or whether they're allowed to reuse it. SSSOM adds exactly that missing information, and very little else.
</Callout>

%%%% FILE: pages/cmr/sssom-explained.mdx %%%%
import { Callout } from 'nextra/components'

# SSSOM in five minutes

You don't need to read the SSSOM specification to use the Registry. This page explains everything you need.

## An SSSOM file is a table with a short note on top

Think of it as two parts:

1. **The note on top (the "metadata").** A few lines, each starting with `#`, that describe the whole file: what it is called, which version it is, and the licence.
2. **The table.** One row per mapping, with columns separated by tabs.

```text
# mapping_set_title: My TRE lab test codes to OMOP     ← the note on top
# mapping_set_version: "1.0.0"
# ...
subject_id    predicate_id      object_id      mapping_justification   ← the table
mytre:HB01    skos:exactMatch   OMOP:3000963   semapv:ManualMappingCuration
```

That is all. The rest of this page explains the words used.

## A mapping is a sentence

Every row is a simple sentence: **this** (subject) **means the same as** (predicate) **that** (object), **and here is how we know** (justification).

| Part          | Column                  | Plain meaning                     | Example                                             |
| ------------- | ----------------------- | --------------------------------- | --------------------------------------------------- |
| Subject       | `subject_id`            | Your code, the thing being mapped | `mytre:HB01`                                        |
| Predicate     | `predicate_id`          | How the two codes relate          | `skos:exactMatch` ("means exactly the same as")     |
| Object        | `object_id`             | The code you mapped it to         | `OMOP:3000963`                                      |
| Justification | `mapping_justification` | How the mapping was made          | `semapv:ManualMappingCuration` ("a person decided") |

## Codes are written as `prefix:code`

Each code is written with a short **prefix** in front, followed by a colon, for example `OMOP:3000963` or `mytre:HB01`.

The prefix tells people _which code list_ the code comes from. On its own, `3000963` could mean anything. `OMOP:3000963` clearly means OMOP concept 3000963.

You declare what each prefix stands for once, at the top of the file, in a short list called the `curie_map`:

```yaml
# curie_map:
#   OMOP: https://athena.ohdsi.org/search-terms/terms/
#   mytre: https://example.org/my-tre/codes/
```

Each prefix points to a web address that the code can be added to. For OMOP, `OMOP:3000963` becomes `https://athena.ohdsi.org/search-terms/terms/3000963`, which is that concept's page in Athena.

<Callout type="info">
**Your own local codes don't need a real web page.** Pick a short prefix (for example your TRE's name) and a web address you control, such as your organisation's website followed by a path. It acts as a unique label for your code list. It doesn't have to open anything.
</Callout>

## Choosing a predicate

The predicate says how close the match is. Most people only need these five:

| Predicate           | Use it when                                                           |
| ------------------- | --------------------------------------------------------------------- |
| `skos:exactMatch`   | The two codes mean the same thing and can be used interchangeably     |
| `skos:closeMatch`   | They are close enough to swap in most cases, but not exactly the same |
| `skos:broadMatch`   | The standard code is **broader** than yours (yours is more specific)  |
| `skos:narrowMatch`  | The standard code is **narrower** than yours (yours is more general)  |
| `skos:relatedMatch` | They are related, but neither is a substitute for the other           |

If you're not sure, `skos:exactMatch` is what most "source code → OMOP concept" tables mean. The full list is in [Rules and checks](/cmr/rules#predicates).

## Choosing a justification

The justification says how the mapping was made. Be honest: it helps others decide how much to trust it.

| Justification                  | Use it when                                               |
| ------------------------------ | --------------------------------------------------------- |
| `semapv:ManualMappingCuration` | A person chose or checked the mapping                     |
| `semapv:LexicalMatching`       | It was matched automatically by comparing names or labels |
| `semapv:MappingReview`         | An existing mapping was reviewed and confirmed by someone |
| `semapv:UnspecifiedMatching`   | You don't know how it was made                            |

The full list is in [Rules and checks](/cmr/rules#justifications).

## What about all the other SSSOM fields?

SSSOM has many optional fields (confidence scores, authors, dates, comments and more). They are all **optional**. Add them if you have the information; leave them out if you don't. The Registry stores any extra columns you include, even ones it doesn't recognise. See [Recommended extras](/cmr/upload/minimum-file#recommended-extras).

%%%% FILE: pages/cmr/is-it-safe.mdx %%%%
import { Callout } from 'nextra/components'

# Is it safe to share?

This page is written for TRE and SDE teams, and for the information governance colleagues they may need to check with.

## Mappings are not patient data

A mapping says "code A means the same as code B". It describes **code lists**, not people. A typical mapping file contains:

- codes and their labels (for example `HB01`, "Haemoglobin")
- the standard codes they map to
- how and when the mapping was made, and by whom

It should **never** contain patient records, values, counts, free text from records, or anything that could identify a person.

<Callout type="warning">
**Before uploading, check that your file contains no personal data.** Watch out for:
- labels or comments copied from free-text fields that might include names, dates or locations of individuals
- very rare local codes whose label alone could point to an individual
- counts or frequencies (these are not needed and should not be included)
</Callout>

## Licensed vocabularies

Some vocabularies have licence terms of their own (for example CPT4, or some SNOMED CT content). By publishing you confirm you have the right to share any codes and labels in your file. If you're unsure, you can usually leave out the **labels** of the licensed codes and keep only the codes.

## What publishing means

- **Public.** A published version can be seen and downloaded by anyone, without logging in.
- **Open licence.** Mappings are shared under an open public-domain licence (currently CC0 1.0 or PDDL 1.0), so anyone may reuse them for any purpose.
- **Permanent.** A published version cannot be edited or deleted. To fix something, publish a new version. You can **withdraw** a version: it is then hidden from listings and search, but people who already downloaded it keep their copy.
- **No accuracy guarantee.** The Registry checks that a file is well formed. It does **not** check whether each mapping is clinically correct.
- **You keep ownership.** Publishing does not transfer ownership of your work.

The full terms are on the Registry Terms page (`CMR_URL/terms`). You accept them each time you publish.

## Not ready to go public?

Upload as a **draft**. A draft goes through all the same checks but is visible only to you (and Registry administrators). You can publish it later, when you're ready. See [What happens after you upload](/cmr/upload/what-happens-next#draft-or-published).

## Something published that shouldn't be?

If you find personal data, restricted content, or anything that infringes your rights, contact us at `CONTACT_EMAIL`. We will review it and may withdraw it.

%%%% FILE: pages/cmr/upload/what-can-be-uploaded.mdx %%%%
import { Callout } from 'nextra/components'

# What can be uploaded

## In short

You can upload **one file per mapping set**, in **SSSOM format** (a tab-separated table with a short metadata note on top), where **each row links one code to another code**.

## What kinds of mappings?

Any mapping between two coded concepts, for example:

- local lab, diagnosis, procedure or medication codes → OMOP concepts
- one standard to another (for example Read codes → SNOMED CT, ICD-10 → OMOP)
- local data dictionary fields or values → standard concepts
- mappings between two local code lists

The target does **not** have to be OMOP. Any code list works, as long as each code is written as `prefix:code` and the prefix is declared at the top of the file.

## What is not accepted

| Not accepted                                                         | Why                                                                                                                                                    |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A row with only text on one side, for example `HB01 → "Haemoglobin"` | Both sides must be codes so that mappings can be linked and searched. (SSSOM calls these "literal mappings".)                                          |
| CSV, Excel (`.xlsx`) or JSON files                                   | Upload a tab-separated file named `.tsv` or `.sssom.tsv`. Converting is quick: see [Turning a CSV into SSSOM](/cmr/upload/from-csv).                   |
| A table without the metadata note on top                             | The Registry needs to know the set's ID, version and licence. A separate metadata file is not supported; the note must be at the top of the same file. |
| Restrictive licences (for example "non-commercial only")             | The Registry currently hosts only open, public-domain sets: **CC0 1.0** or **PDDL 1.0**.                                                               |
| Patient data or anything identifying                                 | See [Is it safe to share?](/cmr/is-it-safe)                                                                                                            |
| Files larger than 30 MB                                              | Split very large sets into smaller ones, or contact us.                                                                                                |

## File requirements at a glance

- File name ends in `.tsv` or `.sssom.tsv`
- Saved as **UTF-8** text
- Columns separated by **tabs**
- No bigger than **30 MB**
- Metadata lines at the top, each starting with `#`

<Callout type="info">
Already using Carrot Mapper? You don't need to make a file at all. You can publish a scan report's mappings straight to the Registry. See [Publishing from Carrot Mapper](/cmr/carrot-mapper).
</Callout>

%%%% FILE: pages/cmr/upload/minimum-file.mdx %%%%
import { Callout } from 'nextra/components'

# The minimum file

This is the smallest file the Registry will accept: **4 lines of information at the top** (plus the `curie_map`, which lists your prefixes) and **4 columns**. You can copy it and replace the values with your own.

```text filename="lab-tests.sssom.tsv"
# curie_map:
#   OMOP: https://athena.ohdsi.org/search-terms/terms/
#   mytre: https://example.org/my-tre/codes/
# mapping_set_id: https://example.org/my-tre/mappings/lab-tests
# mapping_set_version: "1.0.0"
# mapping_set_title: My TRE lab test codes to OMOP
# license: https://creativecommons.org/publicdomain/zero/1.0/
subject_id	predicate_id	object_id	mapping_justification
mytre:HB01	skos:exactMatch	OMOP:3000963	semapv:ManualMappingCuration
mytre:GLU02	skos:exactMatch	OMOP:3004501	semapv:ManualMappingCuration
```

### Recommended: add labels

Add `subject_label` and `object_label` columns with the names of the two codes. They are optional, but they make your mappings far easier to search and to check by eye. This is the file we suggest most people start from:

```text filename="lab-tests.sssom.tsv"
# curie_map:
#   OMOP: https://athena.ohdsi.org/search-terms/terms/
#   mytre: https://example.org/my-tre/codes/
# mapping_set_id: https://example.org/my-tre/mappings/lab-tests
# mapping_set_version: "1.0.0"
# mapping_set_title: My TRE lab test codes to OMOP
# license: https://creativecommons.org/publicdomain/zero/1.0/
subject_id	subject_label	predicate_id	object_id	object_label	mapping_justification
mytre:HB01	Haemoglobin	skos:exactMatch	OMOP:3000963	Hemoglobin [Mass/volume] in Blood	semapv:ManualMappingCuration
mytre:GLU02	Glucose (serum)	skos:exactMatch	OMOP:3004501	Glucose [Mass/volume] in Serum or Plasma	semapv:ManualMappingCuration
```

<Callout type="warning">
The gaps between columns in the table **must be tab characters**, not spaces. If you copy this from a web page, your editor may turn tabs into spaces. If in doubt, use the [spreadsheet or script method](/cmr/upload/from-csv).
</Callout>

## The four things at the top (and why)

| Line                  | Required?                                    | Why the Registry needs it                                                                                                                                                                                       |
| --------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mapping_set_id`      | **Yes**                                      | A permanent, unique ID for your set. It is how people cite it, and how new versions are linked to old ones. Use a web address you control (it doesn't need to open a page). Choose carefully: it never changes. |
| `mapping_set_version` | **Yes**                                      | Lets you publish corrections without breaking anyone who used an earlier version. Use `1.0.0` style or a date (`2026-12-14`). **Put it in quotes.**                                                             |
| `mapping_set_title`   | **Yes** (first version)                      | A human-readable name shown in search results. Later versions keep the first version's title.                                                                                                                   |
| `license`             | **Yes**                                      | Tells others they may reuse your work. Use one of the [accepted licences](#accepted-licences).                                                                                                                  |
| `curie_map`           | **Yes**, if you use prefixes (almost always) | Says what each prefix (like `OMOP` or `mytre`) stands for. Every prefix you use in the table must be listed, except `skos`, `semapv`, `owl`, `rdf`, `rdfs`, `xsd`, `sssom` and `linkml`, which are built in.    |

### Accepted licences

Write the licence as a web address. Any of these forms is recognised:

| Licence               | Address to use                                       |
| --------------------- | ---------------------------------------------------- |
| CC0 1.0 (recommended) | `https://creativecommons.org/publicdomain/zero/1.0/` |
| PDDL 1.0              | `https://opendatacommons.org/licenses/pddl/1.0/`     |

The SPDX forms (`https://spdx.org/licenses/CC0-1.0` and `https://spdx.org/licenses/PDDL-1.0`) work too.

## The four required columns (and why)

| Column                  | Why the Registry needs it                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| `subject_id`            | Your code. Without it, there is nothing to look up.                                                           |
| `predicate_id`          | How close the match is. "Exactly the same" and "roughly similar" lead to very different decisions downstream. |
| `object_id`             | The code you mapped to.                                                                                       |
| `mapping_justification` | How the mapping was made. Others need this to judge how far to trust it.                                      |

Every row must have a value in all four. Columns can be in any order.

<Callout type="info">
Only these four columns are required. Everything else, including `subject_label` and `object_label`, is optional.
</Callout>

## Recommended extras

None of these are required. Add any you have.

**At the top of the file:**

| Line                      | What it is                                                                          | Example                                   |
| ------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------- |
| `mapping_set_description` | A sentence or two about the set: what data, which project                           | `Lab tests from our 2025 OMOP conversion` |
| `creator_id`              | Who made the set, as ORCID iDs (add `orcid: https://orcid.org/` to the `curie_map`) | see below                                 |
| `creator_label`           | Creators' names                                                                     | see below                                 |
| `publication_date`        | When the set was released                                                           | `2026-12-14`                              |
| `object_source_version`   | Which version of the target vocabulary you used                                     | `v5.0 30-AUG-24`                          |

```yaml
# creator_id:
#   - orcid:0000-0002-1825-0097
# creator_label:
#   - Jane Smith
```

**In the table:**

| Column                          | What it is                                                           | Example                         |
| ------------------------------- | -------------------------------------------------------------------- | ------------------------------- |
| `subject_label`, `object_label` | The names of the two codes                                           | `Haemoglobin`                   |
| `confidence`                    | How sure you are, from 0 to 1                                        | `0.95`                          |
| `author_id`                     | Who made this mapping (ORCID). Separate several with a vertical bar. | `orcid:0000-0002-1825-0097`     |
| `reviewer_id`                   | Who checked it                                                       | `orcid:0000-0002-1825-0097`     |
| `mapping_date`                  | When it was made, as YYYY-MM-DD                                      | `2026-11-30`                    |
| `comment`                       | Any note                                                             | `Units differ: mmol/L vs mg/dL` |

You may also add **your own columns**. The Registry keeps them and shows a gentle warning; they never cause an upload to fail.

## Common mistakes

| Mistake                                                 | Fix                                                                                                                |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `mapping_set_version: 1.0`                              | Use three parts and quotes: `"1.0.0"`                                                                              |
| Using a prefix not listed in `curie_map`                | Add it to the `curie_map`                                                                                          |
| `OMOP` listed with a different address                  | Use exactly `https://athena.ohdsi.org/search-terms/terms/` (see [Reserved prefixes](/cmr/rules#reserved-prefixes)) |
| Spaces instead of tabs                                  | Save as "tab-separated" from your spreadsheet, or use the script                                                   |
| Saved as `.csv` or `.txt`                               | Rename to `.sssom.tsv`                                                                                             |
| An empty `predicate_id` or `mapping_justification` cell | Every row needs all four required columns filled in                                                                |

%%%% FILE: pages/cmr/upload/from-csv.mdx %%%%
import { Callout, Tabs } from 'nextra/components'

# Turning a CSV into SSSOM

Most teams already have their mappings in a spreadsheet or CSV that looks something like this:

```csv filename="my_mappings.csv"
source_code,source_label,omop_concept_id,omop_concept_name
HB01,Haemoglobin,3000963,Hemoglobin [Mass/volume] in Blood
GLU02,"Glucose, serum",3004501,Glucose [Mass/volume] in Serum or Plasma
```

## What you need to know first

To turn it into SSSOM, you need to answer six questions. Most of them have the same answer for every row:

| Question                                                   | Where it goes           | Typical answer                                                                                                                   |
| ---------------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 1. What is my code?                                        | `subject_id`            | Your `source_code` column, with a prefix: `mytre:HB01`                                                                           |
| 2. What did I map it to?                                   | `object_id`             | Your OMOP column, with a prefix: `OMOP:3000963`                                                                                  |
| 3. How close is the match?                                 | `predicate_id`          | Usually `skos:exactMatch` for every row                                                                                          |
| 4. How was it made?                                        | `mapping_justification` | `semapv:ManualMappingCuration` if people chose the mappings; `semapv:LexicalMatching` if they were matched automatically by name |
| 5. What do I call this set, and what's its ID and version? | the top of the file     | A title, a permanent ID, and `1.0.0`                                                                                             |
| 6. Can others reuse it?                                    | the top of the file     | CC0 1.0                                                                                                                          |

If you can answer those, you can make a valid file. Pick the method that suits you.

<Tabs items={['Spreadsheet', 'Python script', 'Text editor']}>
<Tabs.Tab>

### Using Google Sheets, Excel or LibreOffice

1. **Rename your columns** to the SSSOM names: `subject_id`, `subject_label`, `object_id`, `object_label`.
2. **Add the prefixes.** In a new column, use a formula, e.g. `="mytre:"&A2` for the subject and `="OMOP:"&C2` for the object. Copy the results and paste as values back into `subject_id` and `object_id`.
3. **Add two columns**, `predicate_id` and `mapping_justification`, and fill every row (for example `skos:exactMatch` and `semapv:ManualMappingCuration`).
4. **Insert 7 empty rows above the header** and type the metadata into column A, one line per cell, exactly like this (include the spaces after `#`):

   ```text
   # curie_map:
   #   OMOP: https://athena.ohdsi.org/search-terms/terms/
   #   mytre: https://example.org/my-tre/codes/
   # mapping_set_id: https://example.org/my-tre/mappings/lab-tests
   # mapping_set_version: "1.0.0"
   # mapping_set_title: My TRE lab test codes to OMOP
   # license: https://creativecommons.org/publicdomain/zero/1.0/
   ```

5. **Save as tab-separated, UTF-8:**
   - **Google Sheets** (recommended): _File → Download → Tab-separated values (.tsv)_.
   - **LibreOffice**: _File → Save As → Text CSV_, tick _Edit filter settings_, choose _Unicode (UTF-8)_ and _Tab_ as the separator.
   - **Excel**: _File → Save As → Text (Tab delimited)_. See the warning below.
6. **Rename** the file to end in `.sssom.tsv`.

<Callout type="warning">
**Excel and special characters.** Excel's "Text (Tab delimited)" format is not always saved as UTF-8, so accented letters or symbols (é, µ, °) in labels can make the upload fail with an "invalid encoding" error. If that happens, use Google Sheets or LibreOffice instead. The Registry already copes with Excel's other habits, such as the empty cells it adds after the `#` lines.
</Callout>

</Tabs.Tab>
<Tabs.Tab>

### Using a short Python script

This script uses only Python's standard library. Edit the metadata at the top and the column names to match your CSV, then run it.

```python filename="csv_to_sssom.py"
import csv

# 1. Describe your mapping set (edit these)
METADATA = """\
# curie_map:
#   OMOP: https://athena.ohdsi.org/search-terms/terms/
#   mytre: https://example.org/my-tre/codes/
# mapping_set_id: https://example.org/my-tre/mappings/lab-tests
# mapping_set_version: "1.0.0"
# mapping_set_title: My TRE lab test codes to OMOP
# license: https://creativecommons.org/publicdomain/zero/1.0/
"""

COLUMNS = ["subject_id", "subject_label", "predicate_id",
           "object_id", "object_label", "mapping_justification"]

# 2. Read your CSV and write the SSSOM file
with open("my_mappings.csv", newline="", encoding="utf-8") as src, \
     open("my_mappings.sssom.tsv", "w", newline="", encoding="utf-8") as out:
    out.write(METADATA)
    writer = csv.writer(out, delimiter="\t", lineterminator="\n")
    writer.writerow(COLUMNS)
    for row in csv.DictReader(src):
        writer.writerow([
            "mytre:" + row["source_code"].strip(),
            row["source_label"],
            "skos:exactMatch",
            "OMOP:" + row["omop_concept_id"].strip(),
            row["omop_concept_name"],
            "semapv:ManualMappingCuration",
        ])
```

Run it with `python csv_to_sssom.py`. It creates `my_mappings.sssom.tsv`, ready to upload.

If some rows were matched automatically and others by a person, add a column to your CSV that says which, and use it in place of the fixed `semapv:ManualMappingCuration` value. The same goes for `predicate_id`.

</Tabs.Tab>
<Tabs.Tab>

### Using a text editor

Good for small files. Use an editor that shows tabs clearly (for example VS Code, Notepad++ or BBEdit) and saves as UTF-8.

1. Type or paste the metadata lines (see [The minimum file](/cmr/upload/minimum-file)).
2. Below them, paste your table, with **tabs** between columns.
3. Save as `my_mappings.sssom.tsv` with UTF-8 encoding.

Tip: in VS Code, use _View → Render Whitespace_ to check you have tabs (→) and not spaces (·).

</Tabs.Tab>
</Tabs>

## Check before you upload

The Registry checks your file as soon as you choose it, before anything is saved, and tells you exactly what to fix. So you can use the upload screen itself as a checker. See [How to upload](/cmr/upload/how-to-upload).

<Callout type="info">
**Mappings that point to "no matching concept"** (OMOP concept `0`) are not useful to share. Leave those rows out.
</Callout>

%%%% FILE: pages/cmr/upload/how-to-upload.mdx %%%%
import { Callout, Steps } from 'nextra/components'

# How to upload

<Callout type="info">
You need a Carrot account to upload. Searching and downloading don't need an account.
</Callout>

{/_ TODO: explain how people get an account. _/}

<Steps>

### Sign in and open the Registry

Go to `CMR_URL` and sign in.

### Choose "Upload SSSOM Mappings"

You'll find the button on the Registry home page.

To add a new version of a set you've already uploaded, open that set's page and choose **Upload New Version** instead. See [Updating your mappings](/cmr/upload/new-versions).

### Choose your file

Select your `.tsv` or `.sssom.tsv` file. The Registry reads the top of the file straight away and shows you:

- the set's ID, version, title and licence, as it understood them
- any **errors** (must be fixed before you can upload) and **warnings** (worth reading, but won't stop you)

Nothing is saved at this point. If there's an error, fix the file and choose it again.

### Choose draft or published

- **Published**: public as soon as the import finishes.
- **Draft**: only you can see it. You can review it in the Registry and publish it later.

### Read and accept the Registry Terms

A short summary explains what publishing means (public, permanent, open licence, no warranty). Tick the box to accept the Registry Terms.

### Upload

Click **Upload**. The Registry now checks every row of your file in the background. You can close the window; you'll get a notification when it's finished. See [What happens after you upload](/cmr/upload/what-happens-next).

</Steps>

<Callout type="info">
**For developers:** uploads, checks and job status are also available through the Registry's API, so you can publish from a pipeline. The API reference is at `API_URL/v2/schema/swagger-ui/` (or ask us).
</Callout>

{/_ TODO: confirm the public API docs URL, or remove the callout above. _/}

%%%% FILE: pages/cmr/upload/what-happens-next.mdx %%%%
import { Callout, Steps } from 'nextra/components'

# What happens after you upload

<Steps>

### 1. Quick check (instant)

When you choose your file, the Registry checks the top of the file:

- it's a `.tsv` file, in UTF-8, under 30 MB
- the ID, version, title and licence are present and valid
- the version is new and higher than any earlier version of the same set
- you're allowed to add to this set (it's new, or you uploaded the earlier versions)

You see the result before you upload. Nothing is stored.

### 2. Full check (usually a few minutes)

After you click Upload, every row is checked in the background:

- each row has the four required values
- every code is written as `prefix:code`, and every prefix is declared
- predicates and justifications are from the [accepted lists](/cmr/rules#predicates)
- values such as confidence (0 to 1) and dates (YYYY-MM-DD) are valid
- no row is repeated

### 3. All or nothing

- **If any error is found, nothing is saved.** You get a list of every problem with its **line number** in your file, so you can fix them all in one go and upload again.
- **If there are no errors**, the whole set is saved in one step. You never end up with half a set in the Registry.

Warnings never block an upload.

### 4. Your set goes live (or stays a draft)

You receive a notification with a link to your set. If you chose **Published**, it's now public: listed, searchable and downloadable. If you chose **Draft**, only you can see it until you publish it.

</Steps>

## What the Registry does with your file

- **Keeps your original file.** The file people download is exactly the file you uploaded.
- **Links matching codes across sets.** If your file calls OMOP codes `athena:` instead of `OMOP:`, but points to the same address, the Registry recognises them as the same codes. Your mappings then show up alongside everyone else's for that concept.
- **Keeps your extra information.** Optional and custom columns are stored, not thrown away.
- **Records who published it**, and which version of the Registry Terms they accepted.

## Draft or published

|                    | Draft                                                  | Published                                   |
| ------------------ | ------------------------------------------------------ | ------------------------------------------- |
| Who can see it     | You (and Registry administrators)                      | Everyone, no login needed                   |
| In search results  | No                                                     | Yes                                         |
| Can it be changed? | No, but you can publish it, or upload a higher version | No: publish a new version                   |
| Next step          | **Publish** when ready                                 | **Withdraw** if it should no longer be used |

## Withdrawing a version

If a published version should no longer be used (for example, it contains a serious mistake), you can **withdraw** it and give a reason. A withdrawn version:

- disappears from listings and search
- stays reachable by its direct link, with your reason shown, so existing references don't break
- is never deleted

Usually, the better fix is to [publish a corrected version](/cmr/upload/new-versions).

<Callout type="info">
Your import's status (pending, running, succeeded or failed) and its list of issues are kept, so you can come back to them later.
</Callout>

%%%% FILE: pages/cmr/upload/new-versions.mdx %%%%
import { Callout } from 'nextra/components'

# Updating your mappings

Published versions never change. This protects people who are already using them. To fix or extend your mappings, publish a **new version** of the same set.

## How to publish a new version

1. Make your changes to the file.
2. Keep the **same** `mapping_set_id`.
3. Raise the `mapping_set_version`, for example from `"1.0.0"` to `"1.1.0"`.
4. Open your set's page in the Registry and choose **Upload New Version**.

Each version is a complete copy of the set, not a list of changes. Include every mapping you want in the new version.

## Version numbering rules

| Rule                                                   | Example                                |
| ------------------------------------------------------ | -------------------------------------- |
| Use `MAJOR.MINOR.PATCH` **or** a date `YYYY-MM-DD`     | `1.2.0` or `2026-12-14`                |
| Stick to the same style for all versions of a set      | Can't go from `1.0.0` to `2026-12-14`  |
| Each new version must be higher than every earlier one | After `1.2.0`, `1.1.5` is refused      |
| A version number can only be used once                 | Even if the earlier upload was a draft |

A simple convention: raise the **last** number for small fixes (`1.0.1`), the **middle** number for added mappings (`1.1.0`), and the **first** number for big changes (`2.0.0`).

## Things that stay the same across versions

- **The title and description** come from the first version. If a later file has a different title, the Registry keeps the original and shows a warning.
- **The owner.** Only the person who uploaded the first version can add new versions.

<Callout type="info">
Need to hand a set over to a colleague, or change its title? [Contact us](/cmr/help).
</Callout>

%%%% FILE: pages/cmr/carrot-mapper.mdx %%%%
import { Callout } from 'nextra/components'

# Publishing from Carrot Mapper

If you map your data in **Carrot Mapper**, you don't need to build an SSSOM file. You can publish a scan report's mappings to the Registry directly.

1. Open the scan report in Carrot Mapper.
2. Choose **Publish to Registry**.
3. For the first publish, give the set a **title** (and a description, if you like).
4. Choose the kind of release: a major, minor or patch release. Carrot works out the version number for you.
5. Choose whether to include your and your co-authors' **ORCID iDs** (from your Carrot profiles), so the mappings are credited to you.
6. Choose **Draft** or **Published**, read the summary and accept the Registry Terms.

Carrot builds the SSSOM file for you, with the right prefixes, set ID and licence, and it goes through the same checks as an upload.

<Callout type="warning">
A scan report's mapping set can only be updated **from that scan report**. If you export the scan report's SSSOM file and try to upload it by hand, the Registry will refuse it and ask you to publish from the scan report instead. This protects the set from being changed by two routes at once.
</Callout>

{/_ TODO: add screenshots of the Publish to Registry dialog. _/}

%%%% FILE: pages/cmr/find-and-reuse.mdx %%%%
import { Callout } from 'nextra/components'

# Finding and reusing mappings

No account is needed to search, view or download.

## Searching

From the Registry home page you can:

- **Search mappings** by code or label, for example `HB01`, `haemoglobin` or `3000963`.
- **Browse mapping sets** to see everything a team has published.
- **Look up a code** to see every published mapping that uses it, across all sets.

Search only shows **published** versions. Drafts and withdrawn versions are not included.

## Judging a mapping

Each mapping shows:

- **how close** the match is (the predicate, for example _exact match_)
- **how it was made** (the justification, for example _manual mapping curation_)
- **who made it**, and when, if the publisher included that
- **which set and version** it belongs to

A set's page also shows a newer version if one exists.

<Callout type="warning">
The Registry checks that files are well formed, not that mappings are clinically correct. Always review mappings before using them in your own work, especially for clinical or safety-critical uses.
</Callout>

## Downloading

On any mapping set's page you can download a version as an SSSOM file. It's the same file the publisher uploaded. You can open it in a spreadsheet or load it with SSSOM tools, such as [sssom-py](https://github.com/mapping-commons/sssom-py).

## Reusing and crediting

Published sets are currently shared under public-domain licences (CC0 1.0 or PDDL 1.0), so you can reuse them for any purpose without asking.

Crediting the publisher isn't required, but it's good practice and it encourages others to share. When you use a set, please cite:

```text
<Creators>. <Mapping set title>, version <version>. Carrot Mapping Registry.
<mapping_set_id>. Accessed <date>.
```

{/_ TODO: replace with the recommended citation format, and DOI if added. _/}

%%%% FILE: pages/cmr/rules.mdx %%%%
import { Callout } from 'nextra/components'

# Rules and checks

This page lists every rule the Registry checks, for when you need the detail. You don't need to read it before your first upload: the Registry explains each problem, with its line number, when it finds one.

<Callout type="info">
**Errors** stop the upload; nothing is saved. **Warnings** are for information only and never stop an upload.
</Callout>

## The file

| Rule                                       | Limit                                                                                                                        |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| File name ends in                          | `.tsv` or `.sssom.tsv`                                                                                                       |
| Maximum file size                          | 30 MB                                                                                                                        |
| Text encoding                              | UTF-8 (a byte order mark is accepted, with a warning)                                                                        |
| Column separator                           | Tab                                                                                                                          |
| Metadata                                   | `#` lines at the top of the file, written as YAML (`name: value`). Maximum 1 MB. YAML aliases (`&` and `*`) are not allowed. |
| Values containing tabs, line breaks or `"` | Wrap them in double quotes, and double any quote inside (`""`). Spreadsheets do this for you.                                |

## Set details (the top of the file)

| Field                            | Rule                                                                                                                                                                                                 |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mapping_set_id`                 | Required. Up to 500 characters. Must not be the ID of a Carrot scan report on this Carrot instance (publish those from the scan report). Can't be the ID of a set owned by someone else.             |
| `mapping_set_version`            | Required. `MAJOR.MINOR.PATCH` (each part up to 9 digits, no leading zeros) or a real date `YYYY-MM-DD`. Up to 100 characters. See [version rules](/cmr/upload/new-versions#version-numbering-rules). |
| `mapping_set_title`              | Required for the first version. Up to 500 characters. Later versions keep the first version's title.                                                                                                 |
| `license`                        | Required. Must be CC0 1.0 or PDDL 1.0 (see [accepted licences](/cmr/upload/minimum-file#accepted-licences)).                                                                                         |
| `curie_map`                      | Every prefix used in the file must be declared here (except built-in ones). See [prefixes](#prefixes).                                                                                               |
| Other SSSOM fields               | Checked against the official SSSOM 1.0 schema, for example `publication_date` must be a date.                                                                                                        |
| Fields that aren't part of SSSOM | Kept, with a warning. To declare your own fields properly, use SSSOM's `extension_definitions`.                                                                                                      |

<Callout type="info">
**Quote your version number.** Without quotes, `1.0` is read as a number. The Registry warns you when it has to guess. Writing `"1.0.0"` avoids any doubt.
</Callout>

## The table

| Rule                  | Details                                                                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Required columns      | `subject_id`, `predicate_id`, `object_id`, `mapping_justification`, filled in on every row                                                |
| Column names          | Each column only once. Unrecognised columns are kept, with a warning.                                                                     |
| Row length            | Every row has the same number of values as the header                                                                                     |
| At least one mapping  | An empty table is refused                                                                                                                 |
| No duplicate rows     | Two rows with the same subject, predicate, predicate modifier, object and justification are refused                                       |
| Codes                 | Written as `prefix:code`, with the prefix declared in the `curie_map`. Full web addresses (`https://…`) are not accepted in code columns. |
| Both sides are codes  | Rows with text in place of a code ("literal mappings") are not supported                                                                  |
| Lists                 | For fields that allow several values (such as `author_id`), separate values with a vertical bar character                                 |
| `confidence`          | A number from 0 to 1                                                                                                                      |
| `mapping_date`        | A date, YYYY-MM-DD                                                                                                                        |
| `mapping_cardinality` | `1:1`, `1:n`, `n:1`, `1:0`, `0:1` or `n:n`. (If a spreadsheet turned `1:1` into a time like `01:01`, the Registry fixes it.)              |
| Length limits         | Codes up to 1,000 characters once expanded to a full address; types and categories up to 255                                              |

## Prefixes

Every code is written as `prefix:code`. The prefix must be listed in the `curie_map` at the top of the file, with the web address it stands for.

**Built-in prefixes** don't need declaring, and must not be given a different address: `skos`, `semapv`, `owl`, `rdf`, `rdfs`, `xsd`, `sssom`, `linkml`.

### Reserved prefixes

The Registry reserves the names below so that, for example, `OMOP:3000963` always means the same thing. If you use one of these names, declare it with **exactly** this address. Otherwise the whole file is refused.

| Prefix     | Address                                                                 |
| ---------- | ----------------------------------------------------------------------- |
| `OMOP`     | `https://athena.ohdsi.org/search-terms/terms/`                          |
| `SNOMED`   | `http://snomed.info/id/`                                                |
| `ICD10`    | `https://icd.who.int/browse10/2019/en#/`                                |
| `ICD10CM`  | `https://www.icd10data.com/search?s=`                                   |
| `ICD9CM`   | `http://icd9cm.chrisendres.com/index.php?action=search&srchtext=`       |
| `LOINC`    | `https://loinc.org/`                                                    |
| `RxNorm`   | `https://mor.nlm.nih.gov/RxNav/search?searchBy=RXCUI&searchTerm=`       |
| `ATC`      | `http://www.whocc.no/atc_ddd_index/?code=`                              |
| `MeSH`     | `http://id.nlm.nih.gov/mesh/`                                           |
| `HCPCS`    | `http://purl.bioontology.org/ontology/HCPCS/`                           |
| `CPT4`     | `https://www.aapc.com/codes/cpt-codes/`                                 |
| `NDC`      | `http://www.hipaaspace.com/Medical_Billing/Coding/National.Drug.Codes/` |
| `Read`     | `https://carrot.ac.uk/registry/vocabularies/Read/`                      |
| `OPCS4`    | `https://carrot.ac.uk/registry/vocabularies/OPCS4/`                     |
| `ICDO3`    | `https://carrot.ac.uk/registry/vocabularies/ICDO3/`                     |
| `dmd`      | `https://carrot.ac.uk/registry/vocabularies/dm%2Bd/`                    |
| `orcid`    | `https://orcid.org/`                                                    |
| `oboInOwl` | `http://www.geneontology.org/formats/oboInOwl#`                         |
| `carrot`   | `https://carrot.ac.uk/registry/terms/`                                  |

You may use a **different name** for one of these addresses (for example `athena:` for OMOP). The Registry recognises the address and stores your codes under the standard name, so they link up with everyone else's.

The Registry also remembers prefixes from earlier uploads. If someone has already registered a prefix name for one address, using the same name for a **different** address is an error on the rows that use it. Choose a distinctive name for your own codes, for example your organisation's name.

## Predicates

`predicate_id` must be one of:

| Predicate             | Meaning                                                        | Recommended |
| --------------------- | -------------------------------------------------------------- | ----------- |
| `skos:exactMatch`     | Can be used interchangeably                                    | ✓           |
| `skos:closeMatch`     | Similar enough to swap in some contexts                        | ✓           |
| `skos:broadMatch`     | The object is broader than the subject                         | ✓           |
| `skos:narrowMatch`    | The object is narrower than the subject                        | ✓           |
| `skos:relatedMatch`   | Associated in some unspecified way                             | ✓           |
| `owl:equivalentClass` | Logically equivalent classes                                   |             |
| `owl:sameAs`          | The same individual                                            |             |
| `rdfs:subClassOf`     | The subject is a subclass of the object                        |             |
| `oboInOwl:hasDbXref`  | A weak cross-reference (declare `oboInOwl` in the `curie_map`) |             |

## Justifications

`mapping_justification` must be one of:

| Justification                                | Meaning                                                                        |
| -------------------------------------------- | ------------------------------------------------------------------------------ |
| `semapv:ManualMappingCuration`               | Made by a person                                                               |
| `semapv:LexicalMatching`                     | Made by comparing names or labels                                              |
| `semapv:LexicalSimilarityThresholdMatching`  | Made when name similarity passed a threshold                                   |
| `semapv:SemanticSimilarityThresholdMatching` | Made when meaning similarity (for example from an AI model) passed a threshold |
| `semapv:LogicalReasoning`                    | Worked out by a logical reasoner                                               |
| `semapv:CompositeMatching`                   | Made using a combination of methods                                            |
| `semapv:MappingChaining`                     | Worked out by chaining other mappings (A→B and B→C gives A→C)                  |
| `semapv:MappingReview`                       | Reviewed and confirmed by a reviewer                                           |
| `semapv:UnspecifiedMatching`                 | Unknown                                                                        |

## Who can do what

| Action                                                | Who                                                         |
| ----------------------------------------------------- | ----------------------------------------------------------- |
| Search, view and download published or withdrawn sets | Anyone                                                      |
| Upload a new set                                      | Anyone signed in                                            |
| Add a version to a set                                | The person who uploaded the set                             |
| See, publish or withdraw a draft                      | Its publisher, the set's owner, and Registry administrators |
| Withdraw a published version                          | Its publisher, the set's owner, and Registry administrators |
| Delete a version                                      | Nobody: versions are never deleted                          |

## What the Registry does not check

- whether each mapping is **correct**
- whether codes **exist** in their vocabulary (for example, whether an OMOP concept ID is real or still valid)
- whether labels match their codes

These are the publisher's responsibility. The Registry makes it easy for others to see who made a mapping and how, so they can judge for themselves.

## Error messages

| Message code                                           | What it means                                          | How to fix it                                                           |
| ------------------------------------------------------ | ------------------------------------------------------ | ----------------------------------------------------------------------- |
| `invalid_file_type`                                    | Wrong file name ending                                 | Rename to `.sssom.tsv`                                                  |
| `file_too_large`                                       | Over 30 MB                                             | Split the set, or contact us                                            |
| `invalid_encoding`                                     | Not UTF-8                                              | Re-save as UTF-8 (see [Turning a CSV into SSSOM](/cmr/upload/from-csv)) |
| `missing_metadata`                                     | No `#` lines at the top                                | Add the metadata block                                                  |
| `invalid_metadata`                                     | The `#` lines aren't valid YAML                        | Check spacing and colons; quote values containing `:` or `#`            |
| `missing_metadata_slot`                                | A required top line is missing                         | Add the field named in the message                                      |
| `invalid_set_version`                                  | Version not in `1.0.0` or `YYYY-MM-DD` form            | Fix the version and quote it                                            |
| `set_version_exists`                                   | That version is already used                           | Use a higher version                                                    |
| `set_version_not_newer`                                | Lower than an existing version                         | Use a higher version                                                    |
| `set_version_scheme_mismatch`                          | Mixing `1.0.0`-style and dates                         | Keep the same style as earlier versions                                 |
| `version_in_flight`                                    | That version is already being imported                 | Wait for the earlier upload to finish                                   |
| `set_uri_not_owned`                                    | Someone else owns this set ID                          | Use a different `mapping_set_id`                                        |
| `set_uri_reserved`                                     | The ID belongs to a Carrot scan report                 | Publish from the scan report in Carrot Mapper                           |
| `license_not_allowed`                                  | The licence isn't accepted                             | Use CC0 1.0 or PDDL 1.0                                                 |
| `missing_column`                                       | A required column is missing                           | Add it                                                                  |
| `duplicate_column`                                     | A column appears twice                                 | Remove one                                                              |
| `missing_value`                                        | A required cell is empty, or a side is text not a code | Fill it in with a `prefix:code`                                         |
| `row_length`                                           | Wrong number of values on a row                        | Check for stray tabs or unquoted line breaks                            |
| `invalid_curie`                                        | A code isn't in `prefix:code` form                     | Add the prefix; don't use a full web address                            |
| `undeclared_prefix`                                    | A prefix isn't in the `curie_map`                      | Add it to the `curie_map`                                               |
| `prefix_conflict`                                      | A prefix name already means a different address        | Use the reserved address, or choose another name                        |
| `builtin_prefix_redefined`                             | A built-in prefix was given another address            | Remove it from the `curie_map`                                          |
| `invalid_namespace`                                    | A `curie_map` address isn't a web address              | Use a full `http://` or `https://` address                              |
| `unknown_predicate`                                    | Predicate not in the accepted list                     | See [Predicates](#predicates)                                           |
| `unknown_justification`                                | Justification not in the accepted list                 | See [Justifications](#justifications)                                   |
| `duplicate_mapping`                                    | The same mapping appears twice                         | Remove the repeat                                                       |
| `invalid_number` / `invalid_date` / `schema_violation` | A value has the wrong form                             | Read the message for the field and expected form                        |
| `value_too_long`                                       | A value is longer than allowed                         | Shorten it                                                              |
| `no_mappings`                                          | The table has no rows                                  | Add mappings                                                            |

%%%% FILE: pages/cmr/faq.mdx %%%%

# Frequently asked questions

### Do I need to know SSSOM to publish?

No. If you have a table of "our code → standard code", you have nearly everything. Add four short lines at the top and four standard columns. See [Turning a CSV into SSSOM](/cmr/upload/from-csv).

### How long does it take to prepare a file?

For a team that already has a mapping spreadsheet, usually under an hour the first time, and minutes after that, especially with the [script](/cmr/upload/from-csv).

### Do my mappings have to be to OMOP?

No. Any code list to any code list works.

### My mappings aren't perfect. Should I still share them?

Yes. Use the justification and (optionally) the `confidence` column to be honest about how they were made. A clearly labelled, imperfect mapping is still a useful starting point for others, and far better than nothing.

### Can I share only part of my mappings?

Yes. Upload just the rows you're happy to share. You can add more in a later version.

### Can I keep my mappings private?

Not as a published set: published sets are always public. You can keep a set as a **draft**, which only you can see.

### Can I delete something I published?

No, but you can **withdraw** it, which hides it from listings and search. See [Withdrawing a version](/cmr/upload/what-happens-next#withdrawing-a-version).

### Why can't I use a licence that requires attribution, like CC BY?

For now the Registry accepts only public-domain licences (CC0 1.0 and PDDL 1.0). This keeps reuse simple for everyone. You'll still be credited on the set's page.

{/_ TODO: update if more licences are added. _/}

### What should I use as my `mapping_set_id`?

A web address under your organisation's control that won't change, for example `https://your-organisation.org/mappings/lab-tests`. It doesn't need to open a working page; it just needs to be unique and permanent.

### Does the Registry check that my OMOP concept IDs are valid?

No. It checks the format, not the content. Check your concepts against the OMOP vocabulary version you use before uploading.

### I uploaded a file and it failed. Is anything saved?

No. A failed import saves nothing except its list of issues, so you can fix them and try again.

### Can I upload from a script or pipeline?

Yes, the upload is available through the Registry's API. [Contact us](/cmr/help) for details.

%%%% FILE: pages/cmr/glossary.mdx %%%%

# Glossary

| Term              | Plain meaning                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Mapping**       | One row: "this code relates to that code, in this way".                                                                   |
| **Mapping set**   | A file of mappings published together, with one ID, title and licence.                                                    |
| **Version**       | One release of a mapping set. Versions never change once published.                                                       |
| **Subject**       | Your code: the one being mapped.                                                                                          |
| **Object**        | The code you mapped it to.                                                                                                |
| **Predicate**     | How the two codes relate, for example "exact match".                                                                      |
| **Justification** | How the mapping was made, for example "by a person".                                                                      |
| **Prefix**        | The short name before the colon in `OMOP:3000963`, saying which code list a code belongs to.                              |
| **CURIE**         | The technical name for a `prefix:code` identifier.                                                                        |
| **curie_map**     | The list at the top of a file saying what each prefix stands for.                                                         |
| **Metadata**      | The `#` lines at the top of the file that describe the whole set.                                                         |
| **SSSOM**         | Simple Standard for Sharing Ontological Mappings: the open file format the Registry uses.                                 |
| **OMOP**          | The OMOP Common Data Model, a widely used standard for health data, with its own standard vocabularies.                   |
| **Athena**        | The OHDSI website for browsing OMOP vocabularies.                                                                         |
| **ORCID iD**      | A free, permanent ID for researchers, for example `0000-0002-1825-0097`.                                                  |
| **CC0 / PDDL**    | Open licences that place work in the public domain, so anyone can reuse it.                                               |
| **Draft**         | An uploaded version visible only to its publisher until published.                                                        |
| **Withdrawn**     | A published version hidden from listings and search, but still reachable by link.                                         |
| **TRE / SDE**     | Trusted Research Environment / Secure Data Environment: secure settings where approved researchers work with health data. |
| **FAIR**          | Findable, Accessible, Interoperable, Reusable: principles for sharing research outputs.                                   |

%%%% FILE: pages/cmr/help.mdx %%%%

# Get help and report issues

We want publishing to be easy. If anything in these pages is unclear, or your upload fails and you can't see why, please get in touch.

## Questions and help

- **Email:** `CONTACT_EMAIL`
- **GitHub:** [open an issue](https://github.com/Health-Informatics-UoN/carrot-mapper/issues) for questions as well as bugs.

When asking about a failed upload, please include:

- the import's error messages (or a screenshot of them)
- the first 10 to 20 lines of your file, **with no sensitive content**

## Report a bug or request a feature

Open an issue on [GitHub](https://github.com/Health-Informatics-UoN/carrot-mapper/issues). Please describe what you did, what you expected, and what happened instead.

## Report a content problem

If a published set contains personal data, restricted content, or content that infringes your rights, email `CONTACT_EMAIL`. We'll review it and may withdraw it.

## Contribute

Carrot is open source. Contributions to the code and to these docs are welcome: see the [contributing guide](https://github.com/Health-Informatics-UoN/carrot-mapper/blob/main/CONTRIBUTING.md).
