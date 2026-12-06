/**
 * Support & Notification Service for SF Secret Menu
 *
 * 100% native Hanzo Base persistence (`sm_support_tickets` collection).
 * Zero third-party email relays or external webhooks.
 */

import { hanzoBase } from '@/integrations/hanzo-base/client';

interface EmailData {
  to: string;
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string;
}

interface SupportTicketData {
  name: string;
  email: string;
  subject: string;
  message: string;
  source: 'chat' | 'form' | 'whatsapp' | 'phone';
  userAgent?: string;
  url?: string;
  userId?: string;
  conversationHistory?: Array<{
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }>;
}

class EmailService {
  /**
   * Persist support ticket natively in Hanzo Base (`sm_support_tickets`).
   */
  async sendSupportTicket(ticketData: SupportTicketData): Promise<boolean> {
    try {
      const { error } = await hanzoBase.from('sm_support_tickets').insert({
        name: ticketData.name,
        email: ticketData.email,
        subject: `[SF Secret Menu Support] ${ticketData.subject}`,
        message: ticketData.message,
        source: ticketData.source,
        url: ticketData.url || (typeof window !== 'undefined' ? window.location.href : ''),
        user_agent:
          ticketData.userAgent ||
          (typeof navigator !== 'undefined' ? navigator.userAgent : ''),
        user_id: ticketData.userId || '',
        status: 'open',
        conversation_history: (ticketData.conversationHistory || []).map((msg) => ({
          role: msg.role,
          content: msg.content,
          timestamp:
            msg.timestamp instanceof Date
              ? msg.timestamp.toISOString()
              : String(msg.timestamp),
        })),
        metadata: {
          submitted_at: new Date().toISOString(),
          origin: typeof window !== 'undefined' ? window.location.origin : '',
        },
      });

      if (error) {
        console.error('Hanzo Base support ticket error:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Failed to submit support ticket to Hanzo Base:', error);
      return false;
    }
  }

  /**
   * Escalate chat conversation to human support via Hanzo Base.
   */
  async sendChatConversation(
    customerEmail: string,
    customerName: string,
    conversation: Array<{ role: 'user' | 'assistant'; content: string; timestamp: Date }>,
    reason: string = 'Chat assistance needed'
  ): Promise<boolean> {
    return this.sendSupportTicket({
      name: customerName,
      email: customerEmail,
      subject: `Chat Conversation - ${reason}`,
      message: 'Customer requested human support during chat conversation.',
      source: 'chat',
      conversationHistory: conversation,
      url: typeof window !== 'undefined' ? window.location.href : '',
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    });
  }

  /**
   * Escalate AI assistance request via Hanzo Base.
   */
  async sendAIAssistanceRequest(
    issue: string,
    context: string,
    userEmail?: string,
    userName?: string
  ): Promise<boolean> {
    return this.sendSupportTicket({
      name: userName || 'Anonymous',
      email: userEmail || 'no-email@secretmenusf.com',
      subject: `AI Assistance Request - ${issue}`,
      message: `AI assistant needs human support:\n\nIssue: ${issue}\n\nContext: ${context}`,
      source: 'chat',
      url: typeof window !== 'undefined' ? window.location.href : '',
    });
  }

  /**
   * Submit contact form natively to Hanzo Base.
   */
  async sendContactForm(
    name: string,
    email: string,
    subject: string,
    message: string
  ): Promise<boolean> {
    return this.sendSupportTicket({
      name,
      email,
      subject,
      message,
      source: 'form',
      url: typeof window !== 'undefined' ? window.location.href : '',
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    });
  }
}

export const emailService = new EmailService();
export { EmailService };
export type { SupportTicketData, EmailData };
