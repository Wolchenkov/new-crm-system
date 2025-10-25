import React from 'react';
import TimeTrackingDashboard from '../components/Dashboard/TimeTrackingDashboard';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Рабочий дашборд</h1>
      </div>
      
      <TimeTrackingDashboard />
    </div>
  );
};

export default Dashboard;