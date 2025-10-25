import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User, Calendar, Flag, Edit, Trash2, Play, Square } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignee?: {
    id: number;
    name: string;
    avatar?: string;
  };
  dueDate?: string;
  timeSpent: number;
  estimate?: number;
  project?: {
    id: string;
    name: string;
  };
}

const TaskDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTimer, setActiveTimer] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Мок данные задачи
  const task: Task = {
    id: id || '1',
    title: 'Разработать главный дашборд',
    description: 'Создать основной интерфейс дашборда с графиками и статистикой. Необходимо реализовать responsive design и интеграцию с API аналитики.',
    status: 'in-progress',
    priority: 'high',
    assignee: { id: 1, name: 'Иван Иванов' },
    dueDate: '2024-11-15',
    timeSpent: 4,
    estimate: 8,
    project: { id: '1', name: 'Разработка CRM системы' }
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-green-100 text-green-800 border-green-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      critical: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      todo: 'bg-gray-100 text-gray-800 border-gray-200',
      'in-progress': 'bg-blue-100 text-blue-800 border-blue-200',
      review: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      done: 'bg-green-100 text-green-800 border-green-200'
    };
    return colors[status as keyof typeof colors] || colors.todo;
  };

  const getStatusText = (status: string) => {
    const texts = {
      todo: 'К выполнению',
      'in-progress': 'В работе',
      review: 'На проверке',
      done: 'Выполнено'
    };
    return texts[status as keyof typeof texts] || status;
  };

  const startTracking = () => {
    setActiveTimer(true);
    // Здесь будет логика старта таймера
  };

  const stopTracking = () => {
    setActiveTimer(false);
    // Здесь будет логика остановки таймера
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}ч ${mins}м`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/tasks')}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{task.title}</h1>
                <p className="text-gray-600">в проекте {task.project?.name}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {activeTimer ? (
                <button
                  onClick={stopTracking}
                  className="btn bg-red-600 text-white hover:bg-red-700"
                >
                  <Square size={16} className="mr-2" />
                  Стоп таймер
                </button>
              ) : (
                <button
                  onClick={startTracking}
                  className="btn btn-primary"
                >
                  <Play size={16} className="mr-2" />
                  Старт таймер
                </button>
              )}
              
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="btn btn-secondary"
              >
                <Edit size={16} className="mr-2" />
                Редактировать
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Основная информация */}
          <div className="lg:col-span-2 space-y-6">
            {/* Описание */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Описание</h2>
              <p className="text-gray-700 leading-relaxed">
                {task.description || 'Описание отсутствует'}
              </p>
            </div>

            {/* Трекинг времени */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Трекинг времени</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{formatTime(task.timeSpent)}</div>
                  <div className="text-sm text-gray-600">Затрачено</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{task.estimate || 0}ч</div>
                  <div className="text-sm text-gray-600">Оценка</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {task.estimate ? Math.round((task.timeSpent / 60 / task.estimate) * 100) : 0}%
                  </div>
                  <div className="text-sm text-gray-600">Прогресс</div>
                </div>
              </div>
            </div>
          </div>

          {/* Боковая панель */}
          <div className="space-y-6">
            {/* Статус и приоритет */}
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Информация о задаче</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Статус</label>
                  <select 
                    className="w-full input"
                    value={task.status}
                    onChange={(e) => console.log('Status changed:', e.target.value)}
                  >
                    <option value="todo">К выполнению</option>
                    <option value="in-progress">В работе</option>
                    <option value="review">На проверке</option>
                    <option value="done">Выполнено</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Приоритет</label>
                  <select 
                    className="w-full input"
                    value={task.priority}
                    onChange={(e) => console.log('Priority changed:', e.target.value)}
                  >
                    <option value="low">🟢 Низкий</option>
                    <option value="medium">🟡 Средний</option>
                    <option value="high">🟠 Высокий</option>
                    <option value="critical">🔴 Критичный</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Исполнитель</label>
                  <select className="w-full input">
                    <option value="1">Иван Иванов</option>
                    <option value="2">Петр Петров</option>
                    <option value="3">Анна Смирнова</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Срок выполнения</label>
                  <input
                    type="date"
                    className="w-full input"
                    value={task.dueDate}
                    onChange={(e) => console.log('Due date changed:', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Действия */}
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Действия</h3>
              <div className="space-y-2">
                <button className="w-full btn btn-secondary justify-start">
                  <Clock size={16} className="mr-2" />
                  Добавить время
                </button>
                <button className="w-full btn btn-secondary justify-start">
                  <User size={16} className="mr-2" />
                  Назначить встречу
                </button>
                <button className="w-full btn btn-secondary justify-start text-red-600 hover:text-red-700">
                  <Trash2 size={16} className="mr-2" />
                  Удалить задачу
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;