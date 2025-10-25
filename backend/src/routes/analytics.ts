import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get dashboard statistics
router.get('/dashboard', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const userId = req.user.userId;

    const [
      totalClients,
      totalOrders,
      totalRevenue,
      pendingOrders,
      completedOrders,
      recentOrders,
      clientStatusStats
    ] = await Promise.all([
      // Total clients
      prisma.client.count({ where: { userId } }),

      // Total orders
      prisma.order.count({ where: { userId } }),

      // Total revenue
      prisma.order.aggregate({
        where: { 
          userId,
          status: 'completed'
        },
        _sum: { amount: true }
      }),

      // Pending orders
      prisma.order.count({
        where: { 
          userId,
          status: 'pending'
        }
      }),

      // Completed orders
      prisma.order.count({
        where: { 
          userId,
          status: 'completed'
        }
      }),

      // Recent orders (last 7 days)
      prisma.order.findMany({
        where: {
          userId,
          createdAt: {
            gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
          }
        },
        include: {
          client: {
            select: { name: true }
          }
        },
        orderBy: { createdAt: 'desc' },
        take: 10
      }),

      // Client status statistics
      prisma.client.groupBy({
        by: ['status'],
        where: { userId },
        _count: { status: true }
      })
    ]);

    res.json({
      totalClients,
      totalOrders,
      totalRevenue: totalRevenue._sum.amount || 0,
      pendingOrders,
      completedOrders,
      recentOrders,
      clientStatusStats,
      conversionRate: totalOrders > 0 ? (completedOrders / totalOrders) * 100 : 0
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// Get sales data for charts
router.get('/sales', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const userId = req.user.userId;
    const { period = 'month' } = req.query;

    // Get orders for the last 30 days
    const orders = await prisma.order.findMany({
      where: {
        userId,
        createdAt: {
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        }
      },
      select: {
        amount: true,
        status: true,
        createdAt: true
      },
      orderBy: { createdAt: 'asc' }
    });

    // Group by day and status
    const salesData = orders.reduce((acc: any, order) => {
      const date = order.createdAt.toISOString().split('T')[0];
      
      if (!acc[date]) {
        acc[date] = {
          date,
          completed: 0,
          pending: 0,
          total: 0
        };
      }

      acc[date][order.status] += order.amount;
      acc[date].total += order.amount;

      return acc;
    }, {});

    const chartData = Object.values(salesData);

    res.json(chartData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sales data' });
  }
});

export default router;