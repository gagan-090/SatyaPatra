import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const InstitutionPortal = ({ user }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
    { id: 'upload', label: 'Upload Records', icon: 'fas fa-upload' },
    { id: 'certificates', label: 'Issued Certificates', icon: 'fas fa-certificate' },
    { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-line' },
    { id: 'settings', label: 'Settings', icon: 'fas fa-cog' }
  ];

  const mockStats = {
    totalVerifications: 1250,
    certificatesUploaded: 850,
    fraudAttempts: 12,
    successRate: 98.5
  };

  const mockCertificates = [
    {
      id: 'CERT-001',
      studentName: 'John Doe',
      rollNo: 'CS2024001',
      course: 'Computer Science',
      issueDate: '2024-06-15',
      status: 'verified'
    },
    {
      id: 'CERT-002',
      studentName: 'Jane Smith',
      rollNo: 'CS2024002',
      course: 'Computer Science',
      issueDate: '2024-06-16',
      status: 'pending'
    },
    {
      id: 'CERT-003',
      studentName: 'Bob Johnson',
      rollNo: 'CS2024003',
      course: 'Computer Science',
      issueDate: '2024-06-17',
      status: 'verified'
    }
  ];

  const renderDashboard = () => (
    <div className="dashboard-content">
      <div className="stats-grid">
        <div className="stat-card card animate-fadeInUp">
          <div className="stat-icon">
            <i className="fas fa-search"></i>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{mockStats.totalVerifications.toLocaleString()}</h3>
            <p className="stat-label">Total Verifications</p>
            <span className="stat-change positive">+12% from last month</span>
          </div>
        </div>

        <div className="stat-card card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <div className="stat-icon">
            <i className="fas fa-upload"></i>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{mockStats.certificatesUploaded.toLocaleString()}</h3>
            <p className="stat-label">Certificates Uploaded</p>
            <span className="stat-change positive">+8% from last month</span>
          </div>
        </div>

        <div className="stat-card card animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <div className="stat-icon">
            <i className="fas fa-shield-alt"></i>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{mockStats.fraudAttempts}</h3>
            <p className="stat-label">Fraud Attempts Detected</p>
            <span className="stat-change negative">-25% from last month</span>
          </div>
        </div>

        <div className="stat-card card animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <div className="stat-icon">
            <i className="fas fa-percentage"></i>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{mockStats.successRate}%</h3>
            <p className="stat-label">Success Rate</p>
            <span className="stat-change positive">+2.1% from last month</span>
          </div>
        </div>
      </div>

      <div className="dashboard-charts">
        <div className="chart-card card animate-fadeInUp">
          <h3 className="chart-title">Verification Trends</h3>
          <div className="chart-placeholder">
            <i className="fas fa-chart-line"></i>
            <p>Chart visualization would go here</p>
          </div>
        </div>

        <div className="chart-card card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <h3 className="chart-title">Recent Activity</h3>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-upload"></i>
              </div>
              <div className="activity-content">
                <p>New certificate uploaded</p>
                <span>2 minutes ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-check"></i>
              </div>
              <div className="activity-content">
                <p>Certificate verified successfully</p>
                <span>15 minutes ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <div className="activity-content">
                <p>Fraud attempt detected</p>
                <span>1 hour ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUpload = () => (
    <div className="upload-content">
      <div className="upload-card card animate-fadeInUp">
        <h3 className="upload-title">
          <i className="fas fa-upload"></i>
          Bulk Upload Certificates
        </h3>
        <p className="upload-subtitle">
          Upload multiple certificates at once using CSV or Excel files
        </p>

        <div className="upload-zone">
          <div className="upload-icon">
            <i className="fas fa-cloud-upload-alt"></i>
          </div>
          <h4>Drag & Drop Files Here</h4>
          <p>or click to browse files</p>
          <div className="upload-formats">
            <span>Supported: CSV, XLSX</span>
            <span>Max size: 50MB</span>
          </div>
          <button className="btn btn-primary">
            <i className="fas fa-folder-open"></i>
            Choose Files
          </button>
        </div>

        <div className="upload-template">
          <h4>Download Template</h4>
          <p>Use our template to format your data correctly</p>
          <button className="btn btn-secondary">
            <i className="fas fa-download"></i>
            Download Template
          </button>
        </div>
      </div>

      <div className="upload-progress card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        <h3 className="progress-title">Upload Progress</h3>
        <div className="progress-item">
          <div className="progress-info">
            <span>certificates_batch_1.csv</span>
            <span>85%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '85%' }}></div>
          </div>
        </div>
        <div className="progress-item">
          <div className="progress-info">
            <span>certificates_batch_2.xlsx</span>
            <span>100%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCertificates = () => (
    <div className="certificates-content">
      <div className="certificates-header">
        <h3 className="certificates-title">Issued Certificates</h3>
        <div className="certificates-actions">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search certificates..." />
          </div>
          <button className="btn btn-primary">
            <i className="fas fa-plus"></i>
            Add Certificate
          </button>
        </div>
      </div>

      <div className="certificates-table card animate-fadeInUp">
        <div className="table-container">
          <table className="certificates-table-content">
            <thead>
              <tr>
                <th>Certificate ID</th>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Course</th>
                <th>Issue Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockCertificates.map((cert, index) => (
                <tr key={cert.id} className="animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>{cert.id}</td>
                  <td>{cert.studentName}</td>
                  <td>{cert.rollNo}</td>
                  <td>{cert.course}</td>
                  <td>{new Date(cert.issueDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${cert.status}`}>
                      {cert.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="action-btn" title="View">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="action-btn" title="Download QR">
                        <i className="fas fa-qrcode"></i>
                      </button>
                      <button className="action-btn" title="Edit">
                        <i className="fas fa-edit"></i>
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

  const renderAnalytics = () => (
    <div className="analytics-content">
      <div className="analytics-grid">
        <div className="analytics-card card animate-fadeInUp">
          <h3 className="analytics-title">Verification Trends</h3>
          <div className="chart-placeholder large">
            <i className="fas fa-chart-line"></i>
            <p>Monthly verification trends chart</p>
          </div>
        </div>

        <div className="analytics-card card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <h3 className="analytics-title">Success Rate by Course</h3>
          <div className="chart-placeholder large">
            <i className="fas fa-chart-pie"></i>
            <p>Course-wise success rate chart</p>
          </div>
        </div>

        <div className="analytics-card card animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <h3 className="analytics-title">Fraud Detection</h3>
          <div className="chart-placeholder large">
            <i className="fas fa-shield-alt"></i>
            <p>Fraud detection statistics</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="settings-content">
      <div className="settings-card card animate-fadeInUp">
        <h3 className="settings-title">Institution Settings</h3>
        <div className="settings-form">
          <div className="form-group">
            <label>Institution Name</label>
            <input type="text" defaultValue="University of Technology" />
          </div>
          <div className="form-group">
            <label>Contact Email</label>
            <input type="email" defaultValue="admin@university.edu" />
          </div>
          <div className="form-group">
            <label>API Key</label>
            <div className="api-key-input">
              <input type="text" defaultValue="sk-1234567890abcdef" readOnly />
              <button className="btn btn-secondary btn-sm">Regenerate</button>
            </div>
          </div>
          <div className="form-group">
            <label>Webhook URL</label>
            <input type="url" placeholder="https://your-domain.com/webhook" />
          </div>
          <button className="btn btn-primary">Save Settings</button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'upload':
        return renderUpload();
      case 'certificates':
        return renderCertificates();
      case 'analytics':
        return renderAnalytics();
      case 'settings':
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="institution-portal">
      <div className="portal-sidebar">
        <div className="sidebar-header">
          <div className="institution-logo">
            <i className="fas fa-university"></i>
            <span>Institution Portal</span>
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
              <i className="fas fa-user"></i>
            </div>
            <div className="user-details">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">Institution Admin</span>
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
        .institution-portal {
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

        .institution-logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: var(--text-primary);
        }

        .institution-logo i {
          color: var(--primary-blue);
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

        .dashboard-content {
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

        .dashboard-charts {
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

        .chart-placeholder.large {
          height: 400px;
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

        .upload-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .upload-card {
          padding: var(--space-8);
        }

        .upload-title {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-2);
        }

        .upload-title i {
          color: var(--primary-blue);
        }

        .upload-subtitle {
          color: var(--text-secondary);
          margin-bottom: var(--space-6);
        }

        .upload-zone {
          border: 2px dashed var(--glass-border);
          border-radius: var(--radius-xl);
          padding: var(--space-12);
          text-align: center;
          margin-bottom: var(--space-6);
        }

        .upload-icon {
          font-size: var(--font-size-5xl);
          color: var(--primary-blue);
          margin-bottom: var(--space-4);
        }

        .upload-zone h4 {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-2);
        }

        .upload-zone p {
          color: var(--text-secondary);
          margin-bottom: var(--space-4);
        }

        .upload-formats {
          display: flex;
          gap: var(--space-4);
          justify-content: center;
          font-size: var(--font-size-sm);
          color: var(--text-light);
          margin-bottom: var(--space-4);
        }

        .upload-template {
          padding: var(--space-4);
          background: var(--glass-bg);
          border-radius: var(--radius-lg);
        }

        .upload-template h4 {
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: var(--space-2);
        }

        .upload-template p {
          color: var(--text-secondary);
          margin-bottom: var(--space-4);
        }

        .upload-progress {
          padding: var(--space-6);
        }

        .progress-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-4);
        }

        .progress-item {
          margin-bottom: var(--space-4);
        }

        .progress-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: var(--space-2);
        }

        .progress-info span:first-child {
          color: var(--text-primary);
          font-weight: 500;
        }

        .progress-info span:last-child {
          color: var(--text-secondary);
          font-weight: 600;
        }

        .certificates-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .certificates-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--space-4);
        }

        .certificates-title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--text-primary);
        }

        .certificates-actions {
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

        .table-container {
          overflow-x: auto;
        }

        .certificates-table-content {
          width: 100%;
          border-collapse: collapse;
        }

        .certificates-table-content th {
          background: var(--bg-tertiary);
          padding: var(--space-4);
          text-align: left;
          font-weight: 600;
          color: var(--text-primary);
          border-bottom: 1px solid var(--glass-border);
        }

        .certificates-table-content td {
          padding: var(--space-4);
          border-bottom: 1px solid var(--glass-border);
          color: var(--text-primary);
        }

        .status-badge {
          padding: var(--space-1) var(--space-3);
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: capitalize;
        }

        .status-badge.verified {
          background: rgba(16, 185, 129, 0.1);
          color: var(--success-green);
        }

        .status-badge.pending {
          background: rgba(245, 158, 11, 0.1);
          color: var(--warning-yellow);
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

        .analytics-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .analytics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: var(--space-6);
        }

        .analytics-card {
          padding: var(--space-6);
        }

        .analytics-title {
          font-size: var(--font-size-xl);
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

        .settings-form input {
          padding: var(--space-3);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          background: var(--glass-bg);
          color: var(--text-primary);
        }

        .api-key-input {
          display: flex;
          gap: var(--space-2);
        }

        .api-key-input input {
          flex: 1;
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

          .dashboard-charts {
            grid-template-columns: 1fr;
          }

          .certificates-header {
            flex-direction: column;
            align-items: stretch;
          }

          .certificates-actions {
            flex-direction: column;
          }

          .search-box input {
            min-width: auto;
            width: 100%;
          }

          .analytics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default InstitutionPortal;
