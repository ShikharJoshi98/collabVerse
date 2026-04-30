import { useState } from "react";
import { LuChevronRight, LuLogOut } from "react-icons/lu";
import { LuChevronLeft } from "react-icons/lu";
import { sideNavItems } from "../constants/workspace";
import { useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {
    const [isSideNav, setSideNav] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <aside className={`${isSideNav ? 'w-44' : 'w-20'} transition-all duration-300 min-h-screen hidden lg:block sticky top-0 left-0 border-r border-black/15 p-4`}>
            <h1 className={`${isSideNav ? 'opacity-100 translate-x-0 w-auto' : 'opacity-0 overflow-hidden w-0 pointer-events-none'} transition-all duration-300 font-semibold text-zinc-700 text-xl`}>Collab<span className="text-blue-500">Verse</span></h1>
            <button
                onClick={() => setSideNav(!isSideNav)}
                className="absolute cursor-pointer z-50 -right-3 top-20 bg- border border-gray-800/70 text-zinc-700 rounded-full p-1 bg-white shadow-md hover:scale-105 transition"
            >
                {isSideNav ? <LuChevronLeft size={16} /> : <LuChevronRight size={16} />}
            </button>
            <ul className="mt-20 space-y-4">
                {sideNavItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <li
                            onClick={() => navigate(item.path)}
                            className={`flex items-center gap-3 group ${location.pathname === item.path ? 'bg-blue-500/10' : 'hover:bg-blue-500/10'} cursor-pointer p-2 rounded-md`}>
                            <Icon className={`text-xl group-hover:text-blue-500 shrink-0 ${location.pathname === item.path ? 'text-blue-500' : 'text-zinc-700'}`} />
                            <span className={`${isSideNav ? 'opacity-100 translate-x-0 w-auto' : 'opacity-0 overflow-hidden w-0 pointer-events-none'}  group-hover:text-blue-500 text-sm font-semibold transition-opacity duration-300 whitespace-nowrap ${location.pathname === item.path ? 'text-blue-500' : 'text-zinc-700'}`}>{item.title}</span>
                        </li>
                    )
                })
                }
            </ul>
            <button className="flex items-center gap-3 p-2 cursor-pointer absolute bottom-10 hover:text-red-600 text-red-500">
                <span className='text-xl'>
                    <LuLogOut />
                </span>
                <span
                    className={`font-semibold transition-opacity duration-300 text-sm whitespace-nowrap ${isSideNav ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden pointer-events-none'}`}
                >
                    Logout
                </span>
            </button>
        </aside>
    )
}