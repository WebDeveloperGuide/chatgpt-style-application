import type {
  AskQuestionResponse,
  CreateSessionResponse,
  SessionHistoryResponse,
  SessionsResponse,
} from '@chat-app/shared';

const API_BASE = '/api';

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API Error: ${res.statusText}`);
  return res.json();
}

export const api = {
  createSession: () => request<CreateSessionResponse>('/sessions', { method: 'POST' }),

  getSessions: () => request<SessionsResponse>('/sessions'),

  getSession: (sessionId: string) => request<SessionHistoryResponse>(`/sessions/${sessionId}`),

  deleteSession: (sessionId: string) => request(`/sessions/${sessionId}`, { method: 'DELETE' }),

  askQuestion: (sessionId: string, question: string) =>
    request<AskQuestionResponse>(`/sessions/${sessionId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ question }),
    }),

  updateFeedback: (sessionId: string, messageId: string, feedback: 'like' | 'dislike' | null) =>
    request(`/sessions/${sessionId}/messages/${messageId}/feedback`, {
      method: 'PATCH',
      body: JSON.stringify({ feedback }),
    }),
};

