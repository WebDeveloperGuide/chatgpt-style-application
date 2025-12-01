import { Router } from 'express';
import { SessionController } from '../controllers/session.controller.js';

const router = Router();
const controller = new SessionController();

router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/:sessionId', controller.getById);
router.delete('/:sessionId', controller.delete);
router.post('/:sessionId/messages', controller.addMessage);
router.patch('/:sessionId/messages/:messageId/feedback', controller.updateFeedback);

export { router as sessionRoutes };
