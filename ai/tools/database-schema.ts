import type { UIMessage, UIMessageStreamWriter } from 'ai'
import type { DataPart } from '../messages/data-parts'
import { streamObject, tool } from 'ai'
import { getModelOptions } from '../gateway'
import description from './database-schema.md'
import prompt from './database-schema-prompt.md'
import z from 'zod/v3'

interface Params {
  modelId: string
  writer: UIMessageStreamWriter<UIMessage<never, DataPart>>
}

const entitySchema = z.object({
  name: z.string().describe('Entity/table name'),
  description: z.string().optional(),
  properties: z
    .array(
      z.object({
        name: z.string(),
        type: z.string(),
        required: z.boolean().optional(),
      })
    )
    .default([]),
  relations: z
    .array(
      z.object({
        to: z.string(),
        type: z.enum(['one-to-one', 'one-to-many', 'many-to-one', 'many-to-many']),
      })
    )
    .default([]),
})

export const generateDatabaseSchema = ({ writer, modelId }: Params) =>
  tool({
    description,
    inputSchema: z.object({
      sandboxId: z.string().optional(),
      context: z
        .string()
        .describe('App context or selected use cases to guide schema design')
        .optional(),
    }),
    execute: async ({ context }, { toolCallId, messages }) => {
      writer.write({
        id: toolCallId,
        type: 'data-database-schema',
        data: { status: 'generating', entities: [], roles: [] },
      })

      const result = streamObject({
        ...getModelOptions(modelId),
        messages: [...messages, { role: 'user', content: prompt }],
        schema: z.object({
          entities: z.array(entitySchema),
          roles: z.array(z.string()).max(20).default([]),
          rbac: z
            .array(
              z.object({
                role: z.string(),
                entity: z.string(),
                actions: z.array(z.enum(['create', 'read', 'update', 'delete'])),
              })
            )
            .default([]),
        }),
        onError: (error) => {
          console.error('Error communicating with AI')
          console.error(JSON.stringify(error, null, 2))
        },
      })

      for await (const partial of result.partialObjectStream) {
        writer.write({
          id: toolCallId,
          type: 'data-database-schema',
          data: {
            status: 'generating',
            entities: partial.entities ?? [],
            roles: partial.roles ?? [],
          },
        })
      }

      const output = await result.object
      writer.write({
        id: toolCallId,
        type: 'data-database-schema',
        data: { status: 'done', entities: output.entities, roles: output.roles },
      })

      return `Generated schema for ${output.entities.length} entities and ${output.roles.length} roles.`
    },
  })


