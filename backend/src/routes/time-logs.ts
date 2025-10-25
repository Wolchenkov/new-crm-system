import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Log time for task
router.post('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { taskId, hours, comment, date } = req.body;

    // Verify task access
    const task = await prisma.task.findFirst({
      where: { 
        id: taskId,
        OR: [
          { assigneeId: req.user.userId },
          { reporterId: req.user.userId },
          { project: { teams: { some: { userId: req.user.userId } } } }
        ]
      }
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const timeLog = await prisma.timeLog.create({
      data: {
        taskId,
        userId: req.user.userId,
        hours: parseFloat(hours),
        comment,
        date: date ? new Date(date) : new Date()
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        task: { select: { id: true, title: true, key: true } }
      }
    });

    // Update task total time spent
    const totalTime = await prisma.timeLog.aggregate({
      where: { taskId },
      _sum: { hours: true }
    });

    await prisma.task.update({
      where: { id: taskId },
      data: { timeSpent: Math.round(totalTime._sum.hours || 0) }
    });

    res.status(201).json(timeLog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to log time' });
  }
});

// Get time logs for task
router.get('/task/:taskId', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const timeLogs = await prisma.timeLog.findMany({
      where: { 
        taskId: parseInt(req.params.taskId),
        task: {
          OR: [
            { assigneeId: req.user.userId },
            { reporterId: req.user.userId },
            { project: { teams: { some: { userId: req.user.userId } } } }
          ]
        }
      },
      include: {
        user: { select: { id: true, name: true, email: true, avatar: true } }
      },
      orderBy: { date: 'desc' }
    });

    res.json(timeLogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch time logs' });
  }
});

// Get user's time logs
router.get('/user/:userId', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const where: any = { userId: parseInt(req.params.userId) };
    
    if (startDate && endDate) {
      where.date = {
        gte: new Date(startDate as string),
        lte: new Date(endDate as string)
      };
    }

    const timeLogs = await prisma.timeLog.findMany({
      where,
      include: {
        task: {
          include: {
            project: { select: { id: true, name: true, key: true } }
          }
        }
      },
      orderBy: { date: 'desc' }
    });

    res.json(timeLogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch time logs' });
  }
});

export default router;