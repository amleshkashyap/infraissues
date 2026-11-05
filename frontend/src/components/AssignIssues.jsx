import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import style from './css/assign-issues.module.css'

function AssignIssues() {
  const { issues, staff, onAssignComplaint } = useOutletContext()
  const [selectedStaff, setSelectedStaff] = useState({})
  const unassignedIssues = issues.filter(
    (issue) =>
      (issue.status === 'CREATED' && !issue.assignedTo) ||
      issue.status === 'Reassigned',
  )

  function handleStaffChange(event) {
    const { name, value } = event.target
    setSelectedStaff({ ...selectedStaff, [name]: value })
  }

  function handleAssignClick(issueId) {
    const staffId = selectedStaff[issueId]

    if (!staffId) {
      return
    }

    onAssignComplaint(issueId, staffId)
    setSelectedStaff({ ...selectedStaff, [issueId]: '' })
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <div>
          <h2>Assign complaints</h2>
          <p>Choose a staff member for new and reassigned complaints.</p>
        </div>
        <span className={style.count}>{unassignedIssues.length} to assign</span>
      </div>

      <div className={style.complaintList}>
        {unassignedIssues.length === 0 ? (
          <div className={style.emptyState}>
            <h3>All caught up</h3>
            <p>There are no new complaints waiting for assignment.</p>
          </div>
        ) : (
          unassignedIssues.map((issue) => (
            <article className={style.complaintCard} key={issue.id}>
              <div className={style.cardHeader}>
                <div>
                  <span className={style.complaintId}>{issue.id}</span>
                  <h3>{issue.subject}</h3>
                </div>
                <span className={style.status}>{issue.status}</span>
              </div>
              <p className={style.description}>{issue.description}</p>
              <div className={style.details}>
                <span>Category: {issue.category}</span>
                <span>Submitted by: {issue.submittedBy}</span>
                <span>Date: {issue.submittedDate}</span>
              </div>
              <div className={style.assignActions}>
                <label className={style.visuallyHidden} htmlFor={`staff-${issue.id}`}>
                  Assign {issue.id} to staff
                </label>
                <select
                  id={`staff-${issue.id}`}
                  name={issue.id}
                  onChange={handleStaffChange}
                  value={selectedStaff[issue.id] || ''}
                >
                  <option disabled value="">
                    Select staff member
                  </option>
                  {staff.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} — {st.department}
                    </option>
                  ))}
                </select>
                <button
                  className={style.assignButton}
                  disabled={!selectedStaff[issue.id]}
                  onClick={() => handleAssignClick(issue.id)}
                  type="button"
                >
                  Assign
                </button>
              </div>
            </article>
          ))
        )}
      </div>
      <p className={style.demoNote}>
        Demo mode: assignments are kept in the current dashboard session only.
      </p>
    </section>
  )
}

export default AssignIssues
