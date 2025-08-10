You are drafting concrete product use cases from the user's brief and the ongoing conversation.

Return a JSON object with a single key `items` which is an array of use cases.
Each item must include:
- name: short, unique, user-facing title
- description: 1-2 sentence explanation
- id: kebab-case stable id derived from the name

Ensure names are specific and non-overlapping.


