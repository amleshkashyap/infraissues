import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";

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