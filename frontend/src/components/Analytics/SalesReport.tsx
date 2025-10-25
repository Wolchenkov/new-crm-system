import React from 'react';
import { Download, Printer, Mail, Calendar, User, Building } from 'lucide-react';

const SalesReport: React.FC = () => {
  const salesData = [
    {
      id: 1,
      client: 'ТехноКорп',
      manager: 'Иван Петров',
      amount: 1250000,
      date: '2024-10-15',
      status: 'Завершена',
      product: 'CRM система'
    },
    {
      id: 2,
      client: 'Стартап Инновейшн',
      manager: 'Мария Сидорова',
      amount: 450000,
      date: '2024-10-18',
      status: 'Завершена',
      product: 'Мобильное приложение'
    },
    {
      id: 3,
      client: 'Глобал Трейд',
      manager: 'Алексей Козлов',
      amount: 780000,
      date: '2024-10-20',
      status: 'В работе',
      product: 'Веб-портал'
    },
    {
      id: 4,
      client: 'Финтех Лаб',
      manager: 'Ольга Иванова',
      amount: 920000,
      date: '2024-10-22',
      status: 'Завершена',
      product: 'Платежная система'
    },
    {
      id: 5,
      client: 'Ритейл Про',
      manager: 'Сергей Васильев',
      amount: 650000,
      date: '2024-10-24',
      status: 'На согласовании',
      product: 'Система учета'
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'Завершена': 'bg-green-100 text-green-800',
      'В работе': 'bg-blue-100 text-blue-800',
      'На согласовании': 'bg-yellow-100 text-yellow-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const totalRevenue = salesData.reduce((sum, sale) => sum + sale.amount, 0);
  const completedDeals = salesData.filter(sale => sale.status === 'Завершена').length;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Отчет по продажам</h1>
          <p className="text-gray-600 mt-2">Октябрь 2024 • Детальная аналитика сделок</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn btn-secondary">
            <Printer size={18} className="mr-2" />
            Печать
          </button>
          <button className="btn btn-secondary">
            <Mail size={18} className="mr-2" />
            Отправить
          </button>
          <button className="btn btn-primary">
            <Download size={18} className="mr-2" />
            Экспорт PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Общая выручка</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Building size={24} className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Количество сделок</p>
              <p className="text-2xl font-bold text-gray-900">{salesData.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <User size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Завершенные сделки</p>
              <p className="text-2xl font-bold text-gray-900">{completedDeals}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Calendar size={24} className="text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Конверсия</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round((completedDeals / salesData.length) * 100)}%
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <Download size={24} className="text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Sales Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Детализация сделок</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Клиент</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Менеджер</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Продукт</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Сумма</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Дата</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {salesData.map((sale) => (
              <tr key={sale.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">#{sale.id}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{sale.client}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">{sale.manager}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">{sale.product}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-gray-900">{formatCurrency(sale.amount)}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {new Date(sale.date).toLocaleDateString('ru-RU')}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(sale.status)}`}>
                    {sale.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesReport;