import { Head, Link } from '@inertiajs/react';
import Sidebar from '@/Components/Sidebar';
import ThemeToggle from '@/Components/ThemeToggle';
import '../../css/velocity-dashboard.css';
import { useState } from 'react';

export default function Register({ auth }) {
    const [qty, setQty] = useState(1);

    return (
        <div className="dashboard-layout bg-bg-light transition-colors duration-300">
            <Head title="Register - Architect POS" />

            <Sidebar />

            {/* Register Content */}
            <main className="register-area">
                <header className="header">
                    <div className="header-title-block">
                        <div className="velocity-logo-text">New Transaction</div>
                        <div className="header-meta">Quickly enter product details to begin</div>
                    </div>
                    <div className="header-right">
                        <ThemeToggle />
                        <div className="notification-icon group cursor-pointer p-2 rounded-lg hover:bg-border-light transition-colors">
                            <svg className="text-text-muted group-hover:text-primary-blue transition-colors" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                        </div>
                        <div className="profile-block">
                            <div className="profile-info">
                                <div className="profile-name text-text-main">{auth?.user?.name || 'Cashier'}</div>
                                <div className="profile-role text-text-muted">Store Manager</div>
                            </div>
                            <div className="profile-avatar bg-border-light border-2 border-primary-blue/20"></div>
                        </div>
                    </div>
                </header>

                <div className="register-card border-none shadow-md">
                    <div className="card-header" style={{ marginBottom: '2rem' }}>
                        <h2 className="card-title text-text-main" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-primary-blue"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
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
                            <div className="quantity-picker bg-bg-light border border-border-light">
                                <button className="qty-btn text-text-main hover:bg-border-light" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                                <span className="qty-value text-text-main">{qty}</span>
                                <button className="qty-btn text-text-main hover:bg-border-light" onClick={() => setQty(qty + 1)}>+</button>
                            </div>
                        </div>
                    </div>

                    <div className="actions-row">
                        <button className="btn-add-sale flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary-blue/20">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            Add to Sale
                        </button>
                        <button className="btn-checkout-reg flex items-center gap-2 hover:bg-border-light transition-colors border border-border-light bg-card-bg text-text-main">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            Checkout
                        </button>
                    </div>
                </div>

                <div className="scanner-feed border-2 border-dashed border-border-light bg-card-bg/50 mt-8">
                    <div className="scanner-icon-bg bg-border-light">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted"><path d="M3 7h2v10H3V7zm5 0h1v10H8V7zm3 0h3v10h-3V7zm5 0h1v10h-1V7zm3 0h3v10h-3V7z"/></svg>
                    </div>
                    <div className="scanner-text-main text-text-main">Ready for scanner input...</div>
                    <div className="scanner-text-sub text-text-muted">Place product barcode under the scanner beam</div>
                </div>
            </main>
        </div>
    );
}

