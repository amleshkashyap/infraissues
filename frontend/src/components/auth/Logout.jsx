import { useEffect } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { DEMO_USER_ID_KEY } from '../session.js'
import style from '../css/logout.module.css'

function Logout() {
  const navigate = useNavigate()

  useEffect(() => {
    sessionStorage.removeItem(DEMO_USER_ID_KEY)
    localStorage.clear()
    toast.success('You have been signed out.', { toastId: 'demo-logout' })
    navigate('/', { replace: true })
  }, [navigate])

  return (
    <section className={style.page}>
      <div aria-hidden="true" className={style.icon}>
        ↪
      </div>
      <h2>Signing out</h2>
      <p>Your dashboard session is being cleared. Returning to sign in…</p>
    </section>
  )
}

export default Logout;
