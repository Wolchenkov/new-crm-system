import React from 'react';
import { Clock, TrendingUp, Calendar, Target } from 'lucide-react';
import TimeTracker from '../Tasks/TimeTracker';

const TimeTrackingDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Всего времени',
      value: '24ч 30м',
      change: '+2ч',
      icon: Clock,
      color: 'blue'
    },
    {
      title: 'Продуктивность',
      value: '78%',
      change: '+5%',
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Задач выполнено',
      value: '12',
      change: '+3',
      icon: Target,
      color: 'purple'
    },
    {
      title: 'Рабочих дней',
      value: '5',
      change: '',
      icon: Calendar,
      color: 'orange'
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Статистика */}
      <div className="lg:col-span-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="card p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <div className="flex items-baseline space-x-2">
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      {stat.change && (
                        <span className="text-sm text-green-600 font-medium">
                          {stat.change}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                    <Icon size={24} className={`text-${stat.color}-600`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* График продуктивности */}
        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Продуктивность по дням
          </h3>
          <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">График будет здесь</p>
          </div>
        </div>
      </div>

      {/* Трекер времени */}
      <div>
        <TimeTracker />
      </div>
    </div>
  );
};

export default TimeTrackingDashboard;