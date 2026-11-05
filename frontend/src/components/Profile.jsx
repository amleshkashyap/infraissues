import { useOutletContext } from 'react-router-dom'
import style from './css/profile.module.css'

function Profile() {
  const { role, userId } = useOutletContext()
  const roleName = role.charAt(0).toUpperCase() + role.slice(1)

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <h2>Profile</h2>
        <p>Your account information.</p>
      </div>

      <div className={style.profileCard}>
        <div className={style.avatar} aria-hidden="true">
          S
        </div>
        <div className={style.details}>
          <div className={style.field}>
            <span className={style.label}>Role</span>
            <span className={style.value}>{roleName}</span>
          </div>
          <div className={style.field}>
            <span className={style.label}>Student ID</span>
            <span className={style.value}>{userId || 'No student ID provided'}</span>
          </div>
        </div>
        <p className={style.demoNote}>
          Profile information is for display only in this frontend demo.
        </p>
      </div>
    </section>
  )
}

export default Profile
