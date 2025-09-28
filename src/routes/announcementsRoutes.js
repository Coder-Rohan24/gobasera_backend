import { Router } from 'express';
import { getAll, create, updateStatus, addComment, reactAnnouncement } from '../controllers/announcementsController.js';

const router = Router();

router.get('/', getAll);
router.post('/', create);
router.patch('/:id', updateStatus);
router.post('/:id/comments', addComment);
router.post('/:id/react', reactAnnouncement);

export default router;
