import { useState } from 'react'
import { toast } from 'react-toastify'
import style from './css/add-user.module.css'
import {useOutletContext} from "react-router-dom";

function AddUser({ onClose }) {
  const { onCreateUser } = useOutletContext()
  const accountId = localStorage.getItem("accountId");

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [roleName, setRoleName] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('')

  function handleFirstNameChange(event) {
    setFirstName(event.target.value)
  }

  function handleLastNameChange(event) {
    setLastName(event.target.value)
  }

  function handleEmailChange(event) {
    setEmail(event.target.value)
  }

  function handleRoleNameChange(event) {
    setRoleName(event.target.value)
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value)
  }

  function handleConfirmPasswordChange(event) {
    setConfirmPassword(event.target.value)
  }

  function handleMobileNumberChange(event) {
    setMobileNumber(event.target.value)
  }

  const handleCreateUser = async (event) => {
    event.preventDefault();

    if (!firstName.trim()) {
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords Don't Match");
      return;
    }

    try {
      await createUser({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password: password.trim(),
        roleName: roleName,
        mobileNumber: mobileNumber ? mobileNumber.trim() : null,
      });
      toast.success('Successfully Created User.')
      onCreateUser();
      // Reload first page so newly-created employee can be seen.
    } catch (err) {
      console.error(err.message);
      toast.error('Failed To Create User');
    } finally {
      if (onClose) onClose();
    }
  };

  const createUser = async (user) => {
    const token = localStorage.getItem("jwt");
    const response = await fetch(
        `/api/v1/accounts/${accountId}/users`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(user),
        }
    );
    if (!response.ok) {
      throw new Error("Failed to create user.");
    }
    return response.json();
  };

  function handleSubmit(event) {
    event.preventDefault()
    toast.info('Demo only: this information was not sent or saved.')
    setFirstName('')
    setLastName('')
    setEmail('')
    setRoleName('')
    setPassword('')
    setConfirmPassword('')
    setShowPassword(false)
    setShowConfirmPassword(false)
    setMobileNumber('')
  }

  return (
    <section className={style.page}>
      <div className={style.heading}>
        <h2>Add A User</h2>
        <p>Add a new user</p>
      </div>

      <form className={style.form} onSubmit={handleCreateUser}>

        <div className={style.field}>
          <label htmlFor="first-name">First Name</label>
          <input
              id="first-name"
              onChange={handleFirstNameChange}
              placeholder="What name do you go by?"
              required
              value={firstName}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="last-name">Last Name</label>
          <input
              id="last-name"
              onChange={handleLastNameChange}
              placeholder="Do you have a last name?"
              value={lastName}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            onChange={handleEmailChange}
            placeholder="Provide your email ID"
            required
            value={email}
          />
        </div>

        <div className={style.field}>
          <label htmlFor="password">Password</label>
            <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Type your password"
                required
                value={password}
                onChange={handlePasswordChange}
            />
            <button className={style.submitButton}
                type="button"
                onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

        <div className={style.field}>
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
              id="confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Re-Type your password"
              required
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
          />
          <button className={style.submitButton}
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <div className={style.field}>
          <label htmlFor="role">Role</label>
          <select
              id="role"
              onChange={handleRoleNameChange}
              required
              value={roleName}
          >
            <option disabled value="">
              Choose a Role
            </option>
            <option value="ROLE_ADMIN">Admin</option>
            <option value="ROLE_STAFF">Staff</option>
            <option value="ROLE_STUDENT">Student</option>
            <option value="ROLE_FACULTY">Faculty</option>
          </select>
        </div>

        <div className={style.field}>
          <label htmlFor="mobile-number">Mobile Number</label>
          <input
              id="mobile-number"
              onChange={handleMobileNumberChange}
              placeholder="Type your mobile number"
              value={mobileNumber}
          />
        </div>

        <button className={style.submitButton} type="submit">
          Create User
        </button>
      </form>
    </section>
  )
}

export default AddUser;
