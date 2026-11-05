import style from './css/my-issues.module.css'

function MyIssues() {
  return (
    <section className={style.page}>
      <div className={style.heading}>
        <div>
          <h2>My complaints</h2>
          <p>View and follow the status of complaints you’ve submitted.</p>
        </div>
        <span className={style.count}>0 complaints</span>
      </div>

      <div className={style.emptyState}>
        <div aria-hidden="true" className={style.emptyIcon}>
          ≡
        </div>
        <h3>No complaints yet</h3>
        <p>
          Complaints you submit will appear here. This demo does not save submitted
          complaints.
        </p>
      </div>
    </section>
  )
}

export default MyIssues
