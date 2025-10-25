import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get all tasks for user with filters
router.get('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { 
      projectId, 
      status, 
      assigneeId, 
      priority,
      type,
      search 
    } = req.query;

    const where: any = {
      OR: [
        { assigneeId: req.user.userId },
        { reporterId: req.user.userId },
        { project: { teams: { some: { userId: req.user.userId } } } }
      ]
    };

    if (projectId) where.projectId = parseInt(projectId as string);
    if (status) where.status = status;
    if (assigneeId) where.assigneeId = parseInt(assigneeId as string);
    if (priority) where.priority = priority;
    if (type) where.type = type;
    if (search) {
      where.OR = [
        { title: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
        { key: { contains: search as string, mode: 'insensitive' } }
      ];
    }

    const tasks = await prisma.task.findMany({
      where,
      include: {
        project: { select: { id: true, name: true, key: true } },
        assignee: { select: { id: true, name: true, email: true } },
        reporter: { select: { id: true, name: true, email: true } },
        column: { select: { id: true, name: true, color: true } },
        client: { select: { id: true, name: true, company: true } },
        deal: { select: { id: true, title: true, stage: true } },
        _count: { select: { comments: true, timeLogs: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(tasks);
  } catch (error) {
    console.error('Tasks fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// Get task by ID
router.get('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const task = await prisma.task.findFirst({
      where: { 
        id: parseInt(req.params.id),
        OR: [
          { assigneeId: req.user.userId },
          { reporterId: req.user.userId },
          { project: { teams: { some: { userId: req.user.userId } } } }
        ]
      },
      include: {
        project: { select: { id: true, name: true, key: true } },
        assignee: { select: { id: true, name: true, email: true, avatar: true } },
        reporter: { select: { id: true, name: true, email: true, avatar: true } },
        column: { select: { id: true, name: true, color: true } },
        client: { select: { id: true, name: true, company: true, email: true } },
        deal: { select: { id: true, title: true, stage: true, amount: true } },
        comments: {
          include: {
            user: { select: { id: true, name: true, email: true, avatar: true } }
          },
          orderBy: { createdAt: 'asc' }
        },
        timeLogs: {
          include: {
            user: { select: { id: true, name: true, email: true } }
          },
          orderBy: { date: 'desc' }
        },
        attachments: {
          include: {
            uploadedBy: { select: { id: true, name: true } }
          }
        }
      }
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch task' });
  }
});

// Create new task
router.post('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const {
      title,
      description,
      type = 'task',
      priority = 'medium',
      estimate,
      dueDate,
      projectId,
      assigneeId,
      columnId,
      clientId,
      dealId
    } = req.body;

    // Get project to generate task key
    const project = await prisma.project.findFirst({
      where: { 
        id: projectId,
        OR: [
          { userId: req.user.userId },
          { teams: { some: { userId: req.user.userId } } }
        ]
      }
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Generate task key (PROJ-123)
    const lastTask = await prisma.task.findFirst({
      where: { projectId },
      orderBy: { id: 'desc' }
    });

    const taskNumber = lastTask ? lastTask.id + 1 : 1;
    const key = `${project.key}-${taskNumber}`;

    const task = await prisma.task.create({
      data: {
        key,
        title,
        description,
        type,
        priority,
        estimate: estimate ? parseInt(estimate) : null,
        dueDate: dueDate ? new Date(dueDate) : null,
        status: 'todo',
        projectId,
        assigneeId: assigneeId || null,
        reporterId: req.user.userId,
        columnId: columnId || null,
        clientId: clientId || null,
        dealId: dealId || null
      },
      include: {
        project: { select: { id: true, name: true, key: true } },
        assignee: { select: { id: true, name: true, email: true } },
        reporter: { select: { id: true, name: true, email: true } },
        column: { select: { id: true, name: true, color: true } }
      }
    });

    res.status(201).json(task);
  } catch (error) {
    console.error('Task create error:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// Update task
router.put('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const {
      title,
      description,
      type,
      priority,
      status,
      estimate,
      timeSpent,
      dueDate,
      assigneeId,
      columnId,
      clientId,
      dealId
    } = req.body;

    const task = await prisma.task.updateMany({
      where: { 
        id: parseInt(req.params.id),
        OR: [
          { assigneeId: req.user.userId },
          { reporterId: req.user.userId },
          { project: { teams: { some: { userId: req.user.userId } } } }
        ]
      },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(type && { type }),
        ...(priority && { priority }),
        ...(status && { status }),
        ...(estimate !== undefined && { estimate: parseInt(estimate) }),
        ...(timeSpent !== undefined && { timeSpent: parseInt(timeSpent) }),
        ...(dueDate && { dueDate: new Date(dueDate) }),
        ...(assigneeId !== undefined && { assigneeId: assigneeId || null }),
        ...(columnId !== undefined && { columnId: columnId || null }),
        ...(clientId !== undefined && { clientId: clientId || null }),
        ...(dealId !== undefined && { dealId: dealId || null })
      }
    });

    if (task.count === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// Delete task
router.delete('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const task = await prisma.task.deleteMany({
      where: { 
        id: parseInt(req.params.id),
        OR: [
          { reporterId: req.user.userId },
          { project: { userId: req.user.userId } }
        ]
      }
    });

    if (task.count === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

export default router;