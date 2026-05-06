import React, { useState, useEffect, useContext, createContext } from 'react'
import './App.css'

// Create UserContext for global state management
const UserContext = createContext()

const UserProvider = ({ children }) => {
  const [userSettings, setUserSettings] = useState({
    theme: 'light',
    refreshInterval: 5000,
    notifications: true,
    userName: 'Guest User',
    dashboardLayout: 'grid'
  })

  const updateSettings = (newSettings) => {
    setUserSettings(prev => ({
      ...prev,
      ...newSettings
    }))
  }

  const toggleTheme = () => {
    setUserSettings(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }))
  }

  return (
    <UserContext.Provider value={{ userSettings, updateSettings, toggleTheme }}>
      {children}
    </UserContext.Provider>
  )
}

const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

// Dashboard Component with Real-time Data
const Dashboard = () => {
  const { userSettings, updateSettings, toggleTheme } = useUser()
  const [realTimeData, setRealTimeData] = useState({
    activeUsers: 25,
    pageViews: 120,
    totalRevenue: 450,
    serverUptime: 98.5,
    conversionRate: 2.1
  })
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const generateRealisticData = () => {
      setRealTimeData({
        activeUsers: 25 + Math.floor(Math.random() * 30) - 15,
        pageViews: 120 + Math.floor(Math.random() * 80) - 40,
        totalRevenue: 450 + Math.floor(Math.random() * 300) - 150,
        serverUptime: (98.5 + Math.random() * 1.5).toFixed(2),
        conversionRate: (2.1 + Math.random() * 1).toFixed(2)
      })
      setLastUpdate(new Date())
    }

    generateRealisticData()
    const interval = setInterval(generateRealisticData, userSettings.refreshInterval)

    return () => clearInterval(interval)
  }, [userSettings.refreshInterval])

  const StatCard = ({ title, value, unit, color }) => (
    <div className={`stat-card ${color}`}>
      <h3>{title}</h3>
      <div className="stat-value">
        {value.toLocaleString()}
        {unit && <span className="unit">{unit}</span>}
      </div>
      <div className="last-update">
        Last updated: {lastUpdate.toLocaleTimeString()}
      </div>
    </div>
  )

  const ProgressBar = ({ title, value, max, color }) => (
    <div className={`progress-bar ${color}`}>
      <div className="progress-header">
        <h4>{title}</h4>
        <span>{value}%</span>
      </div>
      <div className="progress-track">
        <div 
          className="progress-fill" 
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  )

  const MiniChart = ({ title, data, color }) => (
    <div className={`mini-chart ${color}`}>
      <h4>{title}</h4>
      <div className="chart-container">
        {data.map((point, index) => (
          <div 
            key={index}
            className="chart-bar"
            style={{ 
              height: `${point}%`,
              backgroundColor: color === 'blue' ? '#3498db' : 
                               color === 'green' ? '#2ecc71' : 
                               color === 'purple' ? '#9b59b6' : '#e67e22'
            }}
          ></div>
        ))}
      </div>
    </div>
  )

  const DataTable = ({ data }) => (
    <div className="data-table">
      <h3>Detailed Metrics</h3>
      <table>
        <thead>
          <tr>
            <th>Metric</th>
            <th>Value</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Active Users</td>
            <td>{data.activeUsers.toLocaleString()}</td>
            <td className="status-good">↑ 12%</td>
          </tr>
          <tr>
            <td>Page Views</td>
            <td>{data.pageViews.toLocaleString()}</td>
            <td className="status-good">↑ 8%</td>
          </tr>
          <tr>
            <td>Conversion Rate</td>
            <td>{data.conversionRate}%</td>
            <td className="status-warning">→ 0%</td>
          </tr>
          <tr>
            <td>Server Uptime</td>
            <td>{data.serverUptime}%</td>
            <td className="status-good">↑ 0.1%</td>
          </tr>
          <tr>
            <td>Response Time</td>
            <td>{data.responseTime}ms</td>
            <td className="status-bad">↑ 15ms</td>
          </tr>
        </tbody>
      </table>
    </div>
  )

  return (
    <div className={`dashboard ${userSettings.theme}`}>
      <div className="dashboard-header">
        <h2>Welcome, {userSettings.userName}!</h2>
        <p>Real-time Dashboard</p>
      </div>
      
      <div className={`dashboard-content ${userSettings.dashboardLayout}`}>
        <StatCard title="Active Users" value={realTimeData.activeUsers} color="blue" />
        <StatCard title="Page Views" value={realTimeData.pageViews} color="green" />
        <StatCard title="Total Revenue" value={realTimeData.totalRevenue} color="purple" />
        <StatCard title="Server Uptime" value={realTimeData.serverUptime} unit="%" color="orange" />
      </div>

      <div className="settings-section">
        <h3>Settings</h3>
        <div className="settings-controls">
          <div className="setting-item">
            <label>User Name:</label>
            <input
              type="text"
              value={userSettings.userName}
              onChange={(e) => updateSettings({ userName: e.target.value })}
              className="setting-input"
            />
          </div>

          <div className="setting-item">
            <label>Theme:</label>
            <button 
              className="theme-toggle"
              onClick={toggleTheme}
            >
              {userSettings.theme === 'light' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>

          <div className="setting-item">
            <label>Refresh Interval:</label>
            <select
              value={userSettings.refreshInterval}
              onChange={(e) => updateSettings({ refreshInterval: parseInt(e.target.value) })}
              className="setting-select"
            >
              <option value={1000}>1 second</option>
              <option value={2000}>2 seconds</option>
              <option value={5000}>5 seconds</option>
              <option value={10000}>10 seconds</option>
              <option value={30000}>30 seconds</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

// Main App Component
function App() {
  return (
    <UserProvider>
      <div className="app">
        <Dashboard />
      </div>
    </UserProvider>
  )
}

export default App
