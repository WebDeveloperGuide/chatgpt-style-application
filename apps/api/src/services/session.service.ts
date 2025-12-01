import type { ChatSession, Message } from '@chat-app/shared';
import { mockData } from '../data/mock.js';
import { generateId } from '../utils/id.js';

const sessions = new Map<string, ChatSession>();

export class SessionService {
  createSession(): ChatSession {
    const id = generateId();
    const session: ChatSession = {
      id,
      title: 'New Chat',
      createdAt: new Date().toISOString(),
      messages: [],
    };
    sessions.set(id, session);
    return session;
  }

  getAllSessions() {
    return Array.from(sessions.values())
      .map(({ id, title, createdAt }) => ({ id, title, createdAt }))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getSession(id: string): ChatSession | undefined {
    return sessions.get(id);
  }

  deleteSession(id: string): boolean {
    return sessions.delete(id);
  }

  addMessage(sessionId: string, question: string): Message | null {
    const session = sessions.get(sessionId);
    if (!session) return null;

    // Add user message
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: question,
      createdAt: new Date().toISOString(),
    };
    session.messages.push(userMessage);

    // Update title on first message
    if (session.messages.length === 1) {
      session.title = this.generateTitle(question);
    }

    // Generate assistant response
    const assistantMessage = mockData.generateResponse();
    session.messages.push(assistantMessage);

    return assistantMessage;
  }

  updateFeedback(sessionId: string, messageId: string, feedback: 'like' | 'dislike' | null): boolean {
    const session = sessions.get(sessionId);
    if (!session) return false;

    const message = session.messages.find((m) => m.id === messageId);
    if (!message) return false;

    message.feedback = feedback;
    return true;
  }

  private generateTitle(question: string): string {
    const words = question.split(' ').slice(0, 4);
    return words.join(' ') + (question.split(' ').length > 4 ? '...' : '');
  }
}

