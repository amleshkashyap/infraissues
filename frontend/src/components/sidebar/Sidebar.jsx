
import { NavLink, Link } from 'react-router-dom'
import style from '../css/sidebar.module.css'

function Sidebar({ role }) {

  const roleName = role;
  const dashboardPath = `/simpleDashboard`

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
    { label: 'New Issues', path: '/staffDashboard', icon: '+' },
    { label: 'Assigned Issues', path: `/staffDashboard/assignedIssues`, icon: '≡' },
    { label: 'Profile', path: `/staffDashboard/profile`, icon: '○' },
    { label: 'Logout', path: '/logout', icon: '↪' },
  ]

  const adminLinks = [
    { label: 'Assign Issues', path: `/adminDashboard/assignIssues`, icon: '↗' },
    { label: 'All Issues', path: `/adminDashboard/allIssues`, icon: '≡' },
    { label: 'Staff Management', path: `/adminDashboard/staffManagement`, icon: '♙' },
    { label: 'Profile', path: `/adminDashboard/profile`, icon: '○' },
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
