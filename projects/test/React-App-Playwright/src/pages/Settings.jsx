import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/common/Button';
import Avatar from '../components/common/Avatar';
import { User, Mail, Briefcase, Moon, Sun, Bell, Lock } from 'lucide-react';

const Settings = () => {
  const { user, updateProfile } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [role, setRole] = useState(user?.role || '');

  const handleSaveProfile = () => {
    updateProfile({ name, email, role });
  };

  return (
    <PageWrapper title="Settings">
      <div className="grid">
        <div className="col-12 lg:col-4">
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h3>Profile Picture</h3>
            </div>
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <Avatar 
                src={user?.avatar} 
                name={user?.name} 
                size="xlarge"
              />
              <p style={{ marginTop: '1rem', color: 'var(--text-color-secondary)', fontSize: '0.875rem' }}>
                Upload new profile picture
              </p>
              <Button variant="outline" size="small" style={{ marginTop: '1rem' }}>
                Change Photo
              </Button>
            </div>
          </div>
        </div>

        <div className="col-12 lg:col-8">
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h3>Profile Information</h3>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                  <User size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                  Full Name
                </label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem 1rem', 
                    border: '2px solid var(--surface-border)', 
                    borderRadius: '10px',
                    background: 'var(--surface-ground)',
                    color: 'var(--text-color)',
                    fontSize: '0.9375rem'
                  }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                  <Mail size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                  Email Address
                </label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem 1rem', 
                    border: '2px solid var(--surface-border)', 
                    borderRadius: '10px',
                    background: 'var(--surface-ground)',
                    color: 'var(--text-color)',
                    fontSize: '0.9375rem'
                  }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                  <Briefcase size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                  Role
                </label>
                <input 
                  type="text" 
                  value={role} 
                  onChange={(e) => setRole(e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem 1rem', 
                    border: '2px solid var(--surface-border)', 
                    borderRadius: '10px',
                    background: 'var(--surface-ground)',
                    color: 'var(--text-color)',
                    fontSize: '0.9375rem'
                  }}
                />
              </div>

              <Button onClick={handleSaveProfile}>Save Changes</Button>
            </div>
          </div>

          <div className="dashboard-card" style={{ marginTop: '1.5rem' }}>
            <div className="dashboard-card-header">
              <h3>Preferences</h3>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
                    <strong>Dark Mode</strong>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-color-secondary)' }}>
                    Switch between light and dark theme
                  </p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input 
                    type="checkbox" 
                    checked={isDarkMode} 
                    onChange={toggleTheme}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: isDarkMode ? '#3b82f6' : '#d1d5db',
                    borderRadius: '24px',
                    transition: '0.3s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      content: '""',
                      height: '18px',
                      width: '18px',
                      left: isDarkMode ? '26px' : '3px',
                      bottom: '3px',
                      background: 'white',
                      borderRadius: '50%',
                      transition: '0.3s'
                    }}></span>
                  </span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <Bell size={18} />
                    <strong>Notifications</strong>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-color-secondary)' }}>
                    Enable desktop notifications
                  </p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input 
                    type="checkbox" 
                    defaultChecked
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: '#3b82f6',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: '26px',
                      bottom: '3px',
                      background: 'white',
                      borderRadius: '50%'
                    }}></span>
                  </span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <Lock size={18} />
                    <strong>Two-Factor Authentication</strong>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-color-secondary)' }}>
                    Add an extra layer of security
                  </p>
                </div>
                <Button variant="outline" size="small">Enable</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Settings;
