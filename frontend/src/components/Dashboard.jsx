import {useEffect, useState} from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import Content from './Content.jsx'
import { DEMO_USER_ID_KEY } from './session.js'
import Sidebar from './Sidebar.jsx'
import style from './css/dashboard.module.css'
import {apiFetch} from "../api/Client.jsx";

const PAGE_SIZE = 10;


function Dashboard({ role }) {
  const location = useLocation()
  const userId = localStorage.getItem("userId");
  const accountId = localStorage.getItem("accountId");

  const [page, setPage] = useState(0);
  const [issues, setIssues] = useState([]);
  const [staff, setStaff] = useState([]);
  const [users, setUsers] = useState([]);

  const [profile, setProfile] = useState({
    name: `${role.charAt(0).toUpperCase()}${role.slice(1)} Member`,
    department: 'General',
    phone: '',
  })

  async function fetchIssues() {
    const response = await apiFetch(`/api/v1/accounts/${accountId}/issues`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      }
    });

    if (!response.ok) {
      throw new Error("Failed To Get Issues");
    }

    let result = await response.json();

    setIssues(result);
  }

  async function fetchStaff() {
    const response = await apiFetch(`/api/v1/accounts/${accountId}/users?roleName=ROLE_STAFF`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      }
    });

    if (!response.ok) {
      throw new Error("Failed To Get Staff");
    }

    let result = await response.json();

    setStaff(result);
  }

  async function fetchUsers() {
    const response = await apiFetch(`/api/v1/accounts/${accountId}/users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      }
    });

    if (!response.ok) {
      throw new Error("Failed To Get Users");
    }

    let result = await response.json();

    setUsers(result);
  }

  useEffect(() => {
    fetchStaff();
  }, [page, accountId]);

  useEffect(() => {
    fetchUsers();
  }, [page, accountId]);

  useEffect(() => {
    fetchIssues();
  }, [page, accountId]);

  function handleAssignIssue(issueId, staffId) {
    setIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === issueId
          ? { ...issue, assignedTo: staffId, status: 'New' }
          : issue,
      ),
    )
    toast.success('Issue assigned to staff.')
  }

  function handleAcceptIssue(issueId) {
    setIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === issueId
          ? { ...issue, status: 'Processing', assignedTo: userId || 'STAFF-DEMO' }
          : issue,
      ),
    )
    toast.success('Complaint accepted and moved to Processing.')
  }

  function handleRejectIssue(issueId) {
    const availableStaffIds = ['STAFF-001', 'STAFF-002', 'STAFF-003', 'STAFF-004']
    const currentStaffIndex = availableStaffIds.indexOf(userId)
    const nextStaffIndex =
      currentStaffIndex === -1 ? 0 : (currentStaffIndex + 1) % availableStaffIds.length
    const nextStaffId = availableStaffIds[nextStaffIndex]

    setIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === issueId
          ? { ...issue, status: 'Reassigned', assignedTo: nextStaffId }
          : issue,
      ),
    )
    toast.info(`Issue reassigned to the next available staff member (${nextStaffId}).`)
  }

  function handleResolveIssue(issueId) {
    setIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === issueId ? { ...issue, status: 'Resolved' } : issue,
      ),
    )
    toast.success('Issue marked as resolved.')
  }

  function handleUpdateProfile(updatedProfile) {
    setProfile(updatedProfile)
    toast.success('Profile updated.')
  }

  return (
    <div className={style.dashboard}>
      <Sidebar role={role} />
      <Content role={role} userId={userId}>
        <Outlet
            context={{
              role,
              userId,
              issues,
              staff,
              profile,
              users,
              onAssignIssue: handleAssignIssue,
              onAcceptIssue: handleAcceptIssue,
              onRejectIssue: handleRejectIssue,
              onResolveIssue: handleResolveIssue,
              onUpdateProfile: handleUpdateProfile,
            }}
        />
      </Content>
    </div>
  )
}

export default Dashboard;
