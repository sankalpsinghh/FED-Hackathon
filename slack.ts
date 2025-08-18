import { WebClient, type ChatPostMessageArguments } from "@slack/web-api";

if (!process.env.SLACK_BOT_TOKEN) {
  throw new Error("SLACK_BOT_TOKEN environment variable must be set");
}

if (!process.env.SLACK_CHANNEL_ID) {
  throw new Error("SLACK_CHANNEL_ID environment variable must be set");
}

const slack = new WebClient(process.env.SLACK_BOT_TOKEN);

export interface TicketSlackMessage {
  ticketId: string;
  title: string;
  priority: string;
  category: string;
  aiSummary: string;
  email: string;
}

export async function sendTicketToSlack(ticket: TicketSlackMessage): Promise<string> {
  try {
    const priorityEmoji = {
      urgent: '🚨',
      high: '⚠️',
      medium: '📋',
      low: '📝',
    }[ticket.priority.toLowerCase()] || '📋';

    const categoryColor = {
      bug: '#EF4444',
      feature: '#10B981',
      support: '#3B82F6',
      billing: '#F59E0B',
    }[ticket.category.toLowerCase()] || '#3B82F6';

    const message: ChatPostMessageArguments = {
      channel: process.env.SLACK_CHANNEL_ID,
      text: `${priorityEmoji} New ${ticket.priority} Priority Ticket: ${ticket.title}`,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `${priorityEmoji} *${ticket.title}* (#${ticket.ticketId.slice(-6).toUpperCase()})\n*Category:* ${ticket.category.toUpperCase()} | *Priority:* ${ticket.priority.toUpperCase()} | *From:* ${ticket.email}`,
          },
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `🤖 *AI Summary:*\n${ticket.aiSummary}`,
          },
        },
        {
          type: 'actions',
          elements: [
            {
              type: 'button',
              text: {
                type: 'plain_text',
                text: 'View Ticket',
              },
              style: 'primary',
              url: `${process.env.FRONTEND_URL || 'http://localhost:5000'}?ticket=${ticket.ticketId}`,
            },
          ],
        },
      ],
      attachments: [
        {
          color: categoryColor,
          fallback: `New ${ticket.priority} priority ticket: ${ticket.title}`,
        },
      ],
    };

    const response = await slack.chat.postMessage(message);
    
    if (!response.ok) {
      throw new Error(`Slack API error: ${response.error}`);
    }

    return response.ts || '';
  } catch (error) {
    console.error('Error sending ticket to Slack:', error);
    throw new Error(`Failed to send to Slack: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
