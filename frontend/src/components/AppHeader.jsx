import {Link, useNavigate} from "react-router-dom";
import {Button} from "@mui/material";

function AppHeader() {
    const navigate = useNavigate();

    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");

    const handleHome = () => {
        if (role === "ROLE_ADMIN") {
            navigate("/accounts");
            return;
        }

        if (role !== "ROLE_ADMIN") {
            navigate(`/issues/${userId}`);
            return;
        }

        // Fallback
        navigate("/login");
    };

    const handleLogout = () => {
        localStorage.removeItem("jwt");
        localStorage.removeItem("role");
        localStorage.removeItem("userId");
        localStorage.removeItem("accountId");

        navigate("/login", { replace: true });
    };

    return (
        <header className="app-header">
            <Button variant="contained" size="small" onClick={handleHome}>
                Home
            </Button>

            <div className="header-right">
                {role && (
                    <span className="header-role">
          </span>
                )}
                <Button variant="contained" size="small" onClick={handleLogout}>
                    Logout
                </Button>

            </div>
        </header>
    );
}

export default AppHeader;