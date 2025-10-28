import PageWrapper from '../components/layout/PageWrapper';

const Calendar = () => {
  return (
    <PageWrapper title="Calendar">
      <div className="dashboard-card">
        <div className="dashboard-card-header">
          <h3>Calendar View</h3>
          <p>Events, deadlines, and meetings</p>
        </div>
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-color-secondary)' }}>
          <p>Calendar interface with events and deadlines will be displayed here.</p>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Calendar;
