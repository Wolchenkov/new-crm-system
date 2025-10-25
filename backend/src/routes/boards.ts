import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get boards for project
router.get('/project/:projectId', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const boards = await prisma.board.findMany({
      where: {
        projectId: parseInt(req.params.projectId),
        project: {
          OR: [
            { userId: req.user.userId },
            { teams: { some: { userId: req.user.userId } } }
          ]
        }
      },
      include: {
        columns: {
          include: {
            tasks: {
              include: {
                assignee: { select: { id: true, name: true, avatar: true } },
                _count: { select: { comments: true, timeLogs: true } }
              },
              orderBy: { createdAt: 'asc' }
            }
          },
          orderBy: { order: 'asc' }
        }
      }
    });

    res.json(boards);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch boards' });
  }
});

export default router;