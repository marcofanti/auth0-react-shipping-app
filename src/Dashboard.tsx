import { useAuth0 } from '@auth0/auth0-react';
import { useState } from 'react';

// Demo shipments data
const activeShipments = [
  {
    id: 'ship-1',
    trackingNumber: '1Z999AA10123456785',
    status: 'In Transit',
    from: 'Chicago, IL',
    to: 'Miami, FL',
    estimatedDelivery: 'Jan 23, 2026',
    lastUpdate: 'Package departed facility',
    progress: 65,
  },
  {
    id: 'ship-2',
    trackingNumber: '1Z999AA10123456786',
    status: 'Out for Delivery',
    from: 'Seattle, WA',
    to: 'Portland, OR',
    estimatedDelivery: 'Today',
    lastUpdate: 'Out for delivery',
    progress: 95,
  },
  {
    id: 'ship-3',
    trackingNumber: '1Z999AA10123456787',
    status: 'Processing',
    from: 'Austin, TX',
    to: 'Denver, CO',
    estimatedDelivery: 'Jan 25, 2026',
    lastUpdate: 'Label created',
    progress: 15,
  },
];

// Demo shipment history
const recentShipments = [
  {
    id: 'ship-h1',
    trackingNumber: '1Z999AA10123456784',
    status: 'Delivered',
    from: 'New York, NY',
    to: 'Los Angeles, CA',
    date: 'Jan 15, 2026',
    cost: 45.99,
  },
  {
    id: 'ship-h2',
    trackingNumber: '1Z999AA10123456783',
    status: 'Delivered',
    from: 'Boston, MA',
    to: 'San Francisco, CA',
    date: 'Jan 12, 2026',
    cost: 52.50,
  },
  {
    id: 'ship-h3',
    trackingNumber: '1Z999AA10123456782',
    status: 'Delivered',
    from: 'Dallas, TX',
    to: 'Phoenix, AZ',
    date: 'Jan 10, 2026',
    cost: 28.75,
  },
  {
    id: 'ship-h4',
    trackingNumber: '1Z999AA10123456781',
    status: 'Delivered',
    from: 'Philadelphia, PA',
    to: 'Atlanta, GA',
    date: 'Jan 8, 2026',
    cost: 38.99,
  },
  {
    id: 'ship-h5',
    trackingNumber: '1Z999AA10123456780',
    status: 'Delivered',
    from: 'San Diego, CA',
    to: 'Las Vegas, NV',
    date: 'Jan 5, 2026',
    cost: 24.99,
  },
];

