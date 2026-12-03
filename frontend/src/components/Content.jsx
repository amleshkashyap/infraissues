import style from './css/content.module.css'

function Content({ children, role, userId }) {
  const roleName = role;
  console.log(roleName);

  return (
    <main className={style.content}>
      <header className={style.header}>
        <div>
          <p className={style.breadcrumb}>Workspace / Dashboard</p>
          <h1 className={style.title}>Dashboard</h1>
        </div>
        <div className={style.account}>
          <span className={style.avatar} aria-hidden="true">
            {roleName.charAt(0)}
          </span>
          <span>{userId || roleName}</span>
        </div>
      </header>

      {role === "ROLE_FACULTY" ? (
        <>
          <section aria-labelledby="welcome-title" className={style.welcomeCard}>
            <p className={style.eyebrow}>{roleName.toUpperCase()} WORKSPACE</p>
            <h2 id="welcome-title">Welcome{userId ? `, ${userId}` : ''}</h2>
            <p>Your dashboard layout is ready. This is a frontend demo page.</p>
          </section>

          <section aria-label="Dashboard information" className={style.infoCard}>
            <div className={style.infoIcon} aria-hidden="true">
              i
            </div>
            <div>
              <h2>Demo mode</h2>
              <p>
                No account or permissions were verified. Connect authentication before
                using this workspace with real users.
              </p>
            </div>
          </section>
        </>
          ): (
          children
          )}
    </main>
  )
}

export default Content
