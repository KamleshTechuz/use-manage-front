import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, User, Users, LogOut, type LucideProps } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ROLES, ROUTES } from '../utils/constant'
import { getLocalUser } from '../utils/helper'
import Each from './Each'

type SidebarProps = {
    collapsed: boolean
}

type SideLink = {
    to: string; title: string;
    icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>
    role: Array<string | number>;
}

const sideLinks: SideLink[] = [
    { to: '/dashboard', title: 'Dashboard', icon: LayoutDashboard, role: [ROLES.user, ROLES.admin] },
    { to: '/users', title: 'Users', icon: Users, role: [ROLES.admin] },
    { to: '/profile', title: 'Profile', icon: User, role: [ROLES.user, ROLES.admin] },
]

const Sidebar = ({ collapsed }: SidebarProps) => {

    const [links, setLinks] = useState<SideLink[]>([]);
    const navigate = useNavigate();
    const { user } = getLocalUser();

    useEffect(() => {
        setLinks(sideLinks.filter(sl => sl.role.includes(user?.role)));
    }, []);

    const onLogout = () => {
        localStorage.clear();
        navigate(ROUTES.login);
    }

    return (
        <div className={`h-full ${collapsed ? 'w-16' : 'w-64'} bg-gray-900 text-white flex flex-col p-4 gap-4 transition-all duration-200`}>
            <div className='text-2xl font-bold mb-6'>{!collapsed && 'AppName'}</div>
            <Each of={links} render={({ to, title, icon: Icon }) => (

                <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                        `flex items-center gap-3 ${isActive ? 'text-blue-400' : 'hover:text-blue-300'}`
                    }
                >
                    <Icon size={20} />
                    {!collapsed && <span>{title}</span>}
                </NavLink>
            )} />

            <NavLink to='#' onClick={onLogout} className='mt-auto flex items-center gap-3 text-red-400 hover:text-red-300'>
                <LogOut size={20} />
                {!collapsed && <span>Logout</span>}
            </NavLink>
        </div>
    )
}

export default Sidebar
