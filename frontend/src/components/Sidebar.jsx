
import { NavLink, Link } from 'react-router-dom'
import style from './css/sidebar.module.css'

function Sidebar({ role }) {

  const roleName = role;
  let dashboardPath;
  switch (role) {
    case "ROLE_ADMIN":
      dashboardPath = '/adminDashboard';
      break;
    case "ROLE_STAFF":
      dashboardPath = '/staffDashboard';
      break;
    case "ROLE_STUDENT":
      dashboardPath = '/simpleDashboard';
      break;
    case "ROLE_FACULTY":
      dashboardPath = '/simpleDashboard';
      break;
    default:
      dashboardPath = '/simpleDashboard';
      break;
  }

  const studentLinks = [
    { label: 'Raise Issue', path: `${dashboardPath}/raiseIssue`, icon: '+' },
    { label: 'My Complaints', path: `${dashboardPath}/myIssues`, icon: '≡' },
    { label: 'Profile', path: `${dashboardPath}/profile`, icon: '○' },
    { label: 'Logout', path: '/logout', icon: '↪' },
  ]

  const facultyLinks = [
    { label: 'Raise Issue', path: `${dashboardPath}/raiseIssue`, icon: '+' },
    { label: 'My Issues', path: `${dashboardPath}/myIssues`, icon: '≡' },
    { label: 'Profile', path: `${dashboardPath}/profile`, icon: '○' },
    { label: 'Logout', path: '/logout', icon: '↪' },
  ]

  const staffLinks = [
    { label: 'New Issues', path: `${dashboardPath}/`, icon: '+' },
    { label: 'Assigned Issues', path: `${dashboardPath}/assignedIssues`, icon: '≡' },
    { label: 'Raise Issue', path: `${dashboardPath}/raiseIssue`, icon: '+' },
    { label: 'Profile', path: `${dashboardPath}/profile`, icon: '○' },
    { label: 'Logout', path: '/logout', icon: '↪' },
  ]

  const adminLinks = [
    { label: 'Assign Issues', path: `${dashboardPath}/assignIssues`, icon: '↗' },
    { label: 'Raise Issue', path: `${dashboardPath}/raiseIssue`, icon: '+' },
    { label: 'All Issues', path: `${dashboardPath}/allIssues`, icon: '≡' },
    { label: 'Staff Management', path: `${dashboardPath}/staffManagement`, icon: '♙' },
    { label: 'User Management', path: `${dashboardPath}/userManagement`, icon: '♙' },
    { label: 'Profile', path: `${dashboardPath}/profile`, icon: '○' },
    { label: 'Add Building', path: `${dashboardPath}/addBuilding`, icon: '+' },
    { label: 'All Buildings', path: `${dashboardPath}/allBuildings`, icon: '≡' },
    { label: 'Add Category', path: `${dashboardPath}/addCategory`, icon: '+' },
    { label: 'All Categories', path: `${dashboardPath}/allCategories`, icon: '≡' },
    { label: 'Add Device', path: `${dashboardPath}/addDevice`, icon: '+' },
    { label: 'All Devices', path: `${dashboardPath}/allDevices`, icon: '≡' },
    { label: 'Add User', path: `${dashboardPath}/addUser`, icon: '+' },
    { label: 'Logout', path: '/logout', icon: '↪' },
  ]

  // Select links according to role
  let navigationLinks = []

  if (role === 'ROLE_STUDENT') {
    navigationLinks = studentLinks
  }
  else if (role === 'ROLE_FACULTY') {
    navigationLinks = facultyLinks
  }
  else if (role === 'ROLE_STAFF') {
    navigationLinks = staffLinks
  }
  else if (role === 'ROLE_ADMIN') {
    navigationLinks = adminLinks
  }

  console.log("Rendering Sidebar");
  console.log(role);

  return (
    <aside className={style.sidebar}>

      <div className={style.brand}>
        <div className={style.brandMark} aria-hidden="true">
          College
        </div>
        <span>helpdesk</span>
      </div>

      <div className={style.sectionLabel}>MENU</div>

      <nav aria-label="Dashboard navigation" className={style.navigation}>
        {navigationLinks.map((item) => (
          item.label === 'Logout' ? (
            <Link
              className={style.navLink}
              key={item.path}
              to={item.path}
            >
              <span className={style.navIcon}>{item.icon}</span>
              {item.label}
            </Link>
          ) : (
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? `${style.navLink} ${style.active}`
                  : style.navLink
              }
              end={item.path === dashboardPath}
              key={item.path}
              to={item.path}
            >
              <span className={style.navIcon}>{item.icon}</span>
              {item.label}
            </NavLink>
          )
        ))}
      </nav>

      <div className={style.sidebarFooter}>
        <div className={style.roleBadge}>
          <span className={style.avatar} aria-hidden="true">
            {roleName.charAt(0)}
          </span>
          <span>
            <strong>{roleName}</strong>
          </span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
