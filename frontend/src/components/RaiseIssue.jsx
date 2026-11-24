import { useState } from 'react'
import { toast } from 'react-toastify'
import style from './css/raise-issue.module.css'
import { apiFetch } from "../api/Client.jsx";
import { useOutletContext } from "react-router-dom";

function RaiseIssue() {
  const accountId = localStorage.getItem("accountId");
  const userId = localStorage.getItem("userId");
  const { buildings, onCreateIssue } = useOutletContext()
  const [heading, setHeading] = useState('');
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [floors, setFloors] = useState([]);
  const [details, setDetails] = useState('');
  const [device, setDevice] = useState('');
  const [devices, setDevices] = useState([]);

  function handleHeadingChange(event) {
    setHeading(event.target.value)
  }

  function handleBuildingChange(event) {
    const selectedBuilding = buildings.find(
        (item) => item.id.toString() === event.target.value
    );

    setBuilding(selectedBuilding ?? null);
    setFloors(
        selectedBuilding
            ? Array.from(
                { length: Number(selectedBuilding.floors) },
                (_, index) => index + 1
            )
            : []
    );
  }

  function handleDetailsChange(event) {
    setDetails(event.target.value)
  }

  function handleFloorChange(event) {
    setFloor(event.target.value)
    fetchDevices(building.id, event.target.value)
    console.log(devices);
  }

  function handleDeviceChange(event) {
    const selectedDevice = devices.find(
        (item) => item.id.toString() === event.target.value
    );

    setDevice(selectedDevice ?? null);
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

  const handleCreateIssue = async (event) => {
    event.preventDefault();

    if (!heading.trim()) {
      return;
    }

    try {
      await createIssue({
        heading: heading.trim(),
        details: details,
        deviceId: device.id,
        userId: userId,
      });
      toast.success('Successfully Created Issue.')
      onCreateIssue();
      // Reload first page so newly-created employee can be seen.
    } catch (err) {
      console.error(err.message);
      toast.error('Failed To Create Issue');
    } finally {
      // do nothing
    }
  };

  const createIssue = async (issue) => {
    const token = localStorage.getItem("jwt");
    const response = await fetch(
        `/api/v1/accounts/${accountId}/issues`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(issue),
        }
    );
    if (!response.ok) {
      throw new Error("Failed to create issue.");
    }
    return response.json();
  };

  return (
      <section className={style.page}>
        <div className={style.heading}>
          <h2>Raise a complaint</h2>
          <p>Tell us what happened and we’ll help you find a solution.</p>
        </div>

        <form className={style.form} onSubmit={handleCreateIssue}>

          <div className={style.field}>
            <label htmlFor="device-building">Building</label>
            <select
                id="device-building"
                onChange={handleBuildingChange}
                required
                value={building}
            >
              <option disabled value="">
                Choose a Building
              </option>
              {buildings.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.id})
                  </option>
              ))}
            </select>
          </div>

          <div className={style.field}>
            <label htmlFor="device-floor">Floor</label>
            <select
                id="device-floor"
                onChange={handleFloorChange}
                required
                value={floor}
            >
              <option disabled value="">
                Choose a Floor
              </option>
              {floors.map((fl) => (
                  <option key={fl} value={fl}>
                    {fl}
                  </option>
              ))}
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
                Choose a Device
              </option>
              {devices.map((dev) => (
                  <option key={dev.id} value={dev.id}>
                    {dev.name} ({dev.id})
                  </option>
              ))}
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
            Submit Issue
          </button>
        </form>
      </section>
  )
}

export default RaiseIssue;