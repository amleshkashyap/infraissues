import { useOutletContext } from 'react-router-dom'
import style from './css/staff-management.module.css'

function StaffManagement() {
  const { staff, issues } = useOutletContext()

  function getAssignedCount(staffId) {
    return issues.filter(
      (issue) =>
        issue.assignedTo === staffId &&
        (issue.status === 'PROCESSING' || issue.status === 'CREATED'),
    ).length
  }
  return (
    <section className={style.page}>
      <div className={style.heading}>
        <div>
          <h2>Staff management</h2>
          <p>View staff members and their active complaint assignments.</p>
        </div>
        <span className={style.count}>{staff.length} staff members</span>
      </div>

      <div className={style.staffList}>
        {staff.map((st) => (
          <article className={style.staffCard} key={st.id}>
            <div className={style.avatar} aria-hidden="true">
              {st.name.charAt(0)}
            </div>
            <div className={style.staffInfo}>
              <h3>{st.name}</h3>
              <p>{st.id}</p>
            </div>
            <span className={style.workload}>
              {getAssignedCount(st.id)} active complaints
            </span>
          </article>
        ))}
      </div>
      <p className={style.demoNote}>
        Staff directory and assignment counts use sample dashboard data.
      </p>
    </section>
  )
}

export default StaffManagement