export default function Dashboard() {
  const { user, logout, isLoading } = useAuth0();
  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const totalShipments = activeShipments.length;
  const totalSpent = recentShipments.reduce((sum, shipment) => sum + shipment.cost, 0);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
  };

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading your shipments...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Navigation */}
      <nav className="dashboard-nav">
        <div className="dashboard-nav-container">
          <div className="dashboard-nav-left">
            <div className="logo">
              <div className="logo-shield">SS</div>
              <span className="logo-text">SwiftShip Express</span>
            </div>
            <div className="dashboard-tabs">
              <button
                onClick={() => setActiveTab('active')}
                className={`tab-btn ${activeTab === 'active' ? 'active' : ''}`}
              >
                Active Shipments
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
              >
                History
              </button>
              <button className="tab-btn">Create Shipment</button>
              <button className="tab-btn">Track</button>
            </div>
          </div>

          <div className="dashboard-nav-right">
            {/* Notifications */}
            <button className="notification-btn">
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="notification-dot"></span>
            </button>

            {/* User menu */}
            <div className="user-menu">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="user-menu-btn"
              >
                <div className="user-avatar">
                  {user?.picture ? (
                    <img src={user.picture} alt={user.name || 'User'} />
                  ) : (
                    <span>{user?.name?.charAt(0) || 'U'}</span>
                  )}
                </div>
                <span className="user-name">{user?.name || 'User'}</span>
                <svg className="chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isMenuOpen && (
                <div className="user-dropdown">
                  <div className="dropdown-header">
                    <p className="dropdown-name">{user?.name}</p>
                    <p className="dropdown-email">{user?.email}</p>
                  </div>
                  <button className="dropdown-item">Profile Settings</button>
                  <button className="dropdown-item">Security</button>
                  <button className="dropdown-item">Help & Support</button>
                  <hr />
                  <button
                    onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                    className="dropdown-item logout"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Welcome banner */}
        <div className="welcome-banner">
          <div className="welcome-content">
            <div className="welcome-text">
              <h1>Good {getGreeting()}, {user?.name?.split(' ')[0] || 'there'}!</h1>
              <p>Here's your shipping overview</p>
            </div>
            <div className="welcome-balance">
              <p>Active Shipments</p>
              <h2>{totalShipments}</h2>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          {[
            { label: 'Create Shipment', icon: 'M12 4v16m8-8H4' },
            { label: 'Track Package', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
            { label: 'Get Quote', icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
            { label: 'Schedule Pickup', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
          ].map((action, i) => (
            <button key={i} className="quick-action-btn">
              <div className="quick-action-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={action.icon} />
                </svg>
              </div>
              <span>{action.label}</span>
            </button>
          ))}
        </div>

        {activeTab === 'active' ? (
          /* Active Shipments View */
          <div className="accounts-view">
            {/* Shipment Cards */}
            <div className="accounts-list">
              <h2>Active Shipments</h2>
              {activeShipments.map((shipment) => (
                <div key={shipment.id} className="account-card">
                  <div className="account-card-header">
                    <div className="account-info">
                      <div className="account-name-row">
                        <h3>{shipment.trackingNumber}</h3>
                        <span className={`account-type ${shipment.status.toLowerCase().replace(' ', '-')}`}>{shipment.status}</span>
                      </div>
                      <p className="account-number">{shipment.from} → {shipment.to}</p>
                    </div>
                    <div className="account-balance">
                      <p className="balance-value">Delivery</p>
                      <p className="available-value">{shipment.estimatedDelivery}</p>
                    </div>
                  </div>
                  <div className="shipment-progress">
                    <div className="progress-info">
                      <span className="progress-label">{shipment.lastUpdate}</span>
                      <span className="progress-percent">{shipment.progress}%</span>
                    </div>
                    <div className="progress-bar-container">
                      <div className="progress-bar" style={{ width: `${shipment.progress}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Create Shipment */}
              <button className="add-account-btn">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Create New Shipment</span>
              </button>
            </div>

            {/* Insights Panel */}
            <div className="insights-panel">
              <h2>Quick Stats</h2>

              {/* Shipping Stats */}
              <div className="insight-card">
                <h3>This Month's Shipping</h3>
                <div className="spending-list">
                  {[
                    { category: 'Total Shipments', amount: 12, color: '#236CFF', isCount: true },
                    { category: 'Total Spent', amount: totalSpent, color: '#2ca01c' },
                    { category: 'Avg Cost/Shipment', amount: totalSpent / recentShipments.length, color: '#f59e0b' },
                    { category: 'On-Time Rate', amount: 100, color: '#8b5cf6', isPercent: true },
                  ].map((item, i) => (
                    <div key={i} className="spending-item">
                      <div className="spending-category">
                        <div className="category-dot" style={{ backgroundColor: item.color }}></div>
                        <span>{item.category}</span>
                      </div>
                      <span className="spending-amount">
                        {item.isCount ? item.amount : item.isPercent ? `${item.amount}%` : formatCurrency(item.amount)}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="insight-link">View Detailed Report</button>
              </div>

              {/* Popular Routes */}
              <div className="insight-card">
                <h3>Popular Routes</h3>
                <div className="bills-list">
                  {[
                    { name: 'NY → LA', count: '3 shipments', icon: '🌉' },
                    { name: 'Chicago → Miami', count: '2 shipments', icon: '🌴' },
                    { name: 'Seattle → Portland', count: '2 shipments', icon: '🌲' },
                  ].map((route, i) => (
                    <div key={i} className="bill-item">
                      <div className="bill-info">
                        <p className="bill-name">{route.icon} {route.name}</p>
                        <p className="bill-due">{route.count}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="insight-link">View All Routes</button>
              </div>

              {/* Savings Tip */}
              <div className="insight-card">
                <div className="goal-header">
                  <h3>💡 Savings Tip</h3>
                </div>
                <p style={{ fontSize: '14px', color: '#666', marginTop: '12px' }}>
                  Schedule shipments 3+ days in advance to save up to 25% on shipping costs with our Economy option.
                </p>
                <button className="insight-link" style={{ marginTop: '12px' }}>Learn More</button>
              </div>
            </div>
          </div>
        ) : (
          /* Shipment History View */
          <div className="transactions-view">
            <div className="transactions-header">
              <h2>Shipment History</h2>
              <div className="transactions-actions">
                <button className="filter-btn">Filter</button>
                <button className="filter-btn">Export</button>
              </div>
            </div>

            <div className="transactions-list">
              {recentShipments.map((shipment) => (
                <div key={shipment.id} className="transaction-item">
                  <div className="transaction-left">
                    <div className="transaction-icon-wrapper delivered">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="transaction-details">
                      <p className="transaction-desc">{shipment.trackingNumber}</p>
                      <p className="transaction-meta">
                        {shipment.from} → {shipment.to} • {shipment.date}
                        <span className="pending-badge delivered-badge">• {shipment.status}</span>
                      </p>
                    </div>
                  </div>
                  <span className="transaction-amount">
                    {formatCurrency(shipment.cost)}
                  </span>
                </div>
              ))}
            </div>

            <button className="view-all-btn">View All Shipments</button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} SwiftShip Express. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Help</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
