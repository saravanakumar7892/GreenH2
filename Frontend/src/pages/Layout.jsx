import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { Outlet } from 'react-router-dom';

export default function Layout() {
    const [isCollapsed, setCollapsed] = useState(false);

    const sidebarWidth = isCollapsed ? 'w-16' : 'w-64';
    const marginLeft = isCollapsed ? 'ml-16' : 'ml-64';

    return (
        <div className="h-screen overflow-hidden">
            {/* Fixed Header */}
            <div className="fixed top-0 left-0 right-0 z-50">
                <Header />
            </div>

            <div className="flex pt-[56px] h-full">
                {/* Fixed Sidebar */}
                <div className={`fixed top-[56px] bottom-0 ${sidebarWidth} z-40 transition-all duration-200`}>
                    <Sidebar collapsed={isCollapsed} setCollapsed={setCollapsed} />
                </div>

                {/* Main Content */}
                <div className={`transition-all duration-200 px-12 overflow-y-auto flex-1 ${marginLeft}`}>
                    <Outlet />
                </div>
            </div>
        </div>
    );
}