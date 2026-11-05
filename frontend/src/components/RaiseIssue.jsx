import { useState } from 'react'
import { toast } from 'react-toastify'
import style from './css/raise-issue.module.css'

function RaiseIssue() {
  const [subject, setSubject] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')

  function handleSubjectChange(event) {
    setSubject(event.target.value)
  }

  function handleCategoryChange(event) {
    setCategory(event.target.value)
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value)
  }
  
  function handleSubmit(event) {
    event.preventDefault()
    toast.info('Demo only: this complaint was not sent or saved.')
    setSubject('')
    setCategory('')
    setDescription('')
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <h2>Raise a complaint</h2>
        <p>Tell us what happened and we’ll help you find a solution.</p>
      </div>

      <form className={style.form} onSubmit={handleSubmit}>
        <div className={style.field}>
          <label htmlFor="complaint-subject">Subject</label>
          <input
            id="complaint-subject"
            onChange={handleSubjectChange}
            placeholder="Briefly describe your issue"
            required
            value={subject}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="complaint-category">Category</label>
          <select
            id="complaint-category"
            onChange={handleCategoryChange}
            required
            value={category}
          >
            <option disabled value="">
              Choose a category
            </option>
            <option value="academics">Academics</option>
            <option value="facilities">Facilities</option>
            <option value="hostel">Hostel</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className={style.field}>
          <label htmlFor="complaint-description">Description</label>
          <textarea
            id="complaint-description"
            onChange={handleDescriptionChange}
            placeholder="Add details that will help us understand the issue"
            required
            rows="5"
            value={description}
          />
        </div>

        <button className={style.submitButton} type="submit">
          Submit complaint
        </button>
        <p className={style.demoNote}>
          This demo form does not send or store complaint details.
        </p>
      </form>
    </section>
  )
}

export default RaiseIssue;
