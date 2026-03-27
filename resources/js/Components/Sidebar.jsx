import { Link } from '@inertiajs/react';

export default function Sidebar() {
    return (
        <aside className="sidebar transition-colors duration-300">
            <div className="sidebar-header transition-all duration-300">
                <div className="sidebar-logo shadow-lg shadow-primary-blue/30 scale-105">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                        <line x1="8" y1="21" x2="16" y2="21" />
                        <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                </div>
                <div className="terminal-info">
                    <span className="terminal-name">Terminal 01</span>
                    <span className="terminal-status">Active Shift</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                <Link href={route('dashboard')} className={`nav-item group transition-all duration-300 ${route().current('dashboard') ? 'active' : ''}`}>
                    <svg className={`transition-colors duration-300 ${route().current('dashboard') ? 'text-white' : 'group-hover:text-primary-blue'}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                    Dashboard
                </Link>
                <Link href={route('register.pos')} className={`nav-item group transition-all duration-300 ${route().current('register.pos') ? 'active' : ''}`}>
                    <svg className={`transition-colors duration-300 ${route().current('register.pos') ? 'text-white' : 'group-hover:text-primary-blue'}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    Register
                </Link>
                <Link href={route('inventory.pos')} className={`nav-item group transition-all duration-300 ${route().current('inventory.pos') ? 'active' : ''}`}>
                    <svg className={`transition-colors duration-300 ${route().current('inventory.pos') ? 'text-white' : 'group-hover:text-primary-blue'}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"></path><path d="M21 12H3"></path><path d="M21 16v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"></path><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                    Inventory
                </Link>
                <Link href="#" className="nav-item group transition-all duration-300">
                    <svg className="transition-colors duration-300 group-hover:text-primary-blue" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    History
                </Link>
            </nav>

            <div className="sidebar-footer">
                <Link href="#" className="nav-item group transition-all duration-300">
                    <svg className="transition-colors duration-300 group-hover:text-primary-blue" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                    Settings
                </Link>
                <Link href={route('logout')} method="post" as="button" className="nav-item group border-none bg-transparent w-full text-left transition-all duration-300">
                    <svg className="transition-colors duration-300 group-hover:text-red-500" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                    Logout
                </Link>
            </div>
        </aside>
    );
}
