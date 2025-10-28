import PageWrapper from '../components/layout/PageWrapper';

const Tasks = () => {
  return (
    <PageWrapper title="Tasks">
      <div className="dashboard-card">
        <div className="dashboard-card-header">
          <h3>Tasks Management</h3>
          <p>Kanban board and task list view</p>
        </div>
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-color-secondary)' }}>
          <p>Task management interface with Kanban board will be displayed here.</p>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Tasks;
