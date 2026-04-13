import { Router } from 'express';
import * as ticketController from '../controllers/ticketController.js';
import { isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', ticketController.listTickets);
router.get('/:id', ticketController.getTicketById);
router.post('/', ticketController.createTicket);
router.put('/:id', isAdmin, ticketController.updateTicket);
router.patch('/:id/status', ticketController.updateTicketStatus);
router.delete('/:id', isAdmin, ticketController.deleteTicket);

export default router;
