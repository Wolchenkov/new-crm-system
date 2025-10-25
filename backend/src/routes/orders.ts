import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get all orders for authenticated user
router.get('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.userId },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            email: true,
            company: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Create new order
router.post('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { title, description, amount, status, deadline, clientId } = req.body;

    // Verify client belongs to user
    const client = await prisma.client.findFirst({
      where: { 
        id: clientId,
        userId: req.user.userId 
      }
    });

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    const order = await prisma.order.create({
      data: {
        title,
        description,
        amount: parseFloat(amount),
        status: status || 'pending',
        deadline: deadline ? new Date(deadline) : null,
        clientId,
        userId: req.user.userId
      },
      include: {
        client: true
      }
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Update order
router.put('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { title, description, amount, status, deadline } = req.body;

    const order = await prisma.order.updateMany({
      where: { 
        id: parseInt(req.params.id),
        userId: req.user.userId 
      },
      data: {
        title,
        description,
        amount: amount ? parseFloat(amount) : undefined,
        status,
        deadline: deadline ? new Date(deadline) : null
      }
    });

    if (order.count === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order' });
  }
});

// Delete order
router.delete('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const order = await prisma.order.deleteMany({
      where: { 
        id: parseInt(req.params.id),
        userId: req.user.userId 
      }
    });

    if (order.count === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete order' });
  }
});

export default router;