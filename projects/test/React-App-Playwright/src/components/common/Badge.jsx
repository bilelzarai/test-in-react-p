import './Badge.css';

const Badge = ({ children, variant = 'primary', size = 'medium', rounded = false }) => {
  const classes = [
    'custom-badge',
    `badge-${variant}`,
    `badge-${size}`,
    rounded ? 'badge-rounded' : ''
  ].filter(Boolean).join(' ');

  return <span className={classes}>{children}</span>;
};

export default Badge;
