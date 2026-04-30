import { LuBuilding, LuMessageCircle, LuUsers } from "react-icons/lu";

export const sideNavItems = [
    {
        icon: LuBuilding,
        title: 'Office',
        path: '/workspace'
    },
    {
        icon: LuMessageCircle,
        title: 'Messages',
        path: '/workspace/messages'
    },
    {
        icon: LuUsers,
        title: 'People',
        path: '/workspace/people'
    }
]