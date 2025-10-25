import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Mail, Phone, Building, MapPin, Calendar, TrendingUp, MoreVertical, Edit, Trash2 } from 'lucide-react';

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  status: 'active' | 'inactive' | 'lead';
  source: string;
  address: string;
  createdAt: string;
  lastContact: string;
  deals: {
    total: number;
    won: number;
    pending: number;
    revenue: number;
  };
  notes: string;
}

const ClientManager: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'lead'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  useEffect(() => {
    // Мок данные клиентов
    const mockClients: Client[] = [
      {
        id: '1',
        name: 'Александр Петров',
        email: 'a.petrov@techcorp.ru',
        phone: '+7 (912) 345-67-89',
        company: 'ТехноКорп',
        industry: 'IT и технологии',
        status: 'active',
        source: 'Рекомендация',
        address: 'Москва, ул. Тверская, д. 15',
        createdAt: '2024-01-15',
        lastContact: '2024-10-20',
        deals: {
          total: 5,
          won: 3,
          pending: 2,
          revenue: 1250000
        },
        notes: 'Постоянный клиент, заинтересован в расширении сотрудничества'
      },
      {
        id: '2',
        name: 'Мария Сидорова',
        email: 'm.sidorova@startupinn.ru',
        phone: '+7 (923) 456-78-90',
        company: 'Стартап Инновейшн',
        industry: 'Стартапы',
        status: 'active',
        source: 'Сайт',
        address: 'Санкт-Петербург, Невский пр., д. 45',
        createdAt: '2024-02-10',
        lastContact: '2024-10-22',
        deals: {
          total: 2,
          won: 1,
          pending: 1,
          revenue: 450000
        },
        notes: 'Перспективный стартап, требует внимательного подхода'
      },
      {
        id: '3',
        name: 'Дмитрий Иванов',
        email: 'd.ivanov@globaltrade.com',
        phone: '+7 (934) 567-89-01',
        company: 'Глобал Трейд',
        industry: 'Международная торговля',
        status: 'lead',
        source: 'Выставка',
        address: 'Екатеринбург, ул. Ленина, д. 78',
        createdAt: '2024-03-05',
        lastContact: '2024-10-18',
        deals: {
          total: 1,
          won: 0,
          pending: 1,
          revenue: 0
        },
        notes: 'Крупная компания, потенциально высокий бюджет'
      },
      {
        id: '4',
        name: 'Ольга Козлова',
        email: 'o.kozlova@fintechlab.ru',
        phone: '+7 (945) 678-90-12',
        company: 'Финтех Лаб',
        industry: 'Финансовые технологии',
        status: 'inactive',
        source: 'Соцсети',
        address: 'Новосибирск, ул. Кирова, д. 23',
        createdAt: '2023-11-20',
        lastContact: '2024-08-15',
        deals: {
          total: 3,
          won: 2,
          pending: 0,
          revenue: 780000
        },
        notes: 'Неактивен с августа, требуется повторный контакт'
      },
      {
        id: '5',
        name: 'Сергей Васильев',
        email: 's.vasiliev@retailpro.ru',
        phone: '+7 (956) 789-01-23',
        company: 'Ритейл Про',
        industry: 'Розничная торговля',
        status: 'active',
        source: 'Холодный звонок',
        address: 'Казань, ул. Баумана, д. 34',
        createdAt: '2024-04-12',
        lastContact: '2024-10-24',
        deals: {
          total: 4,
          won: 2,
          pending: 2,
          revenue: 920000
        },
        notes: 'Активно развивающаяся сеть, планирует цифровизацию'
      }
    ];

    setClients(mockClients);
  }, []);

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800 border-green-200',
      inactive: 'bg-gray-100 text-gray-800 border-gray-200',
      lead: 'bg-blue-100 text-blue-800 border-blue-200'
    };
    return colors[status as keyof typeof colors] || colors.active;
  };

  const getStatusText = (status: string) => {
    const texts = {
      active: 'Активный',
      inactive: 'Неактивный',
      lead: 'Лид'
    };
    return texts[status as keyof typeof texts] || status;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Клиенты</h1>
          <p className="text-gray-600 mt-2">Управление клиентской базой и взаимодействиями</p>
        </div>
        <button className="btn btn-primary shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
          <Plus size={18} className="mr-2" />
          Добавить клиента
        </button>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Всего клиентов</p>
              <p className="text-2xl font-bold text-gray-900">{clients.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Building size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Активные</p>
              <p className="text-2xl font-bold text-gray-900">
                {clients.filter(c => c.status === 'active').length}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp size={24} className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Лиды</p>
              <p className="text-2xl font-bold text-gray-900">
                {clients.filter(c => c.status === 'lead').length}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Calendar size={24} className="text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Общий доход</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(clients.reduce((sum, c) => sum + c.deals.revenue, 0))}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Phone size={24} className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Фильтры и поиск */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Поиск */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Поиск клиентов..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center space-x-4">
            {/* Фильтр по статусу */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">Все статусы</option>
              <option value="active">Активные</option>
              <option value="inactive">Неактивные</option>
              <option value="lead">Лиды</option>
            </select>

            {/* Переключение вида */}
            <div className="flex border border-gray-300 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 rounded-l-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Сетка
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-2 rounded-r-lg transition-colors ${
                  viewMode === 'table' ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Таблица
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Список клиентов */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredClients.map(client => (
            <div key={client.id} className="card p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              {/* Header клиента */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">{client.name}</h3>
                  <p className="text-gray-500">{client.company}</p>
                </div>
                <div className="flex items-center space-x-1">
                  <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                    <Edit size={16} />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Статус */}
              <div className="mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(client.status)}`}>
                  {getStatusText(client.status)}
                </span>
              </div>

              {/* Контактная информация */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Mail size={14} className="mr-2" />
                  <a href={`mailto:${client.email}`} className="hover:text-primary-600 transition-colors">
                    {client.email}
                  </a>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone size={14} className="mr-2" />
                  <a href={`tel:${client.phone}`} className="hover:text-primary-600 transition-colors">
                    {client.phone}
                  </a>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin size={14} className="mr-2" />
                  <span className="truncate">{client.address}</span>
                </div>
              </div>

              {/* Статистика сделок */}
              <div className="border-t border-gray-100 pt-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{client.deals.total}</div>
                    <div className="text-xs text-gray-500">Сделки</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-600">{client.deals.won}</div>
                    <div className="text-xs text-gray-500">Выиграно</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{formatCurrency(client.deals.revenue)}</div>
                    <div className="text-xs text-gray-500">Доход</div>
                  </div>
                </div>
              </div>

              {/* Дата последнего контакта */}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Последний контакт:</span>
                  <span>{new Date(client.lastContact).toLocaleDateString('ru-RU')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Табличное представление */
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Клиент</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Компания</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Контакты</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Сделки</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Доход</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredClients.map(client => (
                <tr key={client.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{client.name}</div>
                      <div className="text-sm text-gray-500">{client.industry}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{client.company}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div>{client.email}</div>
                      <div className="text-gray-500">{client.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(client.status)}`}>
                      {getStatusText(client.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div>Всего: {client.deals.total}</div>
                      <div className="text-green-600">Выиграно: {client.deals.won}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">
                      {formatCurrency(client.deals.revenue)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="text-red-600 hover:text-red-800 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">Клиенты не найдены</div>
          <div className="text-gray-500 text-sm">Измените параметры поиска или добавьте нового клиента</div>
        </div>
      )}
    </div>
  );
};

export default ClientManager;