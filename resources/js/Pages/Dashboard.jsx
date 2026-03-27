import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import Sidebar from '@/Components/Sidebar';
import ThemeToggle from '@/Components/ThemeToggle';
import '../../css/velocity-dashboard.css';

export default function Dashboard({ auth, recentlyScanned }) {
    const pulseData = [15, 30, 20, 45, 60, 100, 80, 50, 40];

    return (
        <div className="dashboard-layout bg-bg-light transition-colors duration-300">
            <Head title="Dashboard - Velocity POS" />

            <Sidebar />

            {/* Main Area */}
            <main className="main-area">
                <header className="header">
                    <div className="header-title-block">
                        <div className="velocity-logo-text">VELOCITY POS</div>
                        <div className="header-meta">Scan Workspace • Today, Oct 24</div>
                    </div>
                    <div className="header-right">
                        <ThemeToggle />
                        <div className="notification-icon group cursor-pointer p-2 rounded-lg hover:bg-border-light transition-colors">
                            <svg className="text-text-muted group-hover:text-primary-blue transition-colors" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                        </div>
                        <div className="profile-block">
                            <div className="profile-info">
                                <div className="profile-name text-text-main">{auth?.user?.name || 'Guest'}</div>
                                <div className="profile-role text-text-muted">Store Manager</div>
                            </div>
                            <div className="profile-avatar bg-border-light border-2 border-primary-blue/20"></div>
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
