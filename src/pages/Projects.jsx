import { useState } from 'react';
import { Plus, Grid, List, Search, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Avatar from '../components/common/Avatar';
import './Projects.css';

const Projects = () => {
  const { projects, users } = useApp();
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in-progress': return 'primary';
      case 'planning': return 'warning';
      default: return 'secondary';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'secondary';
    }
  };

  const actions = (
    <>
      <div className="view-toggle">
        <button 
          className={viewMode === 'grid' ? 'active' : ''} 
          onClick={() => setViewMode('grid')}
        >
          <Grid size={18} />
        </button>
        <button 
          className={viewMode === 'list' ? 'active' : ''} 
          onClick={() => setViewMode('list')}
        >
          <List size={18} />
        </button>
      </div>
      <Button icon={<Plus size={18} />}>New Project</Button>
    </>
  );

  return (
    <PageWrapper title="Projects" actions={actions}>
      <div className="projects-toolbar">
        <div className="search-input">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search projects..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-select">
          <Filter size={18} />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="planning">Planning</option>
          </select>
        </div>
      </div>

      <div className={`projects-${viewMode}`}>
        {filteredProjects.map(project => {
          const teamMembers = project.team.map(id => users.find(u => u.id === id)).filter(Boolean);
          
          return (
            <div key={project.id} className="project-card">
              <div className="project-card-header">
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <div className="project-badges">
                    <Badge variant={getStatusColor(project.status)}>
                      {project.status}
                    </Badge>
                    <Badge variant={getPriorityColor(project.priority)}>
                      {project.priority}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div className="project-card-body">
                <p className="project-description">{project.description}</p>
                
                <div className="project-progress">
                  <div className="progress-header">
                    <span>Progress</span>
                    <strong>{project.progress}%</strong>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="project-stats">
                  <div className="stat-item">
                    <span className="stat-label">Tasks</span>
                    <span className="stat-value">{project.completedTasks}/{project.tasksCount}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Budget</span>
                    <span className="stat-value">${(project.spent/1000).toFixed(0)}k</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Due Date</span>
                    <span className="stat-value">{new Date(project.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  </div>
                </div>
              </div>

              <div className="project-card-footer">
                <div className="project-team">
                  {teamMembers.slice(0, 3).map((member, idx) => (
                    <Avatar 
                      key={member.id}
                      src={member.avatar}
                      name={member.name}
                      size="small"
                      style={{ marginLeft: idx > 0 ? '-8px' : '0' }}
                    />
                  ))}
                  {teamMembers.length > 3 && (
                    <div className="team-count">+{teamMembers.length - 3}</div>
                  )}
                </div>
                <Button variant="outline" size="small">View Details</Button>
              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
};

export default Projects;
