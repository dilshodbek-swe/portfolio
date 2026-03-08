import { Router } from 'express';
import { getBlogById, listBlogs } from '../controllers/blogs.controller.js';

const router = Router();

router.get('/', listBlogs);
router.get('/:id', getBlogById);

export default router;
