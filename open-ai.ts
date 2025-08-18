import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY environment variable must be set");
}

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
});

export interface TicketSummaryRequest {
  title: string;
  description: string;
  category: string;
  priority: string;
}

export interface TicketSummary {
  issue: string;
  impact: string;
  priority: string;
  suggestedAction: string;
}

export async function summarizeTicket(ticket: TicketSummaryRequest): Promise<string> {
  try {
    // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are a support ticket analysis expert. Analyze support tickets and provide concise summaries with the following structure:

**Issue:** Brief description of the problem
**Impact:** Who/what is affected and severity 
**Priority:** Urgency level and reasoning
**Suggested Action:** Immediate next steps for resolution

Keep the summary under 150 words and make it actionable for support teams. Respond in JSON format with the fields: issue, impact, priority, suggestedAction.`,
        },
        {
          role: "user",
          content: `Title: ${ticket.title}
Description: ${ticket.description}
Category: ${ticket.category}
Priority: ${ticket.priority}

Please analyze this support ticket and provide a structured summary.`,
        },
      ],
      response_format: { type: "json_object" },
      max_tokens: 200,
    });

    const result = JSON.parse(response.choices[0].message.content || '{}') as TicketSummary;
    
    return `**Issue:** ${result.issue} **Impact:** ${result.impact} **Priority:** ${result.priority} **Suggested Action:** ${result.suggestedAction}`;
  } catch (error) {
    console.error('Error summarizing ticket with OpenAI:', error);
    throw new Error(`Failed to generate AI summary: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
