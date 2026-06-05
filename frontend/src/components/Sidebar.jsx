/**
 * Side navigation menu for SMS modules
 */
import { NavLink } from 'react-router-dom';

const menuItems = [
  { path: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
  { path: '/users', icon: 'bi-people', label: 'Users' },
  { path: '/stock-in', icon: 'bi-box-arrow-in-down', label: 'Stock In' },
  { path: '/stock-out', icon: 'bi-box-arrow-up', label: 'Stock Out' },
  { path: '/reports', icon: 'bi-file-earmark-bar-graph', label: 'Reports' },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="d-lg-none position-fixed top-0 start-0 w-100 h-100 no-print"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1030 }}
          onClick={onClose}
        />
      )}

      <aside
        className={`sidebar bg-dark text-white position-fixed top-0 start-0 h-100 no-print ${
          isOpen ? 'show' : ''
        }`}
        style={{
          width: 'var(--sidebar-width)',
          paddingTop: '70px',
          zIndex: 1040,
          transform: isOpen ? 'translateX(0)' : undefined,
        }}
      >
        <div className="px-3 py-2 border-bottom border-secondary">
          <small className="text-muted text-uppercase">Store Management</small>
          <p className="mb-0 small">Kigali, Rwanda</p>
        </div>

        <nav className="nav flex-column p-3">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-link text-white mb-1 rounded ${isActive ? 'bg-primary' : ''}`
              }
              onClick={onClose}
            >
              <i className={`bi ${item.icon} me-2`}></i>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <style>{`
        .sidebar {
          transition: transform 0.3s ease;
        }
        @media (max-width: 991.98px) {
          .sidebar {
            transform: translateX(-100%);
          }
          .sidebar.show {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}

export default Sidebar;
