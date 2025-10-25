import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get all clients for authenticated user
router.get('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const clients = await prisma.client.findMany({
      where: { userId: req.user.userId },
      include: {
        orders: {
          select: {
            id: true,
            title: true,
            status: true,
            amount: true,
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch clients' });
  }
});

// Get client by ID
router.get('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const client = await prisma.client.findFirst({
      where: { 
        id: parseInt(req.params.id),
        userId: req.user.userId 
      },
      include: {
        orders: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json(client);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch client' });
  }
});

// Create new client
router.post('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { name, email, phone, company, status } = req.body;

    const client = await prisma.client.create({
      data: {
        name,
        email,
        phone,
        company,
        status: status || 'active',
        userId: req.user.userId
      }
    });

    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create client' });
  }
});

// Update client
router.put('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { name, email, phone, company, status } = req.body;

    const client = await prisma.client.updateMany({
      where: { 
        id: parseInt(req.params.id),
        userId: req.user.userId 
      },
      data: {
        name,
        email,
        phone,
        company,
        status
      }
    });

    if (client.count === 0) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json({ message: 'Client updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update client' });
  }
});

// Delete client
router.delete('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const client = await prisma.client.deleteMany({
      where: { 
        id: parseInt(req.params.id),
        userId: req.user.userId 
      }
    });

    if (client.count === 0) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json({ message: 'Client deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete client' });
  }
});

export default router;