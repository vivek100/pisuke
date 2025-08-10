Creates a database schema and RBAC model as JSON definitions. No SQL is produced.

Guidelines:
- Prefer clear, normalized entities with explicit relations.
- Include a concise description per entity.
- Keep property types simple (string, number, boolean, datetime, json, uuid).
- Produce RBAC roles and permissions as separate JSON mappings.

Input fields:
- context: optional narrative or selected use cases guiding the schema.

Output is streamed. Final result summarizes entity and role counts.


