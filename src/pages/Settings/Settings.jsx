import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import PageWrapper from '../../components/PageWrapper';
import Button from '../../components/Button';
import Avatar from '../../components/Avatar';
import { User, Mail, Briefcase, Moon, Sun, Bell, Lock, Github, Twitter, Linkedin } from 'lucide-react';

const Settings = () => {
    const { user, updateProfile } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    const [profile, setProfile] = useState({
        name: user?.name ?? '',
        email: user?.email ?? '',
        role: user?.role ?? '',
        github: user?.github ?? '',
        twitter: user?.twitter ?? '',
        linkedin: user?.linkedin ?? ''
    });

    const { name, email, role, github, twitter, linkedin } = profile;

    const handleChange = (field, value) => {
        setProfile(p => ({ ...p, [field]: value }));
    };

    // Optional helper to sync with user object when needed:
    const resetProfileFromUser = () => {
        setProfile({
            name: user?.name ?? '',
            email: user?.email ?? '',
            role: user?.role ?? '',
            github: user?.github ?? '',
            twitter: user?.twitter ?? '',
            linkedin: user?.linkedin ?? ''
        });
    };

    const handleSaveProfile = () => {
        updateProfile({ name, email, role, github, twitter, linkedin });
    };

    const hasUnsaved = (
        name !== user?.name ||
        email !== user?.email ||
        role !== user?.role ||
        github !== (user?.github || '') ||
        twitter !== (user?.twitter || '') ||
        linkedin !== (user?.linkedin || '')
    );

    return (
        <PageWrapper title="Settings">
            <div className="grid">
                <div className="h-full col-12 lg:col-2">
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
                            <div style={{ marginTop: '1rem', textAlign: 'center', width: '100%' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                    {/* Show saved user values only; local edits are applied after updateProfile */}
                                    <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-color)' }}>
                                        {user?.name}
                                    </div>

                                    <span style={{
                                        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                                        color: '#fff',
                                        padding: '0.35rem 0.6rem',
                                        borderRadius: '8px',
                                        fontSize: '0.75rem',
                                        fontWeight: 600
                                    }}>
                                        {user?.role || 'Member'}
                                    </span>

                                    <a href={`mailto:${user?.email}`} style={{ color: 'var(--text-color-secondary)', fontSize: '0.875rem', textDecoration: 'none', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                        <Mail size={14} />
                                        <span>{user?.email}</span>
                                    </a>

                                    {/* Social links (new) */}
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', justifyContent: 'center' }}>
                                        <a href={user?.github || '#'} aria-label="GitHub" style={{ width: 36, height: 36, borderRadius: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-100)', color: 'var(--text-color-secondary)', textDecoration: 'none' }}>
                                            <Github size={16} />
                                        </a>
                                        <a href={user?.twitter || '#'} aria-label="Twitter" style={{ width: 36, height: 36, borderRadius: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-100)', color: 'var(--text-color-secondary)', textDecoration: 'none' }}>
                                            <Twitter size={16} />
                                        </a>
                                        <a href={user?.linkedin || '#'} aria-label="LinkedIn" style={{ width: 36, height: 36, borderRadius: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-100)', color: 'var(--text-color-secondary)', textDecoration: 'none' }}>
                                            <Linkedin size={16} />
                                        </a>
                                    </div>
                                    {/* indicate when there are unsaved edits */}
                                    {hasUnsaved && (
                                        <div style={{ marginTop: '0.5rem' }}>
                                            <div style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                background: 'rgba(59,130,246,0.08)',
                                                color: 'var(--text-color)',
                                                padding: '8px 12px',
                                                borderRadius: '999px',
                                                fontSize: '0.8125rem'
                                            }}>
                                                <span style={{ fontWeight: 600, color: '#ef4444' }}>Unsaved changes information</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <p style={{ margin: '1rem', color: 'var(--text-color-secondary)', fontSize: '0.875rem' }}>
                                Upload new profile picture
                            </p>
                            <Button variant="outline" size="small" style={{ marginTop: '1rem' }}>
                                Change Photo
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="h-full col-12 lg:col-10">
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
                                    onChange={(e) => handleChange('name', e.target.value)}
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
                                    onChange={(e) => handleChange('email', e.target.value)}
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
                                    onChange={(e) => handleChange('role', e.target.value)}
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
                                    <Github size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                                    GitHub URL
                                </label>
                                <input
                                    type="url"
                                    value={github}
                                    onChange={(e) => handleChange('github', e.target.value)}
                                    placeholder="https://github.com/username"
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
                                    <Twitter size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                                    Twitter URL
                                </label>
                                <input
                                    type="url"
                                    value={twitter}
                                    onChange={(e) => handleChange('twitter', e.target.value)}
                                    placeholder="https://twitter.com/username"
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
                                    <Linkedin size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                                    LinkedIn URL
                                </label>
                                <input
                                    type="url"
                                    value={linkedin}
                                    onChange={(e) => handleChange('linkedin', e.target.value)}
                                    placeholder="https://www.linkedin.com/in/username"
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
