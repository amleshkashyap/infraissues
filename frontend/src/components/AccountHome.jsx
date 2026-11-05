import {Link, useNavigate, useParams} from "react-router-dom";
import {Button} from "@mui/material";

function AccountHome() {
    const navigate = useNavigate();
    const { accountId } = useParams();

    return (
        <div className="landing-page">
            <div className="landing-card">
                <h1>Account {accountId}</h1>

                <p>Select an option</p>

                <div className="button-container">
                    <Button variant="contained" size="small" component={Link} to="/issues">
                        Issues
                    </Button>
                    <Button variant="contained" size="small" component={Link} to="/categories">
                        Categories
                    </Button>
                    <Button variant="contained" size="small" component={Link} to="/buildings">
                        Buildings
                    </Button>
                    <Button variant="contained" size="small" component={Link} to="/devices">
                        Devices
                    </Button>
                    <Button variant="contained" size="small" component={Link} to="/users">
                        Users
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default AccountHome;