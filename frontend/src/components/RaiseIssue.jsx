import { useState } from 'react'
import { toast } from 'react-toastify'
import style from './css/raise-issue.module.css'

function RaiseIssue() {
  const [heading, setHeading] = useState('');
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [details, setDetails] = useState('');
  const [device, setDevice] = useState('');

  function handleHeadingChange(event) {
    setHeading(event.target.value)
  }

  function handleBuildingChange(event) {
    setBuilding(event.target.value)
  }

  function handleDetailsChange(event) {
    setDetails(event.target.value)
  }

  function handleFloorChange(event) {
    setFloor(event.target.value)
  }

  function handleDeviceChange(event) {
    setDevice(event.target.value)
  }
  
  function handleSubmit(event) {
    event.preventDefault()
    toast.info('Demo only: this complaint was not sent or saved.')
    setHeading('')
    setBuilding('')
    setDetails('')
    setFloor('')
    setDevice('')
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <h2>Raise a complaint</h2>
        <p>Tell us what happened and we’ll help you find a solution.</p>
      </div>

      <form className={style.form} onSubmit={handleSubmit}>

        <div className={style.field}>
          <label htmlFor="complaint-category">Building</label>
          <select
            id="complaint-category"
            onChange={handleBuildingChange}
            required
            value={building}
          >
            <option disabled value="">
              Choose a Building
            </option>
            <option value="academics">Academics</option>
            <option value="facilities">Facilities</option>
            <option value="hostel">Hostel</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className={style.field}>
          <label htmlFor="complaint-category">Floor</label>
          <select
              id="complaint-category"
              onChange={handleFloorChange}
              required
              value={floor}
          >
            <option disabled value="">
              Choose a floor number
            </option>
            <option value="academics">Academics</option>
            <option value="facilities">Facilities</option>
            <option value="hostel">Hostel</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className={style.field}>
          <label htmlFor="complaint-category">Device</label>
          <select
              id="complaint-category"
              onChange={handleDeviceChange}
              required
              value={device}
          >
            <option disabled value="">
              Choose a device
            </option>
            <option value="academics">Academics</option>
            <option value="facilities">Facilities</option>
            <option value="hostel">Hostel</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className={style.field}>
          <label htmlFor="complaint-subject">Subject</label>
          <input
              id="complaint-subject"
              onChange={handleHeadingChange}
              placeholder="Briefly describe your issue"
              required
              value={heading}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="complaint-description">Details</label>
          <textarea
            id="complaint-description"
            onChange={handleDetailsChange}
            placeholder="Add details that will help us understand the issue"
            required
            rows="5"
            value={details}
          />
        </div>

        <button className={style.submitButton} type="submit">
          Submit complaint
        </button>
      </form>
    </section>
  )
}

export default RaiseIssue;
