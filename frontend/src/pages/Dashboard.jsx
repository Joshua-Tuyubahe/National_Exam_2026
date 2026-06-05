/**
 * Dashboard - overview statistics cards
 */
import { useEffect, useState } from 'react';
import { getDashboardStats } from '../services/reportService';

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStockReceived: 0,
    totalStockIssued: 0,
    remainingStock: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getDashboardStats();
        setStats(response.data);
      } catch (error) {
        console.error('Failed to load dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: 'bi-people-fill',
      color: 'primary',
    },
    {
      title: 'Total Stock Received',
      value: stats.totalStockReceived,
      icon: 'bi-box-arrow-in-down',
      color: 'success',
    },
    {
      title: 'Total Stock Issued',
      value: stats.totalStockIssued,
      icon: 'bi-box-arrow-up',
      color: 'warning',
    },
    {
      title: 'Remaining Stock',
      value: stats.remainingStock,
      icon: 'bi-box-seam',
      color: 'info',
    },
  ];

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Dashboard</h2>
          <p className="text-muted mb-0">DAB Enterprise LTD - Store Overview</p>
        </div>
      </div>

      <div className="row g-4">
        {cards.map((card) => (
          <div key={card.title} className="col-12 col-sm-6 col-xl-3">
            <div className={`card stat-card border-start border-4 border-${card.color}`}>
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1 small text-uppercase">{card.title}</p>
                  <h2 className="mb-0 fw-bold">{card.value.toLocaleString()}</h2>
                </div>
                <i className={`bi ${card.icon} stat-icon text-${card.color}`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row mt-4">
        <div className="col-12">
          <div className="card table-card">
            <div className="card-body">
              <h5 className="card-title">
                <i className="bi bi-info-circle me-2"></i>
                Welcome to Store Management System
              </h5>
              <p className="card-text text-muted">
                Manage construction materials and building tools inventory for DAB Enterprise
                LTD. Use the sidebar to navigate to Stock In, Stock Out, Users, and Reports
                modules.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
