import type { UIMessage, UIMessageStreamWriter } from 'ai'
import type { DataPart } from '../messages/data-parts'
import { streamObject, tool } from 'ai'
import { getModelOptions } from '../gateway'
import description from './use-cases.md'
import prompt from './use-cases-prompt.md'
import z from 'zod/v3'

interface Params {
  modelId: string
  writer: UIMessageStreamWriter<UIMessage<never, DataPart>>
}

const useCaseSchema = z.object({
  name: z.string().describe('Short title for the use case'),
  description: z
    .string()
    .describe('One or two sentence description for the use case')
    .optional(),
  id: z
    .string()
    .describe('Stable id for reference in subsequent steps')
    .optional(),
})

export const generateUseCases = ({ writer, modelId }: Params) =>
  tool({
    description,
    inputSchema: z.object({
      sandboxId: z.string().optional(),
      productBrief: z
        .string()
        .describe('Short user brief or goal to derive use cases from'),
      maxItems: z.number().int().min(1).max(20).default(8),
    }),
    execute: async ({ productBrief, maxItems }, { toolCallId, messages }) => {
      writer.write({
        id: toolCallId,
        type: 'data-use-cases',
        data: { status: 'generating', items: [] },
      })

      const result = streamObject({
        ...getModelOptions(modelId),
        messages: [...messages, { role: 'user', content: prompt }],
        schema: z.object({ items: z.array(useCaseSchema).max(maxItems ?? 8) }),
        onError: (error) => {
          console.error('Error communicating with AI')
          console.error(JSON.stringify(error, null, 2))
        },
      })

      for await (const items of result.partialObjectStream) {
        if (!Array.isArray(items?.items)) continue
        writer.write({
          id: toolCallId,
          type: 'data-use-cases',
          data: { status: 'generating', items: items.items.filter(Boolean) as Array<z.infer<typeof useCaseSchema>> },
        })
      }

      const output = await result.object
      writer.write({
        id: toolCallId,
        type: 'data-use-cases',
        data: { status: 'done', items: output.items },
      })

      return `Generated ${output.items.length} use cases.`
    },
  })


