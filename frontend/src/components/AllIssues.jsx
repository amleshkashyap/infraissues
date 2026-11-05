import { useOutletContext } from 'react-router-dom'
import style from './css/all-issues.module.css'

function AllIssues() {
  const { complaints, availableStaff } = useOutletContext()

  function getStaffName(staffId) {
    const staff = availableStaff.find((member) => member.id === staffId)
    return staff ? staff.name : staffId || 'Unassigned'
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <div>
          <h2>All complaints</h2>
          <p>Review every complaint and its current assignment and status.</p>
        </div>
        <span className={style.count}>{complaints.length} total</span>
      </div>

      <div className={style.tableCard}>
        <div className={style.demoNote}>Sample data for dashboard preview</div>
        <div className={style.tableScroll}>
          <table className={style.table}>
            <thead>
              <tr>
                <th scope="col">Complaint</th>
                <th scope="col">Submitted by</th>
                <th scope="col">Assigned staff</th>
                <th scope="col">Date</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((complaint) => (
                <tr key={complaint.id}>
                  <td>
                    <strong>{complaint.subject}</strong>
                    <span className={style.complaintId}>{complaint.id}</span>
                    <span className={style.description}>{complaint.description}</span>
                  </td>
                  <td>{complaint.submittedBy}</td>
                  <td>{getStaffName(complaint.assignedTo)}</td>
                  <td>{complaint.submittedDate}</td>
                  <td>
                    <span className={style.status}>{complaint.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default AllIssues
