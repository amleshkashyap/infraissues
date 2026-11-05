import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import style from './css/admin-profile.module.css'

function AdminProfile() {
  const { userId, profile, onUpdateProfile } = useOutletContext()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(profile)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  function handleEditClick() {
    setFormData(profile)
    setIsEditing(true)
  }

  function handleCancelClick() {
    setFormData(profile)
    setIsEditing(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    onUpdateProfile(formData)
    setIsEditing(false)
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <div>
          <h2>Profile</h2>
          <p>View and update your administrator details.</p>
        </div>
        {!isEditing && (
          <button className={style.primaryButton} onClick={handleEditClick} type="button">
            Edit profile
          </button>
        )}
      </div>

      <div className={style.profileCard}>
        <div className={style.avatar} aria-hidden="true">
          A
        </div>
        {isEditing ? (
          <form className={style.details} onSubmit={handleSubmit}>
            <div className={style.field}>
              <label className={style.label} htmlFor="admin-name">Name</label>
              <input
                className={style.input}
                id="admin-name"
                name="name"
                onChange={handleChange}
                required
                value={formData.name}
              />
            </div>
            <div className={style.field}>
              <label className={style.label} htmlFor="admin-department">Department</label>
              <input
                className={style.input}
                id="admin-department"
                name="department"
                onChange={handleChange}
                required
                value={formData.department}
              />
            </div>
            <div className={style.field}>
              <label className={style.label} htmlFor="admin-phone">Phone</label>
              <input
                className={style.input}
                id="admin-phone"
                name="phone"
                onChange={handleChange}
                type="tel"
                value={formData.phone}
              />
            </div>
            <div className={style.field}>
              <span className={style.label}>Admin ID</span>
              <span className={style.value}>{userId || 'No admin ID provided'}</span>
            </div>
            <div className={style.actions}>
              <button className={style.secondaryButton} onClick={handleCancelClick} type="button">
                Cancel
              </button>
              <button className={style.primaryButton} type="submit">
                Save changes
              </button>
            </div>
          </form>
        ) : (
          <div className={style.details}>
            <div className={style.field}>
              <span className={style.label}>Name</span>
              <span className={style.value}>{profile.name}</span>
            </div>
            <div className={style.field}>
              <span className={style.label}>Role</span>
              <span className={style.value}>Administrator</span>
            </div>
            <div className={style.field}>
              <span className={style.label}>Admin ID</span>
              <span className={style.value}>{userId || 'No admin ID provided'}</span>
            </div>
            <div className={style.field}>
              <span className={style.label}>Department</span>
              <span className={style.value}>{profile.department}</span>
            </div>
            <div className={style.field}>
              <span className={style.label}>Phone</span>
              <span className={style.value}>{profile.phone || 'Not provided'}</span>
            </div>
          </div>
        )}
        <p className={style.demoNote}>
          Profile information is for display only in this frontend demo.
        </p>
      </div>
    </section>
  )
}

export default AdminProfile
