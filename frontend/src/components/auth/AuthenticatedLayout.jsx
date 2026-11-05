import { Outlet } from "react-router-dom";
import AppHeader from "../AppHeader.jsx";

function AuthenticatedLayout() {
    return (
        <>
            <AppHeader />

            <main>
                <Outlet />
            </main>
        </>
    );
}

export default AuthenticatedLayout;