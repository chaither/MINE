import { Head, Link } from '@inertiajs/react';
import Sidebar from '@/Components/Sidebar';
import ThemeToggle from '@/Components/ThemeToggle';
import '../../css/velocity-dashboard.css';

export default function Inventory({ auth, products }) {
    return (
        <div className="dashboard-layout bg-bg-light transition-colors duration-300">
            <Head title="Inventory Management - Architect POS" />

            <Sidebar />

            {/* Inventory Content */}
            <main className="main-area">
                <header className="header border-none">
                    <div className="header-title-block">
                        <div className="velocity-logo-text">Inventory Management</div>
                        <div className="header-meta">Monitor stock levels and manage your product catalog.</div>
                    </div>
                    <div className="header-right">
                        <ThemeToggle />
                        <button className="btn-add-sale flex items-center gap-2 hover:scale-105 transition-transform" style={{ textTransform: 'none', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
                             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                             Add New Product
                        </button>
                    </div>
                </header>

                <div className="inventory-stats-row">
                    <div className="inventory-stat-card border-none shadow-sm">
                        <div className="stat-icon-wrapper bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Total Products</span>
                            <span className="stat-value text-text-main">1,284</span>
                        </div>
                    </div>
                    <div className="inventory-stat-card border-none shadow-sm">
                        <div className="stat-icon-wrapper bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">In Stock</span>
                            <span className="stat-value text-text-main">1,142</span>
                        </div>
                    </div>
                    <div className="inventory-stat-card border-none shadow-sm">
                        <div className="stat-icon-wrapper bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Low Stock</span>
                            <span className="stat-value text-text-main">98</span>
                        </div>
                    </div>
                    <div className="inventory-stat-card border-none shadow-sm">
                        <div className="stat-icon-wrapper bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Out of Stock</span>
                            <span className="stat-value text-text-main">44</span>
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
