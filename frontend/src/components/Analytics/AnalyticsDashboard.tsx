import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, DollarSign, ShoppingCart, Calendar, Target, PieChart, BarChart3, Download, Filter } from 'lucide-react';

interface AnalyticsData {
  revenue: {
    current: number;
    previous: number;
    growth: number;
  };
  clients: {
    total: number;
    new: number;
    active: number;
  };
  deals: {
    total: number;
    won: number;
    conversion: number;
  };
  tasks: {
    total: number;
    completed: number;
    overdue: number;
  };
  charts: {
    revenueByMonth: { month: string; revenue: number }[];
    dealsByStatus: { status: string; count: number; color: string }[];
    clientAcquisition: { month: string; newClients: number }[];
  };
}

const AnalyticsDashboard: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalyticsData();
  }, [timeRange]);

  const loadAnalyticsData = async () => {
    setLoading(true);
    
    // Мок данные аналитики
    const mockData: AnalyticsData = {
      revenue: {
        current: 2450000,
        previous: 1980000,
        growth: 23.7
      },
      clients: {
        total: 156,
        new: 24,
        active: 128
      },
      deals: {
        total: 89,
        won: 54,
        conversion: 60.7
      },
      tasks: {
        total: 234,
        completed: 189,
        overdue: 12
      },
      charts: {
        revenueByMonth: [
          { month: 'Янв', revenue: 1200000 },
          { month: 'Фев', revenue: 1350000 },
          { month: 'Мар', revenue: 980000 },
          { month: 'Апр', revenue: 1650000 },
          { month: 'Май', revenue: 1420000 },
          { month: 'Июн', revenue: 1890000 },
          { month: 'Июл', revenue: 1560000 },
          { month: 'Авг', revenue: 1980000 },
          { month: 'Сен', revenue: 1760000 },
          { month: 'Окт', revenue: 2450000 },
        ],
        dealsByStatus: [
          { status: 'Выиграно', count: 54, color: '#10b981' },
          { status: 'В работе', count: 23, color: '#f59e0b' },
          { status: 'Проиграно', count: 12, color: '#ef4444' },
        ],
        clientAcquisition: [
          { month: 'Янв', newClients: 8 },
          { month: 'Фев', newClients: 12 },
          { month: 'Мар', newClients: 6 },
          { month: 'Апр', newClients: 15 },
          { month: 'Май', newClients: 11 },
          { month: 'Июн', newClients: 18 },
          { month: 'Июл', newClients: 14 },
          { month: 'Авг', newClients: 16 },
          { month: 'Сен', newClients: 13 },
          { month: 'Окт', newClients: 24 },
        ]
      }
    };

    setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 1000);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';
  };

  const getGrowthColor = (growth: number) => {
    return growth >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const getGrowthIcon = (growth: number) => {
    return growth >= 0 ? '↗' : '↘';
  };

  if (loading || !data) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg text-gray-600">Загрузка аналитики...</div>
        </div>
      </div>
    );
  }

  const maxRevenue = Math.max(...data.charts.revenueByMonth.map(d => d.revenue));
  const maxClients = Math.max(...data.charts.clientAcquisition.map(d => d.newClients));

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Аналитика</h1>
          <p className="text-gray-600 mt-2">Статистика и ключевые метрики бизнеса</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="week">Неделя</option>
            <option value="month">Месяц</option>
            <option value="quarter">Квартал</option>
            <option value="year">Год</option>
          </select>
          <button className="btn btn-primary">
            <Download size={18} className="mr-2" />
            Экспорт
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {/* Revenue Card */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Выручка</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(data.revenue.current)}
              </p>
              <div className={`flex items-center mt-2 text-sm ${getGrowthColor(data.revenue.growth)}`}>
                <span className="mr-1">{getGrowthIcon(data.revenue.growth)}</span>
                <span>{data.revenue.growth}% за период</span>
              </div>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign size={24} className="text-green-600" />
            </div>
          </div>
        </div>

        {/* Clients Card */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Клиенты</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{data.clients.total}</p>
              <div className="flex items-center mt-2 text-sm text-gray-600">
                <span>+{data.clients.new} новых</span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        {/* Deals Card */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Сделки</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{data.deals.won}/{data.deals.total}</p>
              <div className="flex items-center mt-2 text-sm text-gray-600">
                <span>Конверсия: {data.deals.conversion}%</span>
              </div>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Target size={24} className="text-purple-600" />
            </div>
          </div>
        </div>

        {/* Tasks Card */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Задачи</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{data.tasks.completed}/{data.tasks.total}</p>
              <div className="flex items-center mt-2 text-sm text-gray-600">
                <span>Просрочено: {data.tasks.overdue}</span>
              </div>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <TrendingUp size={24} className="text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Динамика выручки</h3>
            <BarChart3 size={20} className="text-gray-400" />
          </div>
          <div className="h-64">
            <div className="flex items-end justify-between h-48 space-x-1">
              {data.charts.revenueByMonth.map((item, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div
                    className="w-full bg-gradient-to-t from-primary-500 to-primary-600 rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: `${(item.revenue / maxRevenue) * 100}%` }}
                  />
                  <div className="text-xs text-gray-500 mt-2">{item.month}</div>
                  <div className="text-xs font-medium text-gray-900 mt-1">
                    {formatCurrency(item.revenue)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deals Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Статус сделок</h3>
            <PieChart size={20} className="text-gray-400" />
          </div>
          <div className="h-64">
            <div className="flex items-center justify-center h-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                {/* Pie Chart Visualization */}
                <div className="flex items-center justify-center">
                  <div className="relative w-32 h-32">
                    {data.charts.dealsByStatus.map((item, index, array) => {
                      const total = array.reduce((sum, d) => sum + d.count, 0);
                      const percentage = (item.count / total) * 100;
                      const offset = array.slice(0, index).reduce((sum, d) => sum + (d.count / total) * 100, 0);
                      
                      return (
                        <div
                          key={item.status}
                          className="absolute top-0 left-0 w-full h-full rounded-full"
                          style={{
                            background: `conic-gradient(${item.color} 0% ${percentage}%, transparent ${percentage}% 100%)`,
                            mask: `radial-gradient(transparent 50%, black 51%)`,
                            WebkitMask: `radial-gradient(transparent 50%, black 51%)`,
                            transform: `rotate(${offset * 3.6}deg)`
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
                
                {/* Legend */}
                <div className="space-y-3">
                  {data.charts.dealsByStatus.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div
                        className="w-4 h-4 rounded mr-3"
                        style={{ backgroundColor: item.color }}
                      />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{item.status}</div>
                        <div className="text-xs text-gray-500">{item.count} сделок</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Client Acquisition */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Привлечение клиентов</h3>
            <Users size={20} className="text-gray-400" />
          </div>
          <div className="h-64">
            <div className="flex items-end justify-between h-48 space-x-1">
              {data.charts.clientAcquisition.map((item, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div
                    className="w-full bg-gradient-to-t from-green-500 to-green-600 rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: `${(item.newClients / maxClients) * 100}%` }}
                  />
                  <div className="text-xs text-gray-500 mt-2">{item.month}</div>
                  <div className="text-xs font-medium text-gray-900 mt-1">
                    {item.newClients} клиентов
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Ключевые метрики</h3>
            <TrendingUp size={20} className="text-gray-400" />
          </div>
          <div className="h-64 space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Продуктивность команды</span>
                <span className="font-semibold">78%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }} />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Удовлетворенность клиентов</span>
                <span className="font-semibold">92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }} />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Выполнение сроков</span>
                <span className="font-semibold">85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Рост базы клиентов</span>
                <span className="font-semibold">15%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '15%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;