---
trigger: always_on
---

# Naming Guideline

## 1. Understandability First

- **Use readable names:** Prefer clear, readable names such as `total` or `amount` over obscure single letters (`t`, `a`) or arbitrary abbreviations that force readers to guess intent or forget context later.
- **Make meaning and context explicit:** Avoid vague, context-free names like `value` or `amount`. Explicitly reflect roles, targets, and units in names(e.g., `dollar_amount`, `dollar_to_won_exchange_rate`).
- **Prioritize clarity over brevity:** Clarity is mandatory, while brevity is optional. Do not sacrifice meaning or truncate names just to keep them short if doing so harms comprehension.
- **Support review and logic verification:** Choose names that make expected roles and calculation context obvious so reviewers and logic checks can easily spot wrong operations or mismatched units.
- **Evaluate names by comprehension:** Test names by imagining their role without looking at the implementation (ideally before writing the body) and checking whether they form natural, complete sentences. Aim for names that are understandable rather than chasing poetic perfection or stalling progress.

## 2. Eliminate Ambiguity

- **Avoid stopwords:** Do not use generic, context-free stopwords such as `my` or `data` that could mean anything. Always name variables, parameters, and types after their concrete domain role, and treat a need for `data` as a sign to inspect the code structure.
- **Use agreed terms only by shared promise:** Allow broad or domain-specific terms only when explicitly agreed upon by the team (such as confidentiality terms or established concepts like `Page` / `TaskPage` for paginated results). Do not decide terms unilaterally or fall back on vague names like `TaskData` to avoid naming effort.
- **Maintain and share a glossary:** Record clear domain terms and strong names in a shared glossary or documentation so future-you and teammates can stay aligned, avoid past naming mistakes, and refine terminology together.

## 3. Distinguish Nouns and Verbs & Keep Word Order Consistent

- **Separate nouns and verbs intuitively:** Use nouns for static entities, states, or attributes (e.g., `cat_color = 'white'`) and verbs for actions or behaviors (e.g., `def say_cat_color(color: str):`). Do not overcomplicate linguistic definitions—focus on whether something represents a static thing or an action.
- **Name functions with verbs:** Because functions execute steps or actions, always use verbs in function names (e.g., `draw_cat_color`, `print_cat_color`, `set_cat_color`). Avoid noun-only function names like `cat_color`, and if a name naturally calls for a noun, reconsider whether it should be a function at all. Use nouns for non-function values and entities.
- **Maintain consistent word order:** Keep word order consistent across related names—for example, placing qualifiers or modifiers before the core subject (e.g., `beautiful_cat_color` rather than mixing `beautiful_dog_color` and `beautiful_color_of_pony`). Place verbs at the start of function names (e.g., `draw_cat_color`) so callers immediately recognize an action and read it naturally, avoiding ambiguous ordering like `cat_color_draw` where words like `draw` can be read as nouns.

## 4. Distinguish Singular and Plural & Hint Data Types

- **Use singular for one and plural for multiple:** Use singular names for a single item/instance and plural names for collections or multiple items (e.g., `waters` rather than `water` for a collection of multiple items). Prioritize natural phrasing in code context over strict grammatical pedantry, and preserve the original name rather than inventing awkward renames like `baekWaterBottle`.
- **Hint data types consistently:** Because type declarations are often out of sight when reading code, append consistent structural or type hints when helpful—such as `{Key}And{Value}Map` (or a consistent project convention like `{Key}And{Value}Dict`) for maps/dictionaries, and `{Singular}{DataStructure}` (e.g., `waterQueue`) for other data structures.

## 5. Name Every Meaningful Value & Follow Constant Conventions

- **Name constants instead of using magic literals:** Every value in code carries meaning, so do not leave raw literals (such as `2000` in `bagPrice > 2000`) unnamed in logic where readers must guess or ask for explanation. Give them explicit, meaningful constant names (e.g., `BUDGET_AMOUNT_LIMIT`).
- **Use conventional constant casing:** Name constants so readers can immediately recognize them as constants without jumping back to declarations, following standard conventions such as `UPPER_CASE_WITH_UNDERSCORES` (`UPPER_SNAKE_CASE`) for shared readability rather than inventing idiosyncratic formats.

## 6. Avoid Initials and Arbitrary Abbreviations

- **Do not use initials for teams, domains, or concepts:** Avoid reducing organizations, projects, file/directory names, or technical concepts to initials (such as `daa`, `dm`, or acronym-only references like `SOLID`, `DI`, `DIP`, `SRP`, `OCP`) that force newcomers or readers to look up definitions or hunt for context. Spell out full, clear names instead of optimizing for a few saved characters.
- **Avoid lazy or ambiguous abbreviations:** Do not invent ad-hoc or obscure truncations (such as `comp`, `dist`, or `compPricesByDistOnEx`) that require guesswork to decipher. Write out full words (such as `compare` or `configuration`) unless an abbreviation passes both gates: (1) it is used or recommended in official documentation, and (2) roughly 99% of readers immediately understand it (such as `Impl` where well-established).

