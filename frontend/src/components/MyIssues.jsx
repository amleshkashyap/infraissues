import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import style from './css/assigned-issues.module.css'
import Modal from "./Modal.jsx";
import RaiseIssue from "./RaiseIssue.jsx";

function MyIssues() {
    const { issues, userId, onResolveIssue } = useOutletContext();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);


    const [activeTab, setActiveTab] = useState('Processing')
    const staffId = userId || 'STAFF-DEMO'
    const assignedComplaints = issues.filter(
        (complaint) =>
            complaint.assignedTo === staffId &&
            complaint.status === activeTab,
    )

    function handleTabChange(event) {
        setActiveTab(event.currentTarget.value)
    }

    return (
        <section className={style.page}>
            <div className={style.heading}>
                <div>
                    <h2>Assigned complaints</h2>
                    <p>Review accepted complaints and update their resolution status.</p>
                </div>
                <span className={style.count}>{assignedComplaints.length} {activeTab.toLowerCase()}</span>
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

            <div aria-label="Complaint status" className={style.tabs} role="tablist">
                <button
                    aria-controls="assigned-complaints-panel"
                    aria-selected={activeTab === 'Processing'}
                    className={activeTab === 'Processing' ? style.activeTab : style.tab}
                    id="processing-tab"
                    onClick={handleTabChange}
                    role="tab"
                    type="button"
                    value="Processing"
                >
                    Processing
                </button>
                <button
                    aria-controls="assigned-complaints-panel"
                    aria-selected={activeTab === 'Resolved'}
                    className={activeTab === 'Resolved' ? style.activeTab : style.tab}
                    id="resolved-tab"
                    onClick={handleTabChange}
                    role="tab"
                    type="button"
                    value="Resolved"
                >
                    Resolved
                </button>
            </div>

            <div
                aria-labelledby={activeTab === 'Processing' ? 'processing-tab' : 'resolved-tab'}
                className={style.complaintList}
                id="assigned-complaints-panel"
                role="tabpanel"
            >
                {assignedComplaints.length === 0 ? (
                    <div className={style.emptyState}>
                        <h3>No {activeTab.toLowerCase()} complaints</h3>
                        <p>Complaints in this status will appear here.</p>
                    </div>
                ) : (
                    assignedComplaints.map((complaint) => (
                        <article className={style.complaintCard} key={complaint.id}>
                            <div className={style.cardHeader}>
                                <div>
                                    <span className={style.complaintId}>{complaint.id}</span>
                                    <h3>{complaint.subject}</h3>
                                </div>
                                <span
                                    className={activeTab === 'Resolved' ? style.resolvedStatus : style.processingStatus}
                                >
                  {complaint.status}
                </span>
                            </div>

                            <p className={style.description}>{complaint.description}</p>

                            <div className={style.details}>
                                <span>Category: {complaint.category}</span>
                                <span>Submitted by: {complaint.submittedBy}</span>
                                <span>Date: {complaint.submittedDate}</span>
                            </div>

                            {activeTab === 'Processing' && (
                                <div className={style.actions}>
                                    <button
                                        className={style.resolveButton}
                                        onClick={() => onResolveIssue(complaint.id)}
                                        type="button"
                                    >
                                        Mark as resolved
                                    </button>
                                </div>
                            )}
                        </article>
                    ))
                )}
            </div>
            <p className={style.demoNote}>
                Demo mode: complaint updates are kept in the current dashboard session only.
            </p>
        </section>
    )
}

export default MyIssues
