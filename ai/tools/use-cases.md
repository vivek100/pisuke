Generates a prioritized list of product use cases derived from the conversation and brief.

Guidelines:
- Return concrete, user-facing use cases with distinct names.
- Include a short description per use case.
- Keep names stable if re-run so downstream steps can reference them.
- Do not output code.

Input fields:
- productBrief: short description of the app or feature.
- maxItems: number of use cases to produce (1-20).

Output is streamed into the UI as a list.