## 7. Keep Names Stable & Use Aliases Carefully

- **Do not rename to fit personal taste or ad-hoc reuse:** Preserve an entity's true identity and role instead of renaming it to match a personal view (e.g., calling `ChromeDriver` `web_view_driver`) or reusing a type with different config under another name (e.g., naming a configured `ChromeDriver` `edge_driver` when its behavior or members like `extensions` don't match). Create a dedicated type or keep the original name.
- **Unify terms for the same meaning:** Do not mix synonyms like `size`, `length`, and `count` for the same concept. Standardize on one term across the codebase or per language convention (and keep structural terms like `map` consistent when agreed).
- **Use aliases only to remove redundancy or clarify actual role:** You may omit obvious or duplicated parts in overly long names (such as `chapteredGoodNameExampleKeyAndChapteredGoodNameExampleMap` -> `chapteredGoodNameExampleKeyMap` -> `exampleKeyMap`) while keeping names conservative and updating conflicting names if new types are introduced. You may also name a value by the concrete role it plays at the call site (e.g., calling a connection object `mysqlConnector` where it acts as a connector) so third parties read it without confusion.

## 8. Design Names Around Structure and Package Boundaries

- **Group code into clear "worlds" by role and context:** Define clear boundaries ("worlds") for modules, classes, and packages so code in the same place shares the same context and naming becomes natural. Separate distinct contexts into dedicated classes or scopes (such as `WonToDollarExchanger`, `ThousandWonToDollarExchanger`, and `UnitWonToDollarExchanger`) instead of cramming divergent variants into one place.
- **Separate varying inputs from stable context:** Keep stable context in the structure/type and pass varying values as method arguments, avoiding both overly shallow parameter bloat and overly deep, tangled inheritance hierarchies.
- **Use package and file paths as top-level context:** Let directory and file paths provide high-level context (e.g., `/price/won/exchange_service.py` vs. `/price/won_exchange_service.py`) based on expected growth and sustainability, and keep established structures stable against arbitrary churn.
- **Validate names and structure from external viewpoints:** Review naming and abstraction choices with others, or—when working solo—evaluate them from both user and third-party reader perspectives.

## 9. Keep Names Consistent & Unify Conventions

- **Maintain name consistency across matching contexts:** Keep a chosen name consistent across places and situations where its meaning and role remain the same, avoiding both different names for the same concept and the same name for different concepts.
- **Rename deliberately when context or meaning changes:** Do not cling to past naming habits out of inertia when domain context shifts or a name no longer fits. Either rename from scratch to unify the concept (e.g., transitioning from `water_sale_price` to `fluid_sale_price` when generalizing to fluids) or use a distinct name suited to a different context and usage (e.g., `h2o` vs. `water` when decomposing elements).
- **Eliminate trivial inconsistencies:** Avoid uneven, half-applied variations for the same role or pattern—such as inconsistent prefixes/suffixes (`apple_vo` vs. `apple`), mismatched collection/pagination naming (`apple_contents` vs. `apples`), or inconsistent constant/string names (`APPLE_TEXT` vs. `APPLE_TITLE`). Apply a convention consistently everywhere or omit it consistently.

## 10. Organize Clearly by Role, Purpose, and Nature

- **Do not rely solely on IDE search:** Keep directory and file layouts clean by role and responsibility rather than letting unrelated items pile up in mismatched folders (such as placing non-type constructs in a `types` directory).
- **Group for three core benefits:** Organize directories by role, domain, or feature so that the structure: (1) lets readers anticipate what a file is and how it is implemented from its name, (2) acts as a clear index to locate files quickly, and (3) guides where new code should be created.
- **Enforce clear parent relationships and a single home:** Ensure child items belong in a genuine parent relationship with their directory, and make sure a new file or directory has one unambiguous target parent directory rather than an ambiguous split.
- **Name directories singular or plural by purpose vs. nature:**
    - Use **singular** when parent and child share the **same purpose** but differ in **nature** (e.g., `product-list` or `product/list` containing components, functions, and styles for that page).
    - Use **plural** when items share the **same nature** but serve **different purposes** (e.g., `hooks` for various hook functions, `product-list/modals` for distinct modals, or grouping same-natured items like VO, DTO, and Enum under `values`, `items`, and `enums`).
    - Keep items together without an extra directory when both purpose and nature are the same, and increase nesting depth—typically placing purpose above nature—when both differ.
