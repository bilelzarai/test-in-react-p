import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { FolderKanban, CheckSquare, Users, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PageWrapper from '../components/layout/PageWrapper';
import StatCard from '../components/common/StatCard';
import Badge from '../components/common/Badge';
import Avatar from '../components/common/Avatar';
import './Dashboard.css';

const Dashboard = () => {
  const { projects, tasks, users } = useApp();

  // Calculate statistics
  const activeProjects = projects.filter(p => p.status === 'in-progress').length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Prepare data for charts
  const projectStatusData = [
    { name: 'In Progress', value: projects.filter(p => p.status === 'in-progress').length, color: '#3b82f6' },
    { name: 'Completed', value: projects.filter(p => p.status === 'completed').length, color: '#10b981' },
    { name: 'Planning', value: projects.filter(p => p.status === 'planning').length, color: '#f59e0b' }
  ];

  const taskStatusData = [
    { name: 'Todo', value: tasks.filter(t => t.status === 'todo').length, color: '#6b7280' },
    { name: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, color: '#3b82f6' },
    { name: 'Completed', value: tasks.filter(t => t.status === 'completed').length, color: '#10b981' }
  ];

  const projectProgressData = projects.slice(0, 5).map(p => ({
    name: p.name.length > 15 ? p.name.substring(0, 15) + '...' : p.name,
    progress: p.progress
  }));

  const monthlyData = [
    { month: 'Jan', tasks: 45, projects: 3 },
    { month: 'Feb', tasks: 52, projects: 4 },
    { month: 'Mar', tasks: 61, projects: 5 },
    { month: 'Apr', tasks: 58, projects: 4 },
    { month: 'May', tasks: 70, projects: 6 },
    { month: 'Jun', tasks: 65, projects: 5 }
  ];

  const recentTasks = tasks.slice(0, 5);
  const activeTeam = users.filter(u => u.status === 'online');

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in-progress': return 'primary';
      case 'todo': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <PageWrapper title="Dashboard">
      {/* Statistics Cards */}
      <div className="grid">
        <div className="col-12 md:col-6 lg:col-3">
          <StatCard
            icon={<FolderKanban />}
            title="Active Projects"
            value={activeProjects}
            subtitle={`${projects.length} total projects`}
            color="primary"
            trend={{ direction: 'up', value: '+12%' }}
          />
        </div>
        <div className="col-12 md:col-6 lg:col-3">
          <StatCard
            icon={<CheckSquare />}
            title="Tasks Completed"
            value={completedTasks}
            subtitle={`${taskCompletionRate}% completion rate`}
            color="success"
            trend={{ direction: 'up', value: '+8%' }}
          />
        </div>
        <div className="col-12 md:col-6 lg:col-3">
          <StatCard
            icon={<Users />}
            title="Team Members"
            value={users.length}
            subtitle={`${activeTeam.length} online now`}
            color="info"
          />
        </div>
        <div className="col-12 md:col-6 lg:col-3">
          <StatCard
            icon={<TrendingUp />}
            title="Overall Progress"
            value={`${taskCompletionRate}%`}
            subtitle="Across all projects"
            color="warning"
            trend={{ direction: 'up', value: '+5%' }}
          />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid mt-4">
        {/* Project Progress Bar Chart */}
        <div className="col-12 lg:col-8">
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h3>Project Progress</h3>
              <p>Completion status of active projects</p>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={projectProgressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--surface-border)" />
                  <XAxis dataKey="name" stroke="var(--text-color-secondary)" />
                  <YAxis stroke="var(--text-color-secondary)" />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'var(--surface-card)', 
                      border: '1px solid var(--surface-border)',
                      borderRadius: '8px'
                    }} 
                  />
                  <Bar dataKey="progress" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Task Status Pie Chart */}
        <div className="col-12 lg:col-4">
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h3>Task Distribution</h3>
              <p>Tasks by status</p>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={taskStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {taskStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Monthly Trends Line Chart */}
        <div className="col-12">
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h3>Monthly Trends</h3>
              <p>Tasks and projects over the past 6 months</p>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--surface-border)" />
                  <XAxis dataKey="month" stroke="var(--text-color-secondary)" />
                  <YAxis stroke="var(--text-color-secondary)" />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'var(--surface-card)', 
                      border: '1px solid var(--surface-border)',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Line type="monotone" dataKey="tasks" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="projects" stroke="#8b5cf6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="grid mt-4">
        {/* Recent Tasks */}
        <div className="col-12 lg:col-8">
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h3>Recent Tasks</h3>
              <p>Latest task updates</p>
            </div>
            <div className="task-list">
              {recentTasks.map(task => {
                const assignee = users.find(u => u.id === task.assignedTo);
                return (
                  <div key={task.id} className="task-item">
                    <div className="task-item-left">
                      <div className="task-checkbox">
                        <input type="checkbox" checked={task.status === 'completed'} readOnly />
                      </div>
                      <div className="task-details">
                        <h4>{task.title}</h4>
                        <div className="task-meta">
                          <Badge variant={getPriorityColor(task.priority)} size="small">
                            {task.priority}
                          </Badge>
                          <span className="task-date">
                            <Clock size={14} />
                            Due {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="task-item-right">
                      <Badge variant={getStatusColor(task.status)}>
                        {task.status}
                      </Badge>
                      {assignee && (
                        <Avatar 
                          src={assignee.avatar} 
                          name={assignee.name} 
                          size="small"
                          status={assignee.status}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Team & Quick Stats */}
        <div className="h-full col-12 lg:col-4">
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h3>Active Team</h3>
              <p>{activeTeam.length} members online</p>
            </div>
            <div className="team-list">
              {activeTeam.map(member => (
                <div key={member.id} className="team-member">
                  <Avatar 
                    src={member.avatar} 
                    name={member.name} 
                    size="medium"
                    status={member.status}
                  />
                  <div className="team-member-info">
                    <h4>{member.name}</h4>
                    <p>{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-card quick-stats-card">
            <div className="dashboard-card-header">
              <h3>Quick Stats</h3>
            </div>
            <div className="quick-stats">
              <div className="quick-stat-item">
                <AlertCircle size={20} color="#f59e0b" />
                <div>
                  <strong>8</strong>
                  <span>Pending Reviews</span>
                </div>
              </div>
              <div className="quick-stat-item">
                <Clock size={20} color="#ef4444" />
                <div>
                  <strong>3</strong>
                  <span>Overdue Tasks</span>
                </div>
              </div>
              <div className="quick-stat-item">
                <CheckSquare size={20} color="#10b981" />
                <div>
                  <strong>12</strong>
                  <span>Tasks This Week</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Dashboard;
