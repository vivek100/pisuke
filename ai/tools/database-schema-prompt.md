Design a clear JSON schema for the application's data model and RBAC.

Return a JSON object with keys:
- entities: array of entities, each with name, description, properties (name, type, required), relations (to, type)
- roles: array of role names
- rbac: array of rules { role, entity, actions: ['create'|'read'|'update'|'delete'] }

Avoid SQL and vendor-specific details. Names must be stable and suitable for file naming.


