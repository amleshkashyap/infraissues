import { useState } from 'react'
import { toast } from 'react-toastify'
import style from './css/add-category.module.css'
import {useOutletContext} from "react-router-dom";

function AddCategory({ onClose }) {
  const { onCreateCategory } = useOutletContext()
  const accountId = localStorage.getItem("accountId");

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  function handleNameChange(event) {
    setName(event.target.value)
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value)
  }

  const handleCreateCategory = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    try {
      await createCategory({
        name: name.trim(),
        description: description
      });
      toast.success('Successfully Created Category.')
      onCreateCategory();
      // Reload first page so newly-created employee can be seen.
    } catch (err) {
      console.error(err.message);
      toast.error('Failed To Create Category');
    } finally {
      if (onClose) onClose();
    }
  };

  const createCategory = async (category) => {
    const token = localStorage.getItem("jwt");
    const response = await fetch(
        `/api/v1/accounts/${accountId}/categories`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(category),
        }
    );
    if (!response.ok) {
      throw new Error("Failed to create category.");
    }
    return response.json();
  };

  function handleSubmit(event) {
    event.preventDefault()
    toast.info('Demo only: this information was not sent or saved.')
    setName('')
    setDescription('')
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <h2>Add A Device Category</h2>
        <p>Create a new device category.</p>
      </div>

      <form className={style.form} onSubmit={handleCreateCategory}>

        <div className={style.field}>
          <label htmlFor="category-name">Name</label>
          <input
              id="category-name"
              onChange={handleNameChange}
              placeholder="What is the name of the category, must be unique"
              required
              value={name}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="category-description">Description</label>
          <textarea
            id="category-description"
            onChange={handleDescriptionChange}
            placeholder="Add basic description about the category"
            required
            rows="5"
            value={description}
          />
        </div>

        <button className={style.submitButton} type="submit">
          Create Category
        </button>
      </form>
    </section>
  )
}

export default AddCategory;
