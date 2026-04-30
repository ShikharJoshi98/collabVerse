import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function WorkspaceLayout() {
    return (
        <main className="flex min-h-screen">
            <div>
                <Sidebar />
            </div>
            <div className="bg-[#f1f2f5] flex-1">
                <Outlet />
            </div>
        </main>
    )
}