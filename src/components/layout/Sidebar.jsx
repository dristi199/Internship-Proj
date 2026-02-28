import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
    HiHome,
    HiCalendar,
    HiClipboardList,
    HiCurrencyDollar,
    HiUser,
    HiLogout,
    HiX,
} from 'react-icons/hi';
import { logout } from '../../features/auth/authSlice';
import toast from 'react-hot-toast';

const navItems = [
    { path: '/dashboard', icon: HiHome, label: 'Dashboard' },
    { path: '/leave', icon: HiCalendar, label: 'Leave Management' },
    { path: '/attendance', icon: HiClipboardList, label: 'Attendance' },
    { path: '/payroll', icon: HiCurrencyDollar, label: 'Payroll' },
    { path: '/profile', icon: HiUser, label: 'My Profile' },
];

const Sidebar = ({ isOpen, onClose }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        toast.success('Logged out successfully');
        navigate('/login');
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-blue-700/40">
                <div className="w-6 h-6 bg-white rounded flex items-center justify-center shrink-0">
                    <span className="text-blue-700 text-xs font-bold">E</span>
                </div>
                <span className="text-white font-semibold text-sm">EMS Portal</span>
                <button
                    onClick={onClose}
                    className="ml-auto lg:hidden p-1 rounded hover:bg-white/10 text-white/70"
                >
                    <HiX className="w-4 h-4" />
                </button>
            </div>

            {/* User info */}
            <div className="px-5 py-4 border-b border-blue-700/40">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-white text-sm font-medium truncate">{user?.name || 'Employee'}</p>
                        <p className="text-blue-300 text-xs truncate">{user?.role || 'Employee'}</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
                {navItems.map(({ path, icon: Icon, label }) => (
                    <NavLink
                        key={path}
                        to={path}
                        onClick={() => window.innerWidth < 1024 && onClose()}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors
                            ${isActive
                                ? 'bg-white/15 text-white font-medium'
                                : 'text-blue-100 hover:bg-white/10 hover:text-white'
                            }`
                        }
                    >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="px-3 py-3 border-t border-blue-700/40">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm text-blue-200
                        hover:bg-white/10 hover:text-white transition-colors"
                >
                    <HiLogout className="w-4 h-4" />
                    <span>Log Out</span>
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-gradient-to-b from-blue-700 to-blue-900 fixed left-0 top-0 z-30">
                <SidebarContent />
            </aside>

            {/* Mobile Overlay */}
            {isOpen && (
                <div className="lg:hidden fixed inset-0 z-40">
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={onClose}
                    />
                    <aside className="absolute left-0 top-0 h-full w-60 bg-gradient-to-b from-blue-700 to-blue-900 animate-slide-in">
                        <SidebarContent />
                    </aside>
                </div>
            )}
        </>
    );
};

export default Sidebar;
