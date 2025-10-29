import React, { useState } from 'react';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ collapsed, setCollapsed }) => {
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const location = useLocation();

  const menuItems = [
    { name: 'Production Sites', path: '/production-sites' },
    { name: 'RUL of Electrolyser', 
      path: '/electrolyser',
      submenu: [
        // { name: 'Dashboard', path: '/electrolyser' },
        { name: 'Sensor Data', path: '/electrolyser/sensor-data' },
        { name: 'Health Labels', path: '/electrolyser/health-labels' },
      ]
     },
    {
      name: 'Fuel Cell Anomaly',
      path: '/fuelcell',
      submenu: [
        { name: 'Monitoring Dashboard', path: '/fuelcell/monitoring-dashboard' },
        { name: 'Battery Dashboard', path: '/fuelcell/battery-dashboard' },
      ]
    }
  ];

  const handleMenuClick = (item) => {
    if (item.submenu) {
      setActiveSubmenu(item.name);
    }
  };

  const handleBack = () => {
    setActiveSubmenu(null);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div
      className={`h-screen text-black transition-all transform duration-300 ${
        collapsed ? 'w-18' : 'w-70'
      } flex flex-col py-3 border border-dashed border-t-0 border-r border-l-0 border-b-0 border-neutral-300`}
    >
      <div className="flex items-center justify-between px-3">
        {!collapsed && activeSubmenu && (
          <button
            onClick={handleBack}
            className="px-4 pt-3 mx-1 text-sm font-medium text-gray-600 hover:text-green-500"
          >
            ← Back
          </button>
        )}
        {collapsed ? (
          <ChevronRight onClick={() => setCollapsed(!collapsed)} className="mx-auto hover:text-green-500" />
        ) : (
          <ChevronLeft onClick={() => setCollapsed(!collapsed)} className="ms-auto hover:text-green-500" />
        )}
      </div>

      <nav className="flex-1 mt-4">
        {/* Main menu */}
        {!collapsed && !activeSubmenu &&
          menuItems.map((item, index) => {
            const isSelected = isActive(item.path);
            return (
              <div key={index} className="mb-3 mx-4">
                {item.submenu ? (
                  <div
                    onClick={() => handleMenuClick(item)}
                    className={`flex font-semibold items-center gap-4 px-4 py-2 rounded-lg transition cursor-pointer ${
                      isSelected ? 'bg-green-500 text-white' : 'hover:bg-green-500 hover:text-white'
                    }`}
                  >
                    <span>{item.name}</span>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`flex font-semibold items-center gap-4 px-4 py-2 rounded-lg transition ${
                      isSelected ? 'bg-green-500 text-white' : 'hover:bg-green-500 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            );
          })}

        {/* Submenu */}
        {!collapsed && activeSubmenu &&
          menuItems
            .find((item) => item.name === activeSubmenu)
            ?.submenu?.map((sub, subIndex) => {
              const isSelected = isActive(sub.path);
              return (
                <Link
                  key={subIndex}
                  to={sub.path}
                  className={`flex font-semibold items-center gap-4 px-4 py-2 rounded-lg transition mx-4 mb-3 ${
                    isSelected ? 'bg-green-500 text-white' : 'hover:bg-green-500 hover:text-white'
                  }`}
                >
                  {sub.name}
                </Link>
              );
            })}
      </nav>
    </div>
  );
};

export default Sidebar;