import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import style from './css/assign-issues.module.css'
import {toast} from "react-toastify";

function AssignIssues() {
  const { issues, staff, onAssignComplaint } = useOutletContext()
  const accountId = localStorage.getItem("accountId");
  const [selectedStaff, setSelectedStaff] = useState({})
  const unassignedIssues = issues.filter(
    (issue) => (issue.status === 'CREATED' && !issue.assignedTo)
  );

  function handleStaffChange(event) {
    console.log(event.target);
    const { name, value } = event.target
    setSelectedStaff({ ...selectedStaff, [name]: value })
  }

  async function handleAssignIssue(issueId) {
      try {
        await assignIssue({
          assignedTo: selectedStaff[issueId],
          issueState: "ASSIGNED"
        }, issueId);
        toast.success('Successfully Created Issue.')
        // Reload first page so newly-created employee can be seen.
      } catch (err) {
        console.error(err.message);
        toast.error('Failed To Create Issue');
      } finally {
        // do nothing
      }
  }

  const assignIssue = async (issue, issueId) => {
    const token = localStorage.getItem("jwt");
    const response = await fetch(
        `/api/v1/accounts/${accountId}/issues/${issueId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(issue),
        }
    );
    if (!response.ok) {
      throw new Error("Failed to create issue.");
    }
    return response.json();
  };

  function handleAssignClick(issueId) {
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
                  <h3>{issue.heading}</h3>
                </div>
                <span className={style.status}>{issue.status}</span>
              </div>
              <p className={style.description}>{issue.details}</p>
              <div className={style.details}>
                <span>Category: {issue.categoryName}</span>
                <span>Submitted by: {issue.firstName} {issue.lastName}</span>
                <span>Date: {issue.createdOn}</span>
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
                      {st.name}
                    </option>
                  ))}
                </select>
                <button
                  className={style.assignButton}
                  disabled={!selectedStaff[issue.id]}
                  onClick={() => handleAssignIssue(issue.id)}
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
