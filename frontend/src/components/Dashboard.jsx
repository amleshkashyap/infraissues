import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import Content from './Content.jsx'
import { DEMO_USER_ID_KEY } from './session.js'
import Sidebar from './sidebar/Sidebar.jsx'
import style from './css/dashboard.module.css'

const availableStaff = [
  { id: 'STAFF-001', name: 'Jordan Lee', department: 'Facilities' },
  { id: 'STAFF-002', name: 'Taylor Morgan', department: 'IT Support' },
  { id: 'STAFF-003', name: 'Casey Patel', department: 'Student Services' },
]

function createInitialComplaints(userId, role) {
  const staffId = userId || 'STAFF-DEMO'
  const initialAssignee = role === 'ROLE_ADMIN' ? '' : staffId

  return [
    {
      id: 'CMP-2048',
      heading: 'Projector not working in Room 204',
      category: 'Facilities',
      description: 'The projector in Room 204 does not turn on for lectures.',
      submittedBy: 'STU-1024',
      submittedDate: 'Today',
      status: 'New',
      assignedTo: initialAssignee,
    },
    {
      id: 'CMP-2047',
      heading: 'Unable to access the course portal',
      category: 'Technical',
      description: 'The course portal shows an error when I try to sign in.',
      submittedBy: 'STU-0871',
      submittedDate: 'Yesterday',
      status: 'New',
      assignedTo: initialAssignee,
    },
    {
      id: 'CMP-2046',
      heading: 'Water dispenser needs maintenance',
      category: 'Facilities',
      description: 'The water dispenser near the library is not working.',
      submittedBy: 'STU-1359',
      submittedDate: 'Yesterday',
      status: 'New',
      assignedTo: initialAssignee,
    },
    {
      id: 'CMP-2039',
      heading: 'Library air conditioning is not working',
      category: 'Facilities',
      description: 'The air conditioning in the library reading room has stopped.',
      submittedBy: 'STU-0912',
      submittedDate: 'Oct 29, 2026',
      status: 'Processing',
      assignedTo: role === 'ROLE_ADMIN' ? availableStaff[0].id : staffId,
    },
    {
      id: 'CMP-2028',
      heading: 'Request to update student portal details',
      category: 'Technical',
      description: 'Please help me update my contact details in the portal.',
      submittedBy: 'STU-1188',
      submittedDate: 'Oct 27, 2026',
      status: 'Processing',
      assignedTo: role === 'ROLE_ADMIN' ? availableStaff[1].id : staffId,
    },
    {
      id: 'CMP-2017',
      heading: 'Request for a library access card',
      category: 'Other',
      description: 'My access card is damaged and needs to be replaced.',
      submittedBy: 'STU-0774',
      submittedDate: 'Oct 22, 2026',
      status: 'Resolved',
      assignedTo: role === 'ROLE_ADMIN' ? availableStaff[2].id : staffId,
    },
  ]
}

function Dashboard({ role }) {
  console.log("Reached: " + role);
  const location = useLocation()
  const [userId] = useState(
      location.state?.userId || sessionStorage.getItem(DEMO_USER_ID_KEY) || '',
  )
  const [complaints, setComplaints] = useState(() => createInitialComplaints(userId, role))
  const [profile, setProfile] = useState({
    name: `${role.charAt(0).toUpperCase()}${role.slice(1)} Member`,
    department: 'General',
    phone: '',
  })

  console.log("Set all vars");
  console.log(userId);

  function handleAssignComplaint(complaintId, staffId) {
    setComplaints((currentComplaints) =>
      currentComplaints.map((complaint) =>
        complaint.id === complaintId
          ? { ...complaint, assignedTo: staffId, status: 'New' }
          : complaint,
      ),
    )
    toast.success('Complaint assigned to staff.')
  }

  function handleAcceptComplaint(complaintId) {
    setComplaints((currentComplaints) =>
      currentComplaints.map((complaint) =>
        complaint.id === complaintId
          ? { ...complaint, status: 'Processing', assignedTo: userId || 'STAFF-DEMO' }
          : complaint,
      ),
    )
    toast.success('Complaint accepted and moved to Processing.')
  }

  function handleRejectComplaint(complaintId) {
    const availableStaffIds = ['STAFF-001', 'STAFF-002', 'STAFF-003', 'STAFF-004']
    const currentStaffIndex = availableStaffIds.indexOf(userId)
    const nextStaffIndex =
      currentStaffIndex === -1 ? 0 : (currentStaffIndex + 1) % availableStaffIds.length
    const nextStaffId = availableStaffIds[nextStaffIndex]

    setComplaints((currentComplaints) =>
      currentComplaints.map((complaint) =>
        complaint.id === complaintId
          ? { ...complaint, status: 'Reassigned', assignedTo: nextStaffId }
          : complaint,
      ),
    )
    toast.info(`Complaint reassigned to the next available staff member (${nextStaffId}).`)
  }

  function handleResolveComplaint(complaintId) {
    setComplaints((currentComplaints) =>
      currentComplaints.map((complaint) =>
        complaint.id === complaintId ? { ...complaint, status: 'Resolved' } : complaint,
      ),
    )
    toast.success('Complaint marked as resolved.')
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
            complaints,
            availableStaff,
            profile,
            onAssignComplaint: handleAssignComplaint,
            onAcceptComplaint: handleAcceptComplaint,
            onRejectComplaint: handleRejectComplaint,
            onResolveComplaint: handleResolveComplaint,
            onUpdateProfile: handleUpdateProfile,
          }}
        />
      </Content>
    </div>
  )
}

export default Dashboard;
