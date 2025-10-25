import React, { useState, useEffect } from 'react';
import { Play, Square, Clock, Plus, Trash2 } from 'lucide-react';

interface TimeLog {
  id: string;
  taskId: string;
  taskTitle: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in minutes
  description: string;
}

const TimeTracker: React.FC = () => {
  const [activeTimer, setActiveTimer] = useState<{
    taskId: string;
    taskTitle: string;
    startTime: Date;
    description: string;
  } | null>(null);
  
  const [timeLogs, setTimeLogs] = useState<TimeLog[]>([]);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Таймер для активного отслеживания
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (activeTimer) {
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [activeTimer]);

  const startTracking = (taskId: string, taskTitle: string) => {
    setActiveTimer({
      taskId,
      taskTitle,
      startTime: new Date(),
      description: ''
    });
    setElapsedTime(0);
  };

  const stopTracking = () => {
    if (activeTimer) {
      const newLog: TimeLog = {
        id: Date.now().toString(),
        taskId: activeTimer.taskId,
        taskTitle: activeTimer.taskTitle,
        startTime: activeTimer.startTime,
        endTime: new Date(),
        duration: elapsedTime,
        description: activeTimer.description
      };
      
      setTimeLogs(prev => [newLog, ...prev]);
      setActiveTimer(null);
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const deleteTimeLog = (logId: string) => {
    setTimeLogs(prev => prev.filter(log => log.id !== logId));
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Трекинг времени</h2>
        <Clock size={20} className="text-gray-400" />
      </div>

      {/* Активный таймер */}
      {activeTimer && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-medium text-blue-900">{activeTimer.taskTitle}</h3>
              <p className="text-sm text-blue-700">Таймер запущен</p>
            </div>
            <div className="text-2xl font-bold text-blue-900">
              {formatTime(elapsedTime)}
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <input
              type="text"
              placeholder="Описание работы..."
              value={activeTimer.description}
              onChange={(e) => setActiveTimer(prev => 
                prev ? { ...prev, description: e.target.value } : null
              )}
              className="flex-1 input text-sm"
            />
            <button
              onClick={stopTracking}
              className="btn bg-red-600 text-white hover:bg-red-700"
            >
              <Square size={16} className="mr-1" />
              Стоп
            </button>
          </div>
        </div>
      )}

      {/* Быстрый старт трекера */}
      {!activeTimer && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
          {[
            { id: '1', title: 'Разработка' },
            { id: '2', title: 'Тестирование' },
            { id: '3', title: 'Дизайн' }
          ].map(task => (
            <button
              key={task.id}
              onClick={() => startTracking(task.id, task.title)}
              className="flex items-center justify-center p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
            >
              <Play size={16} className="mr-2 text-blue-600" />
              <span className="text-sm font-medium">{task.title}</span>
            </button>
          ))}
        </div>
      )}

      {/* История трекинга */}
      <div>
        <h3 className="font-medium text-gray-900 mb-3">История работы</h3>
        <div className="space-y-2">
          {timeLogs.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-4">
              Нет записей о времени
            </p>
          ) : (
            timeLogs.map(log => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">{log.taskTitle}</span>
                    <span className="text-sm font-bold text-gray-700">
                      {formatTime(log.duration)}
                    </span>
                  </div>
                  {log.description && (
                    <p className="text-xs text-gray-600">{log.description}</p>
                  )}
                  <p className="text-xs text-gray-500">
                    {log.startTime.toLocaleTimeString()} - {log.endTime?.toLocaleTimeString()}
                  </p>
                </div>
                <button
                  onClick={() => deleteTimeLog(log.id)}
                  className="ml-3 p-1 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TimeTracker;