import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Accounts from "./components/Accounts";
import Login from "./components/Login";
import NewIssues from "./components/NewIssues.jsx";
import AssignedIssues from "./components/AssignedIssues.jsx";
import StaffProfile from "./components/StaffProfile.jsx";
import RaiseIssue from "./components/RaiseIssue.jsx";
import MyIssues from "./components/MyIssues.jsx";
import Profile from "./components/Profile.jsx";
import Dashboard from "./components/Dashboard.jsx";
import AssignIssues from "./components/AssignIssues.jsx";
import AllIssues from "./components/AllIssues.jsx";
import StaffManagement from "./components/StaffManagement.jsx";
import AdminProfile from "./components/AdminProfile.jsx";
import Logout from "./components/auth/Logout.jsx";
import {ToastContainer} from "react-toastify";
import UserManagement from "./components/UserManagement.jsx";
import AddBuilding from "./components/AddBuilding.jsx";
import AddCategory from "./components/AddCategory.jsx";
import AddDevice from "./components/AddDevice.jsx";
import AddUser from "./components/AddUser.jsx";
import AllBuildings from "./components/AllBuildings.jsx";
import AllCategories from "./components/AllCategories.jsx";
import AllDevices from "./components/AllDevices.jsx";

function App() {
  return (
      <>
        <Routes>
          <Route element={<Login />} path="/" />

          <Route element={<Dashboard role="ROLE_ADMIN" />} path="/adminDashboard">
            <Route index element={<Navigate replace to="allIssues" />} />
            <Route element={<RaiseIssue />} path="raiseIssue" />
            <Route element={<AssignIssues />} path="assignIssues" />
            <Route element={<AllIssues />} path="allIssues" />
            <Route element={<StaffManagement />} path="staffManagement" />
            <Route element={<UserManagement />} path="userManagement" />
            <Route element={<AddBuilding />} path="addBuilding" />
            <Route element={<AddCategory />} path="addCategory" />
            <Route element={<AddDevice />} path="addDevice" />
            <Route element={<AddUser />} path="addUser" />
            <Route element={<AllBuildings />} path="allBuildings" />
            <Route element={<AllCategories />} path="allCategories" />
            <Route element={<AllDevices />} path="allDevices" />
            <Route element={<AdminProfile />} path="profile" />
            <Route element={<Navigate replace to="/logout" />} path="logout" />
          </Route>

          <Route element={<Dashboard role="ROLE_STAFF" />} path="/staffDashboard">
            <Route element={<NewIssues />} path="newIssues" />
            <Route element={<RaiseIssue />} path="raiseIssue" />
            <Route element={<AssignedIssues />} path="assignedIssues" />
            <Route element={<StaffProfile />} path="profile" />
            <Route element={<Navigate replace to="/logout" />} path="logout" />
          </Route>

          <Route element={<Dashboard role="ROLE_FACULTY" />} path="/facultyDashboard">
            <Route element={<RaiseIssue />} path="raiseIssue" />
            <Route element={<MyIssues />} path="myIssues" />
            <Route element={<Profile />} path="profile" />
            <Route element={<Navigate replace to="/logout" />} path="logout" />
            <Route element={<MyIssues />} index />
          </Route>

          <Route element={<Dashboard role="ROLE_STUDENT" />} path="/studentDashboard">
            <Route element={<RaiseIssue />} path="raiseIssue" />
            <Route element={<MyIssues />} path="myIssues" />
            <Route element={<Profile />} path="profile" />
            <Route element={<Navigate replace to="/logout" />} path="logout" />
            <Route element={<MyIssues />} index />
          </Route>

          <Route element={<Logout />} path="/logout" />
          <Route element={<Navigate replace to="/simpleDashboard" />} path="/userDashboard/*" />
          <Route element={<Navigate replace to="/" />} path="*" />
        </Routes>
        <ToastContainer autoClose={3500} position="top-center" />
      </>
  );
}

export default App;