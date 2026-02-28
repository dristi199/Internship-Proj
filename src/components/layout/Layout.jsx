import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

/**
 * Main layout wrapper - handles sidebar + navbar + main content area
 */
const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('ems_dark') === 'true';
    });

    const toggleDark = () => {
        const next = !darkMode;
        setDarkMode(next);
        localStorage.setItem('ems_dark', String(next));
        document.documentElement.classList.toggle('dark', next);
    };

    return (
        <div className={darkMode ? 'dark' : ''}>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
                {/* Fixed Sidebar */}
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                {/* Main content offset for desktop sidebar */}
                <div className="lg:ml-64 flex flex-col min-h-screen">
                    <Navbar
                        onMenuClick={() => setSidebarOpen(true)}
                        darkMode={darkMode}
                        onToggleDark={toggleDark}
                    />
                    <main className="flex-1 p-6 animate-fade-in">{children}</main>
                </div>
            </div>
        </div>
    );
};

export default Layout;
