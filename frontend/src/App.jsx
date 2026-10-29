import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Accounts from "./components/Accounts";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Unauthorized from "./components/Unauthorized";
import AuthenticatedLayout from "./components/AuthenticatedLayout";

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route
              path="/"
              element={<Navigate to="/login" replace />}
          />

          <Route
              path="/login"
              element={<Login />}
          />

          <Route element={<ProtectedRoute />}>
            <Route element={<AuthenticatedLayout />}>

              <Route
                  path="/unauthorized"
                  element={<Unauthorized />}
              />

              {/* ADMIN */}

              <Route element={<ProtectedRoute
                  allowedRoles={["ROLE_ADMIN",]}
              />}>
                <Route
                    path="/accounts"
                    element={<Accounts />}
                />

              </Route>
            </Route>
          </Route>

        </Routes>
      </BrowserRouter>
  );
}

export default App;