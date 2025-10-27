import { useApp } from '../context/AppContext';
import PageWrapper from '../components/layout/PageWrapper';
import Avatar from '../components/common/Avatar';
import Badge from '../components/common/Badge';

const Team = () => {
  const { users } = useApp();

  return (
    <PageWrapper title="Team">
      <div className="grid">
        {users.map(member => (
          <div key={member.id} className="col-12 md:col-6 lg:col-4 xl:col-3">
            <div className="dashboard-card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Avatar 
                src={member.avatar} 
                name={member.name} 
                size="xlarge"
                status={member.status}
              />
              <h3 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>{member.name}</h3>
              <p style={{ color: 'var(--text-color-secondary)', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                {member.role}
              </p>
              <Badge variant="info">{member.department}</Badge>
              <p style={{ marginTop: '1rem', fontSize: '0.8125rem', color: 'var(--text-color-secondary)' }}>
                {member.email}
              </p>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
};

export default Team;
