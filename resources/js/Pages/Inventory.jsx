import { Head, Link } from '@inertiajs/react';
import '../../css/velocity-dashboard.css';

export default function Inventory({ auth }) {
    const products = [
        { name: 'Precision Runner X1', sku: 'SHOE-PRX1-42', category: 'Footwear', stock: 425, total: 500, price: '$129.99', status: 'In Stock' },
        { name: 'Chronos Prime Watch', sku: 'WTC-CP09-SV', category: 'Accessories', stock: 12, total: 50, price: '$349.50', status: 'Low Stock' },
        { name: 'SonicPro Wireless', sku: 'AUD-SPW-BLK', category: 'Electronics', stock: 0, total: 100, price: '$199.00', status: 'Out of Stock' },
        { name: 'Tactile Mech Deck', sku: 'KBD-TM80-RGB', category: 'Electronics', stock: 88, total: 120, price: '$85.25', status: 'In Stock' },
    ];

    return (
        <div className="dashboard-layout">
            <Head title="Inventory Management - Architect POS" />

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
                    <Link href={route('register.pos')} className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                        Register
                    </Link>
                    <Link href="#" className="nav-item active">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"></path><path d="M21 12H3"></path><path d="M21 16v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"></path><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                        Inventory
                    </Link>
                    <Link href="#" className="nav-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        History
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <button className="nav-item border-none bg-transparent w-full text-left">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                        Settings
                    </button>
                    <Link href={route('logout')} method="post" as="button" className="nav-item border-none bg-transparent w-full text-left">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                        Logout
                    </Link>
                </div>
            </aside>

            {/* Inventory Content */}
            <main className="main-area">
                <header className="header">
                    <div className="header-title-block">
                        <div className="velocity-logo-text">Inventory Management</div>
                        <div className="header-meta">Monitor stock levels and manage your product catalog.</div>
                    </div>
                    <div className="header-right">
                        <button className="btn-add-sale" style={{ textTransform: 'none', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
                             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                             Add New Product
                        </button>
                    </div>
                </header>

                <div className="inventory-stats-row">
                    <div className="inventory-stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#DBEAFE', color: '#1E40AF' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Total Products</span>
                            <span className="stat-value">1,284</span>
                        </div>
                    </div>
                    <div className="inventory-stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#DCFCE7', color: '#166534' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">In Stock</span>
                            <span className="stat-value">1,142</span>
                        </div>
                    </div>
                    <div className="inventory-stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#FEF3C7', color: '#92400E' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Low Stock</span>
                            <span className="stat-value">98</span>
                        </div>
                    </div>
                    <div className="inventory-stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#FEE2E2', color: '#991B1B' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Out of Stock</span>
                            <span className="stat-value">44</span>
                        </div>
                    </div>
                </div>

                <div className="content-card">
                    <div className="filter-bar">
                        <div className="search-input-wrapper">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-icon-abs"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input type="text" className="search-input-inv" placeholder="Search by name, SKU, or category..." />
                        </div>
                        <div className="dropdown-filter">
                            All Categories
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </div>
                        <div className="dropdown-filter">
                            All Statuses
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </div>
                        <div className="dropdown-filter" style={{ minWidth: 'auto' }}>
                             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="2" y1="14" x2="6" y2="14"></line><line x1="10" y1="12" x2="14" y2="12"></line><line x1="18" y1="16" x2="22" y2="16"></line></svg>
                        </div>
                        <div className="dropdown-filter" style={{ minWidth: 'auto' }}>
                             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        </div>
                    </div>

                    <table className="scanned-table">
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>SKU</th>
                                <th>Category</th>
                                <th>Stock Level</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((p, i) => (
                                <tr key={i}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ width: '40px', height: '40px', background: '#F1F5F9', borderRadius: '4px' }}></div>
                                            <span style={{ fontWeight: 700 }}>{p.name}</span>
                                        </div>
                                    </td>
                                    <td className="sku-text">{p.sku}</td>
                                    <td className="product-category" style={{ fontSize: '0.85rem' }}>{p.category}</td>
                                    <td>
                                        <div className="stock-progress-container">
                                            <div className="stock-progress-bar">
                                                <div className="stock-progress-fill" style={{ 
                                                    width: `${(p.stock / p.total) * 100}%`,
                                                    backgroundColor: p.status === 'In Stock' ? '#10B981' : p.status === 'Low Stock' ? '#F59E0B' : '#EF4444'
                                                }}></div>
                                            </div>
                                            <span className="stock-unit-text">{p.stock} units</span>
                                        </div>
                                    </td>
                                    <td className="price-text">{p.price}</td>
                                    <td>
                                        <span className={`tag-status ${
                                            p.status === 'In Stock' ? 'status-in-stock' : 
                                            p.status === 'Low Stock' ? 'status-low-stock' : 
                                            'status-out-stock'
                                        }`}>{p.status}</span>
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#94A3B8' }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="pagination-row">
                        <span className="header-meta">Showing 1 - 4 of 1,284 products</span>
                        <div className="page-numbers">
                             <button className="page-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg></button>
                             <button className="page-btn active">1</button>
                             <button className="page-btn">2</button>
                             <button className="page-btn">3</button>
                             <span style={{ color: '#94A3B8', padding: '0 0.5rem' }}>...</span>
                             <button className="page-btn">321</button>
                             <button className="page-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg></button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
