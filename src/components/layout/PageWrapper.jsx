import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PageWrapper.css';

const PageWrapper = ({ children, title, actions }) => {
  const location = useLocation();

  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ label: 'Home', path: '/dashboard' }];

    paths.forEach((path, index) => {
      const label = path.charAt(0).toUpperCase() + path.slice(1);
      const fullPath = '/' + paths.slice(0, index + 1).join('/');
      breadcrumbs.push({ label, path: fullPath });
    });

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header-left">
          <div className="breadcrumbs">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.path} className="breadcrumb-item">
                {index > 0 && <ChevronRight size={14} className="breadcrumb-separator" />}
                {index === breadcrumbs.length - 1 ? (
                  <span className="breadcrumb-active">{crumb.label}</span>
                ) : (
                  <Link to={crumb.path} className="breadcrumb-link">
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </div>
          <h1 className="page-title">{title}</h1>
        </div>
        {actions && <div className="page-actions">{actions}</div>}
      </div>
      <div className="page-content">{children}</div>
    </div>
  );
};

export default PageWrapper;
