import { Head, Link } from '@inertiajs/react';
import '../../css/velocity-dashboard.css';
import { useState } from 'react';

export default function Register({ auth }) {
    const [qty, setQty] = useState(1);

    return (
        <div className="dashboard-layout">
            <Head title="Register - Architect POS" />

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
                    <Link href={route('dashboard')} className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                        Dashboard
                    </Link>
                    <Link href="#" className="nav-item active">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                        Register
                    </Link>
                    <Link href={route('inventory.pos')} className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"></path><path d="M21 12H3"></path><path d="M21 16v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"></path><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                        Inventory
                    </Link>
                    <Link href="#" className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        History
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <Link href="#" className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                        Settings
                    </Link>
                    <Link href={route('logout')} method="post" as="button" className="nav-item border-none bg-transparent w-full text-left">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                        Logout
                    </Link>
                </div>
            </aside>

            {/* Register Content */}
            <main className="register-area">
                <header className="header">
                    <div className="header-title-block">
                        <div className="velocity-logo-text">New Transaction</div>
                        <div className="header-meta">Quickly enter product details to begin</div>
                    </div>
                    <div className="header-right">
                         <div className="notification-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                        </div>
                        <div className="profile-block">
                            <div className="profile-info">
                                <div className="profile-name">{auth?.user?.name || 'Cashier'}</div>
                                <div className="profile-role">Store Manager</div>
                            </div>
                            <div className="profile-avatar"></div>
                        </div>
                    </div>
                </header>

                <div className="register-card">
                    <div className="card-header" style={{ marginBottom: '2rem' }}>
                        <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0A2540' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                            Add Product
                        </h2>
                    </div>

                    <div className="form-row">
                        <div className="form-group-reg">
                            <label className="label-reg">Barcode / SKU</label>
                            <input type="text" className="input-reg" placeholder="Scan or enter SKU..." />
                        </div>
                        <div className="form-group-reg">
                            <label className="label-reg">Product Name</label>
                            <input type="text" className="input-reg" placeholder="Item description..." />
                        </div>
                    </div>

                    <div className="form-row" style={{ alignItems: 'flex-end' }}>
                        <div className="form-group-reg">
                            <label className="label-reg">Price ($)</label>
                            <input type="text" className="input-reg" placeholder="0.00" />
                        </div>
                        <div className="form-group-reg">
                            <label className="label-reg">Quantity</label>
                            <div className="quantity-picker">
                                <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                                <span className="qty-value">{qty}</span>
                                <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
                            </div>
                        </div>
                    </div>

                    <div className="actions-row">
                        <button className="btn-add-sale">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            Add to Sale
                        </button>
                        <button className="btn-checkout-reg">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            Checkout
                        </button>
                    </div>
                </div>

                <div className="scanner-feed">
                    <div className="scanner-icon-bg">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2"><path d="M3 7h2v10H3V7zm5 0h1v10H8V7zm3 0h3v10h-3V7zm5 0h1v10h-1V7zm3 0h3v10h-3V7z"/></svg>
                    </div>
                    <div className="scanner-text-main">Ready for scanner input...</div>
                    <div className="scanner-text-sub">Place product barcode under the scanner beam</div>
                </div>
            </main>
        </div>
    );
}
