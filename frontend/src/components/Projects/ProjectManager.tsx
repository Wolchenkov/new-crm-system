import React, { useState, useEffect } from 'react';
import { Plus, Users, Calendar, Target, ArrowUpRight, MoreVertical } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
  progress: number;
  startDate: string;
  endDate: string;
  client: {
    id: string;
    name: string;
    logo?: string;
  };
  team: {
    id: string;
    name: string;
    avatar?: string;
  }[];
  tasks: {
    total: number;
    completed: number;
  };
  budget: {
    planned: number;
    spent: number;
    currency: string;
  };
}

const ProjectManager: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'on-hold'>('all');

  useEffect(() => {
    // Мок данные проектов
    const mockProjects: Project[] = [
      {
        id: '1',
        name: 'Разработка CRM системы',
        description: 'Создание современной CRM системы с аналитикой и отчетностью',
        status: 'active',
        progress: 75,
        startDate: '2024-01-15',
        endDate: '2024-06-30',
        client: {
          id: '1',
          name: 'ТехноКорп',
          logo: '🏢'
        },
        team: [
          { id: '1', name: 'Иван И.', avatar: '👨‍💻' },
          { id: '2', name: 'Анна С.', avatar: '👩‍💻' },
          { id: '3', name: 'Петр П.', avatar: '👨‍💼' }
        ],
        tasks: { total: 24, completed: 18 },
        budget: { planned: 500000, spent: 375000, currency: '₽' }
      },
      {
        id: '2',
        name: 'Мобильное приложение',
        description: 'Разработка кроссплатформенного мобильного приложения',
        status: 'active',
        progress: 45,
        startDate: '2024-03-01',
        endDate: '2024-09-15',
        client: {
          id: '2',
          name: 'Стартап Инновейшн',
          logo: '🚀'
        },
        team: [
          { id: '4', name: 'Мария К.', avatar: '👩‍🎨' },
          { id: '5', name: 'Алексей В.', avatar: '👨‍💻' }
        ],
        tasks: { total: 18, completed: 8 },
        budget: { planned: 300000, spent: 135000, currency: '₽' }
      },
      {
        id: '3',
        name: 'Веб-портал',
        description: 'Создание корпоративного веб-портала',
        status: 'completed',
        progress: 100,
        startDate: '2023-11-01',
        endDate: '2024-02-28',
        client: {
          id: '3',
          name: 'Глобал Трейд',
          logo: '🌐'
        },
        team: [
          { id: '1', name: 'Иван И.', avatar: '👨‍💻' },
          { id: '6', name: 'Ольга М.', avatar: '👩‍💼' }
        ],
        tasks: { total: 32, completed: 32 },
        budget: { planned: 400000, spent: 380000, currency: '₽' }
      }
    ];

    setProjects(mockProjects);
  }, []);

  const filteredProjects = projects.filter(project => 
    filter === 'all' || project.status === filter
  );

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800 border-green-200',
      completed: 'bg-blue-100 text-blue-800 border-blue-200',
      'on-hold': 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    return colors[status as keyof typeof colors] || colors.active;
  };

  const getStatusText = (status: string) => {
    const texts = {
      active: 'Активный',
      completed: 'Завершен',
      'on-hold': 'На паузе'
    };
    return texts[status as keyof typeof texts] || status;
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Проекты</h1>
          <p className="text-gray-600 mt-2">Управление проектами и командами</p>
        </div>
        <button className="btn btn-primary shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
          <Plus size={18} className="mr-2" />
          Новый проект
        </button>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Всего проектов</p>
              <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Target size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Активные</p>
              <p className="text-2xl font-bold text-gray-900">
                {projects.filter(p => p.status === 'active').length}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Users size={24} className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Завершены</p>
              <p className="text-2xl font-bold text-gray-900">
                {projects.filter(p => p.status === 'completed').length}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Calendar size={24} className="text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Бюджет</p>
              <p className="text-2xl font-bold text-gray-900">
                {projects.reduce((sum, p) => sum + p.budget.spent, 0).toLocaleString()}₽
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <ArrowUpRight size={24} className="text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Фильтры */}
      <div className="flex space-x-2 mb-6">
        {(['all', 'active', 'completed', 'on-hold'] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === status
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {status === 'all' ? 'Все' : getStatusText(status)}
          </button>
        ))}
      </div>

      {/* Список проектов */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <div key={project.id} className="card p-6 hover:shadow-lg transition-shadow duration-300">
            {/* Header проекта */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                  {project.client.logo}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{project.name}</h3>
                  <p className="text-sm text-gray-500">{project.client.name}</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={16} />
              </button>
            </div>

            {/* Описание */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {project.description}
            </p>

            {/* Прогресс */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Прогресс</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            {/* Статус и даты */}
            <div className="flex justify-between items-center mb-4">
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                {getStatusText(project.status)}
              </span>
              <div className="text-xs text-gray-500">
                {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
              </div>
            </div>

            {/* Команда и задачи */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <div className="flex -space-x-2">
                {project.team.slice(0, 3).map(member => (
                  <div
                    key={member.id}
                    className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium border-2 border-white"
                    title={member.name}
                  >
                    {member.avatar}
                  </div>
                ))}
                {project.team.length > 3 && (
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium border-2 border-white text-gray-600">
                    +{project.team.length - 3}
                  </div>
                )}
              </div>

              <div className="text-sm text-gray-600">
                {project.tasks.completed}/{project.tasks.total} задач
              </div>
            </div>

            {/* Бюджет */}
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Бюджет:</span>
                <span className="font-semibold">
                  {project.budget.spent.toLocaleString()}{project.budget.currency} / {project.budget.planned.toLocaleString()}{project.budget.currency}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">Проекты не найдены</div>
          <div className="text-gray-500 text-sm">Измените фильтры или создайте новый проект</div>
        </div>
      )}
    </div>
  );
};

export default ProjectManager;