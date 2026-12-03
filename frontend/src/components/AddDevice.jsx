import {useEffect, useState} from 'react'
import { toast } from 'react-toastify'
import style from './css/add-device.module.css'
import {apiFetch} from "../api/Client.jsx";
import {useOutletContext} from "react-router-dom";

function AddDevice({ onClose }) {
  const { buildings, categories, onCreateDevice } = useOutletContext()
  const accountId = localStorage.getItem("accountId");

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [category, setCategory] = useState('');

  function handleNameChange(event) {
    setName(event.target.value)
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  function handleBuildingChange(event) {
    setBuilding(event.target.value)
  }

  function handleFloorChange(event) {
    setFloor(event.target.value)
  }

  function handleCategoryChange(event) {
    setCategory(event.target.value);
  }

  const handleCreateDevice = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    try {
      await createDevice({
        name: name.trim(),
        description: description,
        buildingId: building,
        floor: floor,
        categoryId: category
      });
      toast.success('Successfully Created Device.')
      onCreateDevice();
      // Reload first page so newly-created employee can be seen.
    } catch (err) {
      console.error(err.message);
      toast.error('Failed To Create Device');
    } finally {
      if (onClose) onClose();
    }
  };

  const createDevice = async (device) => {
    const token = localStorage.getItem("jwt");
    const response = await fetch(
        `/api/v1/accounts/${accountId}/devices`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(device),
        }
    );
    if (!response.ok) {
      throw new Error("Failed to create building.");
    }
    return response.json();
  };

  function handleSubmit(event) {
    event.preventDefault()
    toast.info('Demo only: this information was not sent or saved.')
    setName('')
    setDescription('')
    setBuilding('')
    setFloor('')
    setCategory('')
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <h2>Add a device</h2>
        <p>Add a new device.</p>
      </div>

      <form className={style.form} onSubmit={handleCreateDevice}>

        <div className={style.field}>
          <label htmlFor="device-name">Name</label>
          <input
              id="device-name"
              onChange={handleNameChange}
              placeholder="What is the name of the device, must be unique"
              required
              value={name}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="device-description">Description</label>
          <textarea
              id="device-description"
              onChange={handleDescriptionChange}
              placeholder="Add basic description about the device"
              required
              value={description}
          />
        </div>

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
            {buildings.map((building) => (
                <option key={building.id} value={building.id}>
                  {building.name} ({building.id})
                </option>
            ))}
          </select>
        </div>

        <div className={style.field}>
          <label htmlFor="device-floor">Floor Number</label>
          <input
              id="device-floor"
              onChange={handleFloorChange}
              placeholder="Provide the floor number within the building"
              required
              value={floor}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="device-category">Category</label>
          <select
              id="device-category"
              onChange={handleCategoryChange}
              required
              value={category}
          >
            <option disabled value="">
              Choose a Category
            </option>
            {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name} ({category.id})
                </option>
            ))}
          </select>
        </div>

        <button className={style.submitButton} type="submit">
          Create Device
        </button>
      </form>
    </section>
  )
}

export default AddDevice;
