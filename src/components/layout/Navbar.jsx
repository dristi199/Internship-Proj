import React from 'react';
import { useSelector } from 'react-redux';
import { HiMenu, HiSun, HiMoon } from 'react-icons/hi';

const Navbar = ({ onMenuClick, darkMode, onToggleDark }) => {
    const { user } = useSelector((state) => state.auth);

    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <header className="sticky top-0 z-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-3">
            <div className="flex items-center justify-between">
                {/* Left: Menu + Date */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={onMenuClick}
                        className="lg:hidden p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
                    >
                        <HiMenu className="w-5 h-5" />
                    </button>
                    <div className="hidden sm:block">
                        <p className="text-xs text-gray-400 dark:text-gray-500">{today}</p>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                            Welcome back, {user?.name?.split(' ')[0] || 'Employee'}
                        </p>
                    </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2">
                    {/* Dark Mode Toggle */}
                    <button
                        onClick={onToggleDark}
                        className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 dark:text-gray-400"
                        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    >
                        {darkMode ? <HiSun className="w-4 h-4" /> : <HiMoon className="w-4 h-4" />}
                    </button>

                    {/* User */}
                    <div className="flex items-center gap-2 ml-1 pl-2 border-l border-gray-200 dark:border-gray-700">
                        <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="hidden md:block">
                            <p className="text-sm font-medium text-gray-800 dark:text-gray-100 leading-tight">
                                {user?.name || 'Employee'}
                            </p>
                            <p className="text-xs text-gray-400 dark:text-gray-500">{user?.employeeId}</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
