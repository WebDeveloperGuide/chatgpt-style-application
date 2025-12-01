import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Message, Session } from '@chat-app/shared';
import { api } from '@/lib/api';

export function useChat(sessionId?: string) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string | undefined>(sessionId);

  const fetchSessions = useCallback(async () => {
    try {
      const { sessions } = await api.getSessions();
      setSessions(sessions);
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
    }
  }, []);

  const loadSession = useCallback(async (id: string) => {
    try {
      const { session } = await api.getSession(id);
      setMessages(session.messages);
      setCurrentSessionId(id);
    } catch (error) {
      console.error('Failed to load session:', error);
      navigate('/');
    }
  }, [navigate]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  useEffect(() => {
    if (sessionId) {
      loadSession(sessionId);
    } else {
      setMessages([]);
      setCurrentSessionId(undefined);
    }
  }, [sessionId, loadSession]);

  const startNewChat = useCallback(async () => {
    setMessages([]);
    setCurrentSessionId(undefined);
    navigate('/');
  }, [navigate]);

  const deleteSession = useCallback(async (id: string) => {
    try {
      await api.deleteSession(id);
      setSessions((prev) => prev.filter((s) => s.id !== id));
      if (currentSessionId === id) {
        setMessages([]);
        setCurrentSessionId(undefined);
        navigate('/');
      }
    } catch (error) {
      console.error('Failed to delete session:', error);
    }
  }, [currentSessionId, navigate]);

  const sendMessage = useCallback(async (question: string) => {
    setIsLoading(true);
    try {
      let activeSessionId = currentSessionId;

      if (!activeSessionId) {
        const { session } = await api.createSession();
        activeSessionId = session.id;
        setCurrentSessionId(activeSessionId);
        navigate(`/chat/${activeSessionId}`, { replace: true });
      }

      const userMessage: Message = {
        id: `temp-${Date.now()}`,
        role: 'user',
        content: question,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMessage]);

      const { message } = await api.askQuestion(activeSessionId, question);
      setMessages((prev) => [...prev.slice(0, -1), { ...userMessage, id: `user-${Date.now()}` }, message]);
      fetchSessions();
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsLoading(false);
    }
  }, [currentSessionId, navigate, fetchSessions]);

  const updateFeedback = useCallback(async (messageId: string, feedback: 'like' | 'dislike' | null) => {
    if (!currentSessionId) return;
    try {
      await api.updateFeedback(currentSessionId, messageId, feedback);
      setMessages((prev) =>
        prev.map((m) => (m.id === messageId ? { ...m, feedback } : m))
      );
    } catch (error) {
      console.error('Failed to update feedback:', error);
    }
  }, [currentSessionId]);

  return {
    messages,
    sessions,
    isLoading,
    currentSessionId,
    sendMessage,
    startNewChat,
    deleteSession,
    loadSession,
    updateFeedback,
  };
}

