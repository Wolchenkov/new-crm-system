import React, { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Plus, MoreHorizontal, Clock, User, GripVertical, X, Calendar, Flag } from 'lucide-react';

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
}

interface Column {
  id: string;
  title: string;
  status: string;
  tasks: Task[];
  color: string;
  bgColor: string;
  borderColor: string;
}

// Модальное окно создания задачи
const CreateTaskModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onCreate: (taskData: any) => void;
}> = ({ isOpen, onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'critical',
    assigneeId: '',
    dueDate: '',
    estimate: ''
  });

  const teamMembers = [
    { id: '1', name: 'Иван Иванов' },
    { id: '2', name: 'Петр Петров' },
    { id: '3', name: 'Анна Смирнова' },
    { id: '4', name: 'Мария Козлова' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) return;

    const newTask = {
      title: formData.title,
      description: formData.description,
      priority: formData.priority,
      assigneeId: formData.assigneeId || null,
      dueDate: formData.dueDate || null,
      estimate: formData.estimate ? parseInt(formData.estimate) : null,
      status: 'todo'
    };

    onCreate(newTask);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      assigneeId: '',
      dueDate: '',
      estimate: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Создать задачу</h2>
          <button
            onClick={handleClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Название задачи *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full input"
              placeholder="Введите название задачи..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Описание
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full input resize-none"
              placeholder="Опишите детали задачи..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Flag size={16} className="inline mr-2" />
                Приоритет
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as any }))}
                className="w-full input"
              >
                <option value="low">🟢 Низкий</option>
                <option value="medium">🟡 Средний</option>
                <option value="high">🟠 Высокий</option>
                <option value="critical">🔴 Критичный</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User size={16} className="inline mr-2" />
                Исполнитель
              </label>
              <select
                value={formData.assigneeId}
                onChange={(e) => setFormData(prev => ({ ...prev, assigneeId: e.target.value }))}
                className="w-full input"
              >
                <option value="">Не назначен</option>
                {teamMembers.map(member => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar size={16} className="inline mr-2" />
                Срок выполнения
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                className="w-full input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ⏱️ Оценка времени (часы)
              </label>
              <input
                type="number"
                min="1"
                value={formData.estimate}
                onChange={(e) => setFormData(prev => ({ ...prev, estimate: e.target.value }))}
                className="w-full input"
                placeholder="8"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={handleClose}
              className="btn btn-secondary"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              Создать задачу
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Sortable Task Component
const SortableTask: React.FC<{ task: Task }> = ({ task }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging ? 'none' : transition,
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

  const getPriorityIcon = (priority: string) => {
    const icons = {
      low: '🟢',
      medium: '🟡', 
      high: '🟠',
      critical: '🔴'
    };
    return icons[priority as keyof typeof icons] || '🟡';
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative bg-white rounded-xl border-2 p-4 mb-3 transition-all duration-200 hover:shadow-lg hover:scale-[1.02] ${
        isDragging 
          ? 'shadow-2xl rotate-3 scale-105 border-blue-300 z-50' 
          : 'border-gray-100 hover:border-gray-200'
      }`}
    >
      <div
        {...attributes}
        {...listeners}
        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
      >
        <GripVertical size={14} className="text-gray-400" />
      </div>

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-2 flex-1 mr-6">
          <span className="text-sm mt-0.5">{getPriorityIcon(task.priority)}</span>
          <h4 className="font-semibold text-gray-900 text-sm leading-tight">
            {task.title}
          </h4>
        </div>
      </div>

      {task.description && (
        <p className="text-gray-600 text-xs mb-3 line-clamp-2 leading-relaxed">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {task.timeSpent > 0 && (
            <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
              <Clock size={12} className="mr-1" />
              <span>{task.timeSpent}ч</span>
            </div>
          )}
          {task.assignee && (
            <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
              <User size={12} className="mr-1" />
              <span>{task.assignee.name}</span>
            </div>
          )}
        </div>
        
        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
          {task.priority === 'low' && 'Низкий'}
          {task.priority === 'medium' && 'Средний'}
          {task.priority === 'high' && 'Высокий'}
          {task.priority === 'critical' && 'Критичный'}
        </span>
      </div>
    </div>
  );
};

// Column Component
const Column: React.FC<{ 
  column: Column;
  isOver?: boolean;
}> = ({ column, isOver = false }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: column.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex flex-col h-full rounded-2xl transition-all duration-300 ${
        isOver 
          ? 'ring-4 ring-blue-400 ring-opacity-50 scale-[1.02]' 
          : 'hover:shadow-lg'
      }`}
    >
      <div className={`p-5 rounded-t-2xl border-b ${column.color} ${column.borderColor}`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <h3 className="font-bold text-gray-900 text-lg">{column.title}</h3>
            <span className="bg-white bg-opacity-80 px-2.5 py-1 rounded-full text-sm font-semibold shadow-sm">
              {column.tasks.length}
            </span>
          </div>
          <button className="text-gray-500 hover:text-gray-700 transition-colors">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>
      
      <div 
        className={`flex-1 p-4 min-h-[600px] rounded-b-2xl transition-colors duration-300 ${
          isOver 
            ? 'bg-blue-50 bg-opacity-50' 
            : column.bgColor
        }`}
      >
        <SortableContext items={column.tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {column.tasks.map((task) => (
            <SortableTask key={task.id} task={task} />
          ))}
        </SortableContext>
        
        {column.tasks.length === 0 && (
          <div 
            className={`flex items-center justify-center h-32 rounded-xl border-2 border-dashed transition-colors ${
              isOver 
                ? 'border-blue-400 bg-blue-50 bg-opacity-30' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <div className="text-center">
              <div className="text-gray-400 text-sm font-medium mb-1">
                Перетащите сюда
              </div>
              <div className="text-gray-400 text-xs">
                или создайте новую задачу
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<Column[]>([
    {
      id: 'todo',
      title: '📝 К выполнению',
      status: 'todo',
      color: 'bg-gradient-to-r from-gray-50 to-gray-100',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200',
      tasks: []
    },
    {
      id: 'in-progress',
      title: '⚡ В работе',
      status: 'in-progress',
      color: 'bg-gradient-to-r from-blue-50 to-blue-100',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      tasks: []
    },
    {
      id: 'review',
      title: '🔍 На проверке',
      status: 'review',
      color: 'bg-gradient-to-r from-yellow-50 to-yellow-100',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      tasks: []
    },
    {
      id: 'done',
      title: '✅ Выполнено',
      status: 'done',
      color: 'bg-gradient-to-r from-green-50 to-green-100',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      tasks: []
    }
  ]);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Загрузка начальных данных
  useEffect(() => {
    const mockTasks: Task[] = [
      {
        id: '1',
        title: 'Разработать главный дашборд',
        description: 'Создать основной интерфейс дашборда с графиками и статистикой',
        status: 'todo',
        priority: 'high',
        timeSpent: 0,
        estimate: 8
      },
      {
        id: '2',
        title: 'Обновить документацию API',
        description: 'Добавить новые endpoints в документацию',
        status: 'todo',
        priority: 'medium',
        timeSpent: 0,
        estimate: 4
      },
      {
        id: '3',
        title: 'Провести код-ревью',
        description: 'Проверить PR от команды разработки',
        status: 'todo',
        priority: 'medium',
        timeSpent: 0,
        estimate: 2
      },
      {
        id: '4',
        title: 'Интеграция с API клиентов',
        description: 'Подключить API для управления клиентами и синхронизации данных',
        status: 'in-progress',
        priority: 'high',
        assignee: { id: 1, name: 'Иван Иванов' },
        timeSpent: 4,
        estimate: 6
      },
      {
        id: '5',
        title: 'Тестирование системы платежей',
        description: 'Провести полное тестирование функционала оплаты и инвойсов',
        status: 'review',
        priority: 'critical',
        assignee: { id: 2, name: 'Петр Петров' },
        timeSpent: 12,
        estimate: 8
      },
      {
        id: '6',
        title: 'UI/UX ревью',
        description: 'Проверить соответствие дизайн-системе',
        status: 'review',
        priority: 'medium',
        assignee: { id: 3, name: 'Анна Смирнова' },
        timeSpent: 6,
        estimate: 4
      },
      {
        id: '7',
        title: 'Настройка CI/CD',
        description: 'Настроить пайплайны автоматической сборки и деплоя',
        status: 'done',
        priority: 'medium',
        assignee: { id: 1, name: 'Иван Иванов' },
        timeSpent: 8,
        estimate: 6
      }
    ];

    updateColumnsWithTasks(mockTasks);
  }, []);

  const updateColumnsWithTasks = (tasks: Task[]) => {
    setColumns(prevColumns => 
      prevColumns.map(column => ({
        ...column,
        tasks: tasks.filter(task => task.status === column.status)
      }))
    );
  };

  const handleCreateTask = (taskData: any) => {
    const newTask: Task = {
      id: Date.now().toString(),
      ...taskData,
      timeSpent: 0,
      assignee: taskData.assigneeId ? 
        { id: parseInt(taskData.assigneeId), name: 'Исполнитель' } : 
        undefined
    };

    setColumns(prevColumns => 
      prevColumns.map(column => 
        column.status === 'todo' 
          ? { ...column, tasks: [...column.tasks, newTask] }
          : column
      )
    );

    setIsCreateModalOpen(false);
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    setOverId(event.over?.id as string || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    setOverId(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    let activeTask: Task | undefined;
    let activeColumnIndex = -1;
    let overColumnIndex = -1;

    columns.forEach((column, columnIndex) => {
      if (column.tasks.some(task => task.id === activeId)) {
        activeTask = column.tasks.find(task => task.id === activeId);
        activeColumnIndex = columnIndex;
      }
    });

    columns.forEach((column, columnIndex) => {
      if (column.id === overId || column.tasks.some(task => task.id === overId)) {
        overColumnIndex = columnIndex;
      }
    });

    if (!activeTask || activeColumnIndex === -1 || overColumnIndex === -1) return;

    if (activeColumnIndex !== overColumnIndex) {
      const newColumns = [...columns];
      
      newColumns[activeColumnIndex].tasks = newColumns[activeColumnIndex].tasks.filter(
        task => task.id !== activeId
      );
      
      const updatedTask = { 
        ...activeTask, 
        status: newColumns[overColumnIndex].status 
      };
      newColumns[overColumnIndex].tasks.push(updatedTask);
      
      setColumns(newColumns);
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setOverId(null);
  };

  return (
    <>
      <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Канбан доска</h1>
            <p className="text-gray-600 mt-2">Управляйте задачами с помощью перетаскивания</p>
          </div>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="btn btn-primary shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            <Plus size={18} className="mr-2" />
            Новая задача
          </button>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {columns.map(column => (
              <Column 
                key={column.id} 
                column={column}
                isOver={overId === column.id}
              />
            ))}
          </div>
        </DndContext>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            💡 Перетаскивайте задачи между колонками для изменения статуса
          </p>
        </div>
      </div>

      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateTask}
      />
    </>
  );
};

export default KanbanBoard;