import './Avatar.css';

const Avatar = ({ 
  src, 
  name, 
  size = 'medium', 
  status,
  shape = 'circle' 
}) => {
  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const classes = [
    'custom-avatar',
    `avatar-${size}`,
    `avatar-${shape}`
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {src ? (
        <img src={src} alt={name || 'Avatar'} className="avatar-image" />
      ) : (
        <div className="avatar-initials">{getInitials(name)}</div>
      )}
      {status && <span className={`avatar-status status-${status}`}></span>}
    </div>
  );
};

export default Avatar;
