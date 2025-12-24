import React, { useEffect, useState } from 'react';
import { tasksAPI } from '../services/api';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp 
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await tasksAPI.getStats();
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Tasks',
      value: stats?.total || 0,
      icon: <TrendingUp size={24} />,
      color: '#4f46e5',
      bgColor: '#eef2ff'
    },
    {
      title: 'In Progress',
      value: stats?.inProgress || 0,
      icon: <Clock size={24} />,
      color: '#3b82f6',
      bgColor: '#dbeafe'
    },
    {
      title: 'Completed',
      value: stats?.completed || 0,
      icon: <CheckCircle2 size={24} />,
      color: '#10b981',
      bgColor: '#d1fae5'
    },
    {
      title: 'Overdue',
      value: stats?.overdue || 0,
      icon: <AlertCircle size={24} />,
      color: '#ef4444',
      bgColor: '#fee2e2'
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>
          Dashboard
        </h1>
        <p style={{ color: '#6b7280' }}>
          Overview of your team's tasks and progress
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        {statCards.map((card, index) => (
          <div key={index} className="card">
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'flex-start'
            }}>
              <div>
                <p style={{ 
                  color: '#6b7280', 
                  fontSize: '14px',
                  marginBottom: '8px'
                }}>
                  {card.title}
                </p>
                <p style={{ 
                  fontSize: '32px', 
                  fontWeight: '700',
                  color: card.color
                }}>
                  {card.value}
                </p>
              </div>
              <div style={{ 
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: card.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: card.color
              }}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {stats?.myTasks && (
        <div className="card">
          <h2 style={{ 
            fontSize: '20px', 
            fontWeight: '600',
            marginBottom: '20px'
          }}>
            My Tasks
          </h2>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '15px'
          }}>
            <div style={{ padding: '15px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '5px' }}>
                Total
              </p>
              <p style={{ fontSize: '24px', fontWeight: '600' }}>
                {stats.myTasks.total}
              </p>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '8px' }}>
              <p style={{ fontSize: '14px', color: '#92400e', marginBottom: '5px' }}>
                Pending
              </p>
              <p style={{ fontSize: '24px', fontWeight: '600', color: '#92400e' }}>
                {stats.myTasks.pending}
              </p>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#dbeafe', borderRadius: '8px' }}>
              <p style={{ fontSize: '14px', color: '#1e40af', marginBottom: '5px' }}>
                In Progress
              </p>
              <p style={{ fontSize: '24px', fontWeight: '600', color: '#1e40af' }}>
                {stats.myTasks.inProgress}
              </p>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#d1fae5', borderRadius: '8px' }}>
              <p style={{ fontSize: '14px', color: '#065f46', marginBottom: '5px' }}>
                Completed
              </p>
              <p style={{ fontSize: '24px', fontWeight: '600', color: '#065f46' }}>
                {stats.myTasks.completed}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
