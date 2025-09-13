import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: 'fas fa-chart-pie' },
    { id: 'institutions', label: 'Institutions', icon: 'fas fa-university' },
    { id: 'verifications', label: 'Verifications', icon: 'fas fa-search' },
    { id: 'blacklist', label: 'Blacklist', icon: 'fas fa-ban' },
    { id: 'reports', label: 'Reports', icon: 'fas fa-file-alt' },
    { id: 'settings', label: 'Settings', icon: 'fas fa-cog' }
  ];

  const mockStats = {
    totalCertificates: 125000,
    totalVerifications: 89000,
    fraudDetected: 1250,
    institutionsOnboarded: 450
  };

  const mockInstitutions = [
    {
      id: 1,
      name: 'University of Technology',
      email: 'admin@university.edu',
      status: 'verified',
      certificates: 2500,
      verifications: 1800,
      joinedDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Tech Institute',
      email: 'admin@techinstitute.edu',
      status: 'pending',
      certificates: 0,
      verifications: 0,
      joinedDate: '2024-02-20'
    },
    {
      id: 3,
      name: 'Engineering College',
      email: 'admin@engcollege.edu',
      status: 'verified',
      certificates: 3200,
      verifications: 2800,
      joinedDate: '2024-01-10'
    }
  ];

  const mockVerifications = [
    {
      id: 'VER-001',
      institution: 'University of Technology',
      studentName: 'John Doe',
      result: 'verified',
      confidence: 95,
      date: '2024-06-15T10:30:00Z'
    },
    {
      id: 'VER-002',
      institution: 'Tech Institute',
      studentName: 'Jane Smith',
      result: 'suspicious',
      confidence: 65,
      date: '2024-06-15T11:15:00Z'
    },
    {
      id: 'VER-003',
      institution: 'Engineering College',
      studentName: 'Bob Johnson',
      result: 'forged',
      confidence: 15,
      date: '2024-06-15T12:00:00Z'
    }
  ];

  const mockBlacklist = [
    {
      id: 1,
      certificateId: 'CERT-FRAUD-001',
      studentName: 'Fake Student',
      institution: 'Unknown',
      reason: 'Forged certificate',
      dateAdded: '2024-06-10',
      status: 'active'
    },
    {
      id: 2,
      certificateId: 'CERT-FRAUD-002',
      studentName: 'Another Fake',
      institution: 'Unknown',
      reason: 'Tampered document',
      dateAdded: '2024-06-12',
      status: 'active'
    }
  ];

  const renderOverview = () => (
    <div className="overview-content">
      <div className="stats-grid">
        <div className="stat-card card animate-fadeInUp">
          <div className="stat-icon">
            <i className="fas fa-certificate"></i>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{mockStats.totalCertificates.toLocaleString()}</h3>
            <p className="stat-label">Total Certificates</p>
            <span className="stat-change positive">+15% from last month</span>
          </div>
        </div>

        <div className="stat-card card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <div className="stat-icon">
            <i className="fas fa-search"></i>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{mockStats.totalVerifications.toLocaleString()}</h3>
            <p className="stat-label">Total Verifications</p>
            <span className="stat-change positive">+22% from last month</span>
          </div>
        </div>

        <div className="stat-card card animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <div className="stat-icon">
            <i className="fas fa-shield-alt"></i>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{mockStats.fraudDetected.toLocaleString()}</h3>
            <p className="stat-label">Fraud Detected</p>
            <span className="stat-change negative">-8% from last month</span>
          </div>
        </div>

        <div className="stat-card card animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <div className="stat-icon">
            <i className="fas fa-university"></i>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{mockStats.institutionsOnboarded}</h3>
            <p className="stat-label">Institutions Onboarded</p>
            <span className="stat-change positive">+12 this month</span>
          </div>
        </div>
      </div>

      <div className="overview-charts">
        <div className="chart-card card animate-fadeInUp">
          <h3 className="chart-title">System Overview</h3>
          <div className="chart-placeholder">
            <i className="fas fa-chart-line"></i>
            <p>System performance metrics</p>
          </div>
        </div>

        <div className="chart-card card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <h3 className="chart-title">Recent Activity</h3>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-plus"></i>
              </div>
              <div className="activity-content">
                <p>New institution registered</p>
                <span>5 minutes ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <div className="activity-content">
                <p>Fraud attempt detected</p>
                <span>15 minutes ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-check"></i>
              </div>
              <div className="activity-content">
                <p>Certificate verified successfully</p>
                <span>1 hour ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInstitutions = () => (
    <div className="institutions-content">
      <div className="institutions-header">
        <h3 className="institutions-title">Institution Management</h3>
        <div className="institutions-actions">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search institutions..." />
          </div>
          <button className="btn btn-primary">
            <i className="fas fa-plus"></i>
            Add Institution
          </button>
        </div>
      </div>

      <div className="institutions-table card animate-fadeInUp">
        <div className="table-container">
          <table className="institutions-table-content">
            <thead>
              <tr>
                <th>Institution</th>
                <th>Email</th>
                <th>Status</th>
                <th>Certificates</th>
                <th>Verifications</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockInstitutions.map((institution, index) => (
                <tr key={institution.id} className="animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>
                    <div className="institution-info">
                      <div className="institution-avatar">
                        <i className="fas fa-university"></i>
                      </div>
                      <span>{institution.name}</span>
                    </div>
                  </td>
                  <td>{institution.email}</td>
                  <td>
                    <span className={`status-badge ${institution.status}`}>
                      {institution.status}
                    </span>
                  </td>
                  <td>{institution.certificates.toLocaleString()}</td>
                  <td>{institution.verifications.toLocaleString()}</td>
                  <td>{new Date(institution.joinedDate).toLocaleDateString()}</td>
                  <td>
                    <div className="table-actions">
                      <button className="action-btn" title="View">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="action-btn" title="Approve">
                        <i className="fas fa-check"></i>
                      </button>
                      <button className="action-btn" title="Reject">
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderVerifications = () => (
    <div className="verifications-content">
      <div className="verifications-header">
        <h3 className="verifications-title">Verification Log</h3>
        <div className="verifications-filters">
          <select className="filter-select">
            <option>All Results</option>
            <option>Verified</option>
            <option>Suspicious</option>
            <option>Forged</option>
          </select>
          <select className="filter-select">
            <option>All Institutions</option>
            <option>University of Technology</option>
            <option>Tech Institute</option>
            <option>Engineering College</option>
          </select>
          <input type="date" className="filter-date" />
        </div>
      </div>

      <div className="verifications-table card animate-fadeInUp">
        <div className="table-container">
          <table className="verifications-table-content">
            <thead>
              <tr>
                <th>Verification ID</th>
                <th>Institution</th>
                <th>Student</th>
                <th>Result</th>
                <th>Confidence</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockVerifications.map((verification, index) => (
                <tr key={verification.id} className="animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>{verification.id}</td>
                  <td>{verification.institution}</td>
                  <td>{verification.studentName}</td>
                  <td>
                    <span className={`result-badge ${verification.result}`}>
                      {verification.result}
                    </span>
                  </td>
                  <td>
                    <div className="confidence-bar">
                      <div 
                        className="confidence-fill"
                        style={{ 
                          width: `${verification.confidence}%`,
                          backgroundColor: verification.confidence > 80 ? 'var(--success-green)' : 
                                         verification.confidence > 50 ? 'var(--warning-yellow)' : 'var(--error-red)'
                        }}
                      ></div>
                      <span>{verification.confidence}%</span>
                    </div>
                  </td>
                  <td>{new Date(verification.date).toLocaleString()}</td>
                  <td>
                    <div className="table-actions">
                      <button className="action-btn" title="View Details">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="action-btn" title="Download Report">
                        <i className="fas fa-download"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderBlacklist = () => (
    <div className="blacklist-content">
      <div className="blacklist-header">
        <h3 className="blacklist-title">Fraudulent Certificates</h3>
        <div className="blacklist-actions">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search blacklist..." />
          </div>
          <button className="btn btn-primary">
            <i className="fas fa-plus"></i>
            Add to Blacklist
          </button>
        </div>
      </div>

      <div className="blacklist-table card animate-fadeInUp">
        <div className="table-container">
          <table className="blacklist-table-content">
            <thead>
              <tr>
                <th>Certificate ID</th>
                <th>Student Name</th>
                <th>Institution</th>
                <th>Reason</th>
                <th>Date Added</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockBlacklist.map((item, index) => (
                <tr key={item.id} className="animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>{item.certificateId}</td>
                  <td>{item.studentName}</td>
                  <td>{item.institution}</td>
                  <td>{item.reason}</td>
                  <td>{new Date(item.dateAdded).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${item.status}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="action-btn" title="View Details">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="action-btn" title="Remove">
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="reports-content">
      <div className="reports-header">
        <h3 className="reports-title">Analytics & Reports</h3>
        <div className="reports-actions">
          <button className="btn btn-primary">
            <i className="fas fa-download"></i>
            Download PDF Report
          </button>
          <button className="btn btn-secondary">
            <i className="fas fa-file-excel"></i>
            Export to Excel
          </button>
        </div>
      </div>

      <div className="reports-grid">
        <div className="report-card card animate-fadeInUp">
          <h4 className="report-title">Monthly Verification Report</h4>
          <div className="chart-placeholder">
            <i className="fas fa-chart-bar"></i>
            <p>Monthly verification trends</p>
          </div>
        </div>

        <div className="report-card card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <h4 className="report-title">Fraud Detection Analysis</h4>
          <div className="chart-placeholder">
            <i className="fas fa-shield-alt"></i>
            <p>Fraud detection patterns</p>
          </div>
        </div>

        <div className="report-card card animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <h4 className="report-title">Institution Performance</h4>
          <div className="chart-placeholder">
            <i className="fas fa-university"></i>
            <p>Institution comparison</p>
          </div>
        </div>

        <div className="report-card card animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <h4 className="report-title">System Health</h4>
          <div className="chart-placeholder">
            <i className="fas fa-heartbeat"></i>
            <p>System performance metrics</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="settings-content">
      <div className="settings-card card animate-fadeInUp">
        <h3 className="settings-title">System Settings</h3>
        <div className="settings-form">
          <div className="form-group">
            <label>System Name</label>
            <input type="text" defaultValue="Authenticity Validator for Academia" />
          </div>
          <div className="form-group">
            <label>Admin Email</label>
            <input type="email" defaultValue="admin@authenticityvalidator.edu" />
          </div>
          <div className="form-group">
            <label>API Rate Limit (per minute)</label>
            <input type="number" defaultValue="1000" />
          </div>
          <div className="form-group">
            <label>Fraud Detection Sensitivity</label>
            <select>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <div className="form-group">
            <label>Notification Settings</label>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input type="checkbox" defaultChecked />
                <span className="checkmark"></span>
                Email notifications
              </label>
              <label className="checkbox-label">
                <input type="checkbox" defaultChecked />
                <span className="checkmark"></span>
                SMS notifications
              </label>
              <label className="checkbox-label">
                <input type="checkbox" />
                <span className="checkmark"></span>
                Push notifications
              </label>
            </div>
          </div>
          <button className="btn btn-primary">Save Settings</button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'institutions':
        return renderInstitutions();
      case 'verifications':
        return renderVerifications();
      case 'blacklist':
        return renderBlacklist();
      case 'reports':
        return renderReports();
      case 'settings':
        return renderSettings();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="portal-sidebar">
        <div className="sidebar-header">
          <div className="admin-logo">
            <i className="fas fa-crown"></i>
            <span>Admin Dashboard</span>
          </div>
          <button 
            className="sidebar-toggle"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>

        <nav className={`sidebar-nav ${isSidebarOpen ? 'open' : ''}`}>
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
            >
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              <i className="fas fa-user-shield"></i>
            </div>
            <div className="user-details">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">System Administrator</span>
            </div>
          </div>
        </div>
      </div>

      <div className="portal-main">
        <div className="portal-header">
          <h1 className="portal-title">
            {sidebarItems.find(item => item.id === activeTab)?.label}
          </h1>
          <div className="portal-actions">
            <button className="btn btn-secondary">
              <i className="fas fa-bell"></i>
            </button>
            <Link to="/profile" className="btn btn-secondary">
              <i className="fas fa-user"></i>
            </Link>
          </div>
        </div>

        <div className="portal-content">
          {renderContent()}
        </div>
      </div>

      <style jsx>{`
        .admin-dashboard {
          display: flex;
          min-height: 100vh;
          background: var(--bg-secondary);
        }

        .portal-sidebar {
          width: 280px;
          background: var(--bg-primary);
          border-right: 1px solid var(--glass-border);
          display: flex;
          flex-direction: column;
          position: fixed;
          height: 100vh;
          z-index: 100;
        }

        .sidebar-header {
          padding: var(--space-6);
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .admin-logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: var(--text-primary);
        }

        .admin-logo i {
          color: var(--primary-purple);
          font-size: var(--font-size-xl);
        }

        .sidebar-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: var(--font-size-lg);
          cursor: pointer;
        }

        .sidebar-nav {
          flex: 1;
          padding: var(--space-4);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          border: none;
          background: none;
          border-radius: var(--radius-lg);
          color: var(--text-secondary);
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-normal);
          text-align: left;
          width: 100%;
        }

        .nav-item:hover {
          background: var(--glass-bg);
          color: var(--text-primary);
        }

        .nav-item.active {
          background: var(--primary-gradient);
          color: white;
        }

        .nav-item i {
          width: 20px;
          font-size: var(--font-size-lg);
        }

        .sidebar-footer {
          padding: var(--space-4);
          border-top: 1px solid var(--glass-border);
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          background: var(--primary-gradient);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .user-details {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          font-weight: 600;
          color: var(--text-primary);
          font-size: var(--font-size-sm);
        }

        .user-role {
          font-size: var(--font-size-xs);
          color: var(--text-secondary);
        }

        .portal-main {
          flex: 1;
          margin-left: 280px;
          display: flex;
          flex-direction: column;
        }

        .portal-header {
          background: var(--bg-primary);
          border-bottom: 1px solid var(--glass-border);
          padding: var(--space-6);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .portal-title {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          color: var(--text-primary);
        }

        .portal-actions {
          display: flex;
          gap: var(--space-3);
        }

        .portal-content {
          flex: 1;
          padding: var(--space-8);
        }

        .overview-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-8);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--space-6);
        }

        .stat-card {
          padding: var(--space-6);
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          background: var(--primary-gradient);
          border-radius: var(--radius-xl);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: var(--font-size-xl);
        }

        .stat-content {
          flex: 1;
        }

        .stat-value {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: var(--space-1);
        }

        .stat-label {
          color: var(--text-secondary);
          font-weight: 500;
          margin-bottom: var(--space-2);
        }

        .stat-change {
          font-size: var(--font-size-sm);
          font-weight: 600;
        }

        .stat-change.positive {
          color: var(--success-green);
        }

        .stat-change.negative {
          color: var(--error-red);
        }

        .overview-charts {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: var(--space-6);
        }

        .chart-card {
          padding: var(--space-6);
        }

        .chart-title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-4);
        }

        .chart-placeholder {
          height: 300px;
          background: var(--bg-tertiary);
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--space-3);
          color: var(--text-light);
        }

        .chart-placeholder i {
          font-size: var(--font-size-4xl);
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .activity-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3);
          background: var(--glass-bg);
          border-radius: var(--radius-lg);
        }

        .activity-icon {
          width: 40px;
          height: 40px;
          background: var(--primary-gradient);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .activity-content p {
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: var(--space-1);
        }

        .activity-content span {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
        }

        .institutions-content, .verifications-content, .blacklist-content, .reports-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .institutions-header, .verifications-header, .blacklist-header, .reports-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--space-4);
        }

        .institutions-title, .verifications-title, .blacklist-title, .reports-title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--text-primary);
        }

        .institutions-actions, .blacklist-actions, .reports-actions {
          display: flex;
          gap: var(--space-3);
          align-items: center;
        }

        .verifications-filters {
          display: flex;
          gap: var(--space-3);
          align-items: center;
        }

        .search-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-box i {
          position: absolute;
          left: var(--space-3);
          color: var(--text-light);
        }

        .search-box input {
          padding: var(--space-2) var(--space-3) var(--space-2) var(--space-10);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          background: var(--glass-bg);
          color: var(--text-primary);
          min-width: 250px;
        }

        .filter-select, .filter-date {
          padding: var(--space-2) var(--space-3);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          background: var(--glass-bg);
          color: var(--text-primary);
        }

        .table-container {
          overflow-x: auto;
        }

        .institutions-table-content, .verifications-table-content, .blacklist-table-content {
          width: 100%;
          border-collapse: collapse;
        }

        .institutions-table-content th, .verifications-table-content th, .blacklist-table-content th {
          background: var(--bg-tertiary);
          padding: var(--space-4);
          text-align: left;
          font-weight: 600;
          color: var(--text-primary);
          border-bottom: 1px solid var(--glass-border);
        }

        .institutions-table-content td, .verifications-table-content td, .blacklist-table-content td {
          padding: var(--space-4);
          border-bottom: 1px solid var(--glass-border);
          color: var(--text-primary);
        }

        .institution-info {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .institution-avatar {
          width: 32px;
          height: 32px;
          background: var(--primary-gradient);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: var(--font-size-sm);
        }

        .status-badge, .result-badge {
          padding: var(--space-1) var(--space-3);
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: capitalize;
        }

        .status-badge.verified, .result-badge.verified {
          background: rgba(16, 185, 129, 0.1);
          color: var(--success-green);
        }

        .status-badge.pending, .result-badge.suspicious {
          background: rgba(245, 158, 11, 0.1);
          color: var(--warning-yellow);
        }

        .status-badge.active, .result-badge.forged {
          background: rgba(239, 68, 68, 0.1);
          color: var(--error-red);
        }

        .confidence-bar {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          width: 100px;
        }

        .confidence-fill {
          height: 4px;
          border-radius: var(--radius-full);
          background: var(--success-green);
        }

        .table-actions {
          display: flex;
          gap: var(--space-2);
        }

        .action-btn {
          width: 32px;
          height: 32px;
          border: none;
          background: var(--glass-bg);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-normal);
        }

        .action-btn:hover {
          background: var(--primary-blue);
          color: white;
        }

        .reports-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-6);
        }

        .report-card {
          padding: var(--space-6);
        }

        .report-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-4);
        }

        .settings-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .settings-card {
          padding: var(--space-8);
        }

        .settings-title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-6);
        }

        .settings-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .settings-form .form-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .settings-form label {
          font-weight: 600;
          color: var(--text-primary);
        }

        .settings-form input, .settings-form select {
          padding: var(--space-3);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          background: var(--glass-bg);
          color: var(--text-primary);
        }

        .checkbox-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          cursor: pointer;
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
        }

        .checkbox-label input[type="checkbox"] {
          display: none;
        }

        .checkmark {
          width: 18px;
          height: 18px;
          border: 2px solid var(--glass-border);
          border-radius: var(--radius-sm);
          position: relative;
          transition: all var(--transition-normal);
        }

        .checkbox-label input[type="checkbox"]:checked + .checkmark {
          background: var(--primary-blue);
          border-color: var(--primary-blue);
        }

        .checkbox-label input[type="checkbox"]:checked + .checkmark::after {
          content: '✓';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 12px;
          font-weight: bold;
        }

        @media (max-width: 768px) {
          .portal-sidebar {
            transform: translateX(-100%);
            transition: transform var(--transition-normal);
          }

          .portal-sidebar.open {
            transform: translateX(0);
          }

          .sidebar-toggle {
            display: block;
          }

          .portal-main {
            margin-left: 0;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .overview-charts {
            grid-template-columns: 1fr;
          }

          .institutions-header, .verifications-header, .blacklist-header, .reports-header {
            flex-direction: column;
            align-items: stretch;
          }

          .institutions-actions, .verifications-filters, .blacklist-actions, .reports-actions {
            flex-direction: column;
          }

          .search-box input {
            min-width: auto;
            width: 100%;
          }

          .reports-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
