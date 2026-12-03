import { useState } from 'react'
import { toast } from 'react-toastify'
import style from './css/add-building.module.css'
import {useOutletContext} from "react-router-dom";

function AddBuilding({ onClose }) {
  const { onCreateBuilding } = useOutletContext()
  const accountId = localStorage.getItem("accountId");

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [floors, setFloors] = useState('');

  function handleNameChange(event) {
    setName(event.target.value)
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value)
  }

  function handleFloorsChange(event) {
    setFloors(event.target.value)
  }

  const handleCreateBuilding = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    try {
      await createBuilding({
        name: name.trim(),
        floors: floors,
        description: description
      });
      toast.success('Successfully Created Building.')
      onCreateBuilding();
      // Reload first page so newly-created employee can be seen.
    } catch (err) {
      console.error(err.message);
      toast.error('Failed To Create Building');
    } finally {
      if (onClose) onClose();
    }
  };

  const createBuilding = async (building) => {
    const token = localStorage.getItem("jwt");
    const response = await fetch(
        `/api/v1/accounts/${accountId}/buildings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(building),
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
    setName(name)
    setDescription(description)
    setFloors(floors)
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <h2>Add A New Building</h2>
        <p>Add basic information about the building.</p>
      </div>

      <form className={style.form} onSubmit={handleCreateBuilding}>

        <div className={style.field}>
          <label htmlFor="building-name">Name</label>
          <input
              id="building-name"
              onChange={handleNameChange}
              placeholder="What is the name of the building, must be unique"
              required
              value={name}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="building-description">Description</label>
          <textarea
            id="building-description"
            onChange={handleDescriptionChange}
            placeholder="Add basic description about the building"
            required
            rows="5"
            value={description}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="floors">Floors</label>
          <input
              id="floors"
              onChange={handleFloorsChange}
              placeholder="How many floors does the building have?"
              required
              value={floors}
          />
        </div>

        <button className={style.submitButton} type="submit">
          Create Building
        </button>
      </form>
    </section>
  )
}

export default AddBuilding;
