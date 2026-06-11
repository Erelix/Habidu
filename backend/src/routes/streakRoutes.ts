import { Router } from 'express';
import * as streakController from '../controllers/streakController';

const router = Router();

router.get('/', streakController.getStreaks);

export default router;
