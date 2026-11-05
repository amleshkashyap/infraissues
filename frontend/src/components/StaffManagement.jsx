import { useOutletContext } from 'react-router-dom'
import style from './css/staff-management.module.css'

function StaffManagement() {
  const { availableStaff, complaints } = useOutletContext()

  function getAssignedCount(staffId) {
    return complaints.filter(
      (complaint) =>
        complaint.assignedTo === staffId &&
        (complaint.status === 'Processing' || complaint.status === 'New'),
    ).length
  }
  return (
    <section className={style.page}>
      <div className={style.heading}>
        <div>
          <h2>Staff management</h2>
          <p>View staff members and their active complaint assignments.</p>
        </div>
        <span className={style.count}>{availableStaff.length} staff members</span>
      </div>

      <div className={style.staffList}>
        {availableStaff.map((staff) => (
          <article className={style.staffCard} key={staff.id}>
            <div className={style.avatar} aria-hidden="true">
              {staff.name.charAt(0)}
            </div>
            <div className={style.staffInfo}>
              <h3>{staff.name}</h3>
              <p>{staff.id}</p>
            </div>
            <span className={style.department}>{staff.department}</span>
            <span className={style.workload}>
              {getAssignedCount(staff.id)} active complaints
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
