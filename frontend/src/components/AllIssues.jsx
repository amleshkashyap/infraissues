import { useOutletContext } from 'react-router-dom'
import style from './css/all-issues.module.css'
import Modal from "./Modal.jsx";
import AddDevice from "./AddDevice.jsx";
import {useState} from "react";
import RaiseIssue from "./RaiseIssue.jsx";

function AllIssues() {
  const { issues, staff } = useOutletContext()
  console.log("Reading All Issues");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);


  function getStaffName(staffId) {
    const st = staff.find((member) => member.id === staffId)
    return st ? st.name : staffId || 'Unassigned'
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <div>
          <h2>All complaints</h2>
          <p>Review every complaint and its current assignment and status.</p>
        </div>
        <span className={style.count}>{issues.length} total</span>
        <button
            onClick={() => setIsCreateModalOpen(true)}
            className={style.submitButton}
            type="submit"
        >
          + Create New
        </button>
      </div>

      <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="Raise New Issue"
      >
        <RaiseIssue
            onClose={() => setIsCreateModalOpen(false)}
        />
      </Modal>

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
            {issues.length === 0 ? (
                <tr>
                  <td>No Issues Have Been Found.</td>
                </tr>
            ) : (
              issues.map((issue) => (
                <tr key={issue.id}>
                  <td>
                    <strong>{issue.heading}</strong>
                    <span className={style.complaintId}>{issue.id}</span>
                    <span className={style.description}>{issue.details}</span>
                  </td>
                  <td>{issue.createdBy}</td>
                  <td>{getStaffName(issue.assignedTo)}</td>
                  <td>{issue.createdOn}</td>
                  <td>
                    <span className={style.status}>{issue.status}</span>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default AllIssues
