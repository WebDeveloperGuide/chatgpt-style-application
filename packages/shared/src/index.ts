export interface Session {
  id: string;
  title: string;
  createdAt: string;
}

export interface TableData {
  headers: string[];
  rows: Record<string, string | number>[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  tableData?: TableData;
  feedback?: 'like' | 'dislike' | null;
  createdAt: string;
}

export interface ChatSession extends Session {
  messages: Message[];
}

export interface CreateSessionResponse {
  session: Session;
}

export interface AskQuestionRequest {
  sessionId: string;
  question: string;
}

export interface AskQuestionResponse {
  message: Message;
}

export interface SessionsResponse {
  sessions: Session[];
}

export interface SessionHistoryResponse {
  session: ChatSession;
}

export interface FeedbackRequest {
  sessionId: string;
  messageId: string;
  feedback: 'like' | 'dislike' | null;
}

