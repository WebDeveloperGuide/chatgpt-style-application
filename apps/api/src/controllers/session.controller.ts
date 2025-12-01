import type { Request, Response } from 'express';
import type { AskQuestionRequest, FeedbackRequest } from '@chat-app/shared';
import { SessionService } from '../services/session.service.js';

const sessionService = new SessionService();

export class SessionController {
  create = (_req: Request, res: Response) => {
    const session = sessionService.createSession();
    res.json({ session: { id: session.id, title: session.title, createdAt: session.createdAt } });
  };

  getAll = (_req: Request, res: Response) => {
    const sessions = sessionService.getAllSessions();
    res.json({ sessions });
  };

  getById = (req: Request, res: Response) => {
    const session = sessionService.getSession(req.params.sessionId);
    if (!session) {
      res.status(404).json({ error: 'Session not found' });
      return;
    }
    res.json({ session });
  };

  delete = (req: Request, res: Response) => {
    const success = sessionService.deleteSession(req.params.sessionId);
    if (!success) {
      res.status(404).json({ error: 'Session not found' });
      return;
    }
    res.json({ success: true });
  };

  addMessage = (req: Request, res: Response) => {
    const { sessionId } = req.params;
    const { question } = req.body as AskQuestionRequest;

    const message = sessionService.addMessage(sessionId, question);
    if (!message) {
      res.status(404).json({ error: 'Session not found' });
      return;
    }
    res.json({ message });
  };

  updateFeedback = (req: Request, res: Response) => {
    const { sessionId, messageId } = req.params;
    const { feedback } = req.body as FeedbackRequest;

    const success = sessionService.updateFeedback(sessionId, messageId, feedback);
    if (!success) {
      res.status(404).json({ error: 'Session or message not found' });
      return;
    }
    res.json({ success: true });
  };
}

