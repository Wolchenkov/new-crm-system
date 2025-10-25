import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get teams for project
router.get('/project/:projectId', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const teams = await prisma.team.findMany({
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
        members: {
          include: {
            user: { select: { id: true, name: true, email: true, avatar: true } }
          }
        }
      }
    });

    res.json(teams);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch teams' });
  }
});

export default router;