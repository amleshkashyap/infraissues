import { useOutletContext } from 'react-router-dom'
import style from './css/user-management.module.css'
import Modal from "./Modal.jsx";
import RaiseIssue from "./RaiseIssue.jsx";
import {useState} from "react";
import AddUser from "./AddUser.jsx";

function UserManagement() {
  const { users, issues } = useOutletContext()
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);


    function getAssignedCount(userId) {
    return issues.filter(
      (issue) =>
        issue.assignedTo === userId &&
        (issue.status === 'PROCESSING' || issue.status === 'CREATED'),
    ).length
  }
  return (
    <section className={style.page}>
      <div className={style.heading}>
        <div>
          <h2>User management</h2>
          <p>View user information.</p>
        </div>
        <span className={style.count}>{users.length} users</span>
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
            <AddUser
                onClose={() => setIsCreateModalOpen(false)}
            />
        </Modal>

      <div className={style.staffList}>
        {users.map((user) => (
          <article className={style.staffCard} key={user.id}>
            <div className={style.avatar} aria-hidden="true">
              {user.name.charAt(0)}
            </div>
            <div className={style.staffInfo}>
              <h3>{user.name}</h3>
              <p>{user.id}</p>
            </div>
            <span className={style.workload}>
              {getAssignedCount(user.id)} active complaints
            </span>
          </article>
        ))}
      </div>
      <p className={style.demoNote}>
        User directory and assignment counts use sample dashboard data.
      </p>
    </section>
  )
}

export default UserManagement
