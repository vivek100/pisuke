import type { UIMessage, UIMessageStreamWriter } from 'ai'
import type { DataPart } from '../messages/data-parts'
import { streamObject, tool } from 'ai'
import { getModelOptions } from '../gateway'
import description from './agent-plan.md'
import prompt from './agent-plan-prompt.md'
import z from 'zod/v3'

interface Params {
  modelId: string
  writer: UIMessageStreamWriter<UIMessage<never, DataPart>>
}

const agentSchema = z.object({
  name: z.string().describe('Agent name'),
  role: z.string().optional(),
  tools: z.array(z.string()).optional(),
})

export const generateAgentPlan = ({ writer, modelId }: Params) =>
  tool({
    description,
    inputSchema: z.object({
      sandboxId: z.string().optional(),
      goal: z
        .string()
        .describe('What the agent integration should achieve for this app')
        .optional(),
    }),
    execute: async ({ goal }, { toolCallId, messages }) => {
      writer.write({
        id: toolCallId,
        type: 'data-agent-plan',
        data: { status: 'generating', summary: '', agents: [] },
      })

      const result = streamObject({
        ...getModelOptions(modelId),
        messages: [...messages, { role: 'user', content: prompt }],
        schema: z.object({
          summary: z.string().default(''),
          agents: z.array(agentSchema),
          subagents: z.array(agentSchema).default([]),
          mcpTools: z.array(z.string()).default([]),
          implementationNotes: z.string().optional(),
        }),
        onError: (error) => {
          console.error('Error communicating with AI')
          console.error(JSON.stringify(error, null, 2))
        },
      })

      for await (const partial of result.partialObjectStream) {
        writer.write({
          id: toolCallId,
          type: 'data-agent-plan',
          data: {
            status: 'generating',
            summary: partial.summary ?? '',
            agents: partial.agents ?? [],
          },
        })
      }

      const output = await result.object
      writer.write({
        id: toolCallId,
        type: 'data-agent-plan',
        data: { status: 'done', summary: output.summary, agents: output.agents },
      })

      return `Prepared agent integration plan with ${output.agents.length} agents.`
    },
  })


