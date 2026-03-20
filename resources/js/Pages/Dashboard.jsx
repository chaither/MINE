import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import '../../css/velocity-dashboard.css';

export default function Dashboard({ auth }) {
    const recentlyScanned = [
        { name: 'Espresso Roast (Large)', category: 'Beverages', sku: 'BEV-ESP-042', price: '$4.50', time: '12:44:12' },
        { name: 'Artisan Sourdough', category: 'Bakery', sku: 'BAK-SDR-118', price: '$8.00', time: '12:43:55' },
        { name: 'Glazed Morning Pastry', category: 'Bakery', sku: 'BAK-GLZ-009', price: '$3.25', time: '12:43:10' },
        { name: 'Iced Caramel Macchiato', category: 'Beverages', sku: 'BEV-CRM-056', price: '$5.75', time: '12:42:01' },
    ];

    const pulseData = [15, 30, 20, 45, 60, 100, 80, 50, 40];

    return (
        <div className="dashboard-layout">
            <Head title="Dashboard - Velocity POS" />

            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="sidebar-logo">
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
                    <a href="#" className="nav-item active">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                        Dashboard
                    </a>
                    <Link href={route('register.pos')} className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                        Register
                    </Link>
                    <Link href={route('inventory.pos')} className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"></path><path d="M21 12H3"></path><path d="M21 16v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"></path><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                        Inventory
                    </Link>
                    <a href="#" className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        History
                    </a>
                </nav>

                <div className="sidebar-footer">
                    <a href="#" className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                        Settings
                    </a>
                    <Link href={route('logout')} method="post" as="button" className="nav-item border-none bg-transparent w-full text-left">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                        Logout
                    </Link>
                </div>
            </aside>

            {/* Main Area */}
            <main className="main-area">
                <header className="header">
                    <div className="header-title-block">
                        <div className="velocity-logo-text">VELOCITY POS</div>
                        <div className="header-meta">Scan Workspace • Today, Oct 24</div>
                    </div>
                    <div className="header-right">
                        <div className="notification-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                        </div>
                        <div className="profile-block">
                            <div className="profile-info">
                                <div className="profile-name">{auth?.user?.name || 'Guest'}</div>
                                <div className="profile-role">Store Manager</div>
                            </div>
                            <div className="profile-avatar"></div>
                        </div>
                    </div>
                </header>

                <div className="content-card">
                    <div className="card-header">
                        <h2 className="card-title">Recently Scanned</h2>
                        <div className="scanner-status">
                             <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7h18M3 12h18M3 17h18"/></svg>
                                Scanner Ready
                             </span>
                        </div>
                    </div>
                    <table className="scanned-table">
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>SKU</th>
                                <th>Unit Price</th>
                                <th>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentlyScanned.map((item, id) => (
                                <tr key={id}>
                                    <td>
                                        <div className="product-name">{item.name}</div>
                                        <div className="product-category">{item.category}</div>
                                    </td>
                                    <td className="sku-text">{item.sku}</td>
                                    <td className="price-text">{item.price}</td>
                                    <td className="time-text">{item.time}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="lookup-bar">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        Lookup Item Manually (F2)
                    </div>
                </div>

                <div className="stats-row">
                    <div className="stats-card">
                        <div className="stats-title">Hourly Pulse</div>
                        <div className="pulse-chart">
                            {pulseData.map((h, i) => (
                                <div key={i} className={`pulse-bar ${h === 100 ? 'active' : ''}`} style={{ height: `${h}%` }}></div>
                            ))}
                        </div>
                    </div>
                    <div className="stats-card">
                        <div className="stats-header">
                             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-900 mb-2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        </div>
                        <div className="stats-title" style={{ marginTop: '-4px' }}>Transactions</div>
                        <div className="transactions-value">284</div>
                        <div className="transactions-trend">+4.2% vs average</div>
                    </div>
                </div>
            </main>

            {/* Right Sidebar */}
            <aside className="right-sidebar">
                <div className="session-card">
                    <div className="session-title-block">
                        <div className="session-label">Current Session</div>
                        <div className="active-label">Active Order</div>
                    </div>
                    <div className="running-total-label">Running Total</div>
                    <div className="running-total-value">$21.50</div>
                    <div className="session-stats">
                        <span>Items Scanned</span>
                        <span>4 items</span>
                    </div>
                    <div className="session-stats">
                        <span>Tax (8.25%)</span>
                        <span>$1.64</span>
                    </div>
                    <button className="checkout-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                        Checkout (F12)
                    </button>
                </div>

                <div className="terminal-status-card">
                    <div className="status-header">Terminal Status</div>
                    <div className="status-row">
                        <span className="status-label-text">• System Online</span>
                        <span className="status-value-text">v2.4.0</span>
                    </div>
                    <div className="status-row">
                        <span className="status-label-text">Active Cashier</span>
                        <span className="status-value-text">{auth?.user?.name || 'Unknown'}</span>
                    </div>
                    <div className="status-row">
                        <span className="status-label-text">Drawer Balance</span>
                        <span className="status-value-text">$1,240.00</span>
                    </div>
                    <div className="status-btn-row">
                        <button className="status-secondary-btn">Void Item</button>
                        <button className="status-secondary-btn">Open Drawer</button>
                    </div>
                </div>
            </aside>

            {/* Floating Action Button */}
            <div className="fab">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </div>
        </div>
    );
}
