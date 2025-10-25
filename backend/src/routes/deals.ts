import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get deals for user
router.get('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const deals = await prisma.deal.findMany({
      where: { userId: req.user.userId },
      include: {
        client: { select: { id: true, name: true, company: true } },
        tasks: { select: { id: true, title: true, status: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(deals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch deals' });
  }
});

export default router;