import {useEffect, useState} from 'react'
import { toast } from 'react-toastify'
import style from './css/raise-issue.module.css'
import {apiFetch} from "../api/Client.jsx";
import {useOutletContext} from "react-router-dom";

function RaiseIssue() {
  const accountId = localStorage.getItem("accountId");
  const { buildings } = useOutletContext()
  const [heading, setHeading] = useState('');
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [details, setDetails] = useState('');
  const [device, setDevice] = useState('');
  const [devices, setDevices] = useState('');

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
    fetchDevices(building, floor)
  }

  function handleDeviceChange(event) {
    setDevice(event.target.value)
  }

  async function fetchDevices(buildingId, floor = null) {
    let url = `/api/v1/accounts/${accountId}/devices?buildingId=${buildingId}`;
    if (floor !== null) {
      url += `&floor=${floor}`;
    }
    const response = await apiFetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      }
    });

    if (!response.ok) {
      throw new Error("Failed To Get Devices");
    }

    let result = await response.json();

    setDevices(result);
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
          <label htmlFor="issue-building">Building</label>
          <select
            id="issue-building"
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
          <label htmlFor="issue-floor">Floor</label>
          <select
              id="issue-floor"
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
          <label htmlFor="issue-device">Device</label>
          <select
              id="issue-device"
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
          <label htmlFor="issue-subject">Subject</label>
          <input
              id="issue-subject"
              onChange={handleHeadingChange}
              placeholder="Briefly describe your issue"
              required
              value={heading}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="issue-details">Details</label>
          <textarea
            id="issue-details"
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
