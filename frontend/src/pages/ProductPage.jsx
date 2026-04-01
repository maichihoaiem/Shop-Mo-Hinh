import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FiFilter, FiChevronRight, FiSearch, FiChevronDown, FiX } from 'react-icons/fi';
import './ProductPage.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ProductPage = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [isSortOpen, setIsSortOpen] = useState(false);
    const [priceRange, setPriceRange] = useState('all');
    const [openSections, setOpenSections] = useState(['category', 'price']); 
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const toggleSection = (section) => {
        setOpenSections(prev => 
            prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
        );
    };

    const categories = ['Tất cả', 'Váy cô dâu', 'Vest chú rể', 'Cặp đôi'];
    const priceOptions = [
        { label: 'Tất cả giá', value: 'all' },
        { label: 'Dưới 1,500,000đ', value: '0-1500000' },
        { label: '1,500,000đ - 2,500,000đ', value: '1500000-2500000' },
        { label: 'Trên 2,500,000đ', value: '2500000-max' }
    ];

    const currentCategory = searchParams.get('category') || 'Tất cả';

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [products, currentCategory, searchTerm, sortBy, priceRange]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.custom-dropdown')) {
                setIsSortOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/products`);
            const data = await response.json();
            setProducts(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching products:', error);
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let result = [...products];

        // Category filter
        if (currentCategory !== 'Tất cả') {
            result = result.filter(p => p.category === currentCategory);
        }

        // Search filter
        if (searchTerm) {
            result = result.filter(p => 
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Price range filter
        if (priceRange !== 'all') {
            const [min, max] = priceRange.split('-');
            result = result.filter(p => {
                const price = p.price;
                if (max === 'max') return price >= Number(min);
                return price >= Number(min) && price <= Number(max);
            });
        }

        // Sorting
        if (sortBy === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'newest') {
            result.sort((a, b) => b.id - a.id);
        }

        setFilteredProducts(result);
    };

    const handleCategoryChange = (cat) => {
        if (cat === 'Tất cả') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', cat);
        }
        setSearchParams(searchParams);
    };

    const sortLabels = {
        'newest': 'Mới nhất',
        'price-low': 'Giá: Thấp đến Cao',
        'price-high': 'Giá: Cao đến Thấp'
    };

    return (
        <div className="product-page">
            <header className="page-header">
                <div className="container header-content">
                    <nav className="breadcrumbs reveal">
                        <Link to="/">Trang Chủ</Link> / <span>Sản Phẩm</span>
                        {currentCategory !== 'Tất cả' && <> / <span>{currentCategory}</span></>}
                    </nav>
                    <h1>Bộ Sưu Tập Tuyệt Tác</h1>
                    <p>Khám phá hơn 100+ mẫu mô hình cưới mini tinh xảo nhất</p>
                </div>
            </header>

            <div className="container content-wrapper">
                {/* Mobile Filter Button */}
                <div className="mobile-filter-header">
                    <button className="btn-mobile-filter" onClick={() => setIsFilterOpen(true)}>
                        <FiFilter /> BỘ LỌC
                    </button>
                </div>

                {/* Sidebar Overlay (Mobile) */}
                {isFilterOpen && <div className="sidebar-overlay" onClick={() => setIsFilterOpen(false)}></div>}

                {/* Sidebar */}
                <aside className={`sidebar ${isFilterOpen ? 'active' : ''}`}>
                    <div className="sidebar-mobile-header">
                        <h3>BỘ LỌC</h3>
                        <button className="btn-close-sidebar" onClick={() => setIsFilterOpen(false)}>
                            <FiX />
                        </button>
                    </div>
                    <div className="sidebar-section">
                        <div className="sidebar-search">
                            <FiSearch />
                            <input 
                                type="text" 
                                placeholder="TÌM KIẾM..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="sidebar-section">
                        <h3 onClick={() => toggleSection('category')} style={{ cursor: 'pointer' }}>
                            DANH MỤC 
                            <FiChevronDown style={{ 
                                transform: openSections.includes('category') ? 'rotate(180deg)' : 'rotate(0)', 
                                transition: '0.3s' 
                            }} />
                        </h3>
                        {openSections.includes('category') && (
                            <ul className="category-list fade-in-sm">
                                {categories.map(cat => (
                                    <li 
                                        key={cat} 
                                        className={currentCategory === cat ? 'active' : ''}
                                        onClick={() => handleCategoryChange(cat)}
                                    >
                                        {cat}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="sidebar-section">
                        <h3 onClick={() => toggleSection('price')} style={{ cursor: 'pointer' }}>
                            KHOẢNG GIÁ 
                            <FiChevronDown style={{ 
                                transform: openSections.includes('price') ? 'rotate(180deg)' : 'rotate(0)', 
                                transition: '0.3s' 
                            }} />
                        </h3>
                        {openSections.includes('price') && (
                            <div className="price-filters fade-in-sm">
                                {priceOptions.map(option => (
                                    <label key={option.value} className="price-item">
                                        <input 
                                            type="radio" 
                                            name="price" 
                                            value={option.value}
                                            checked={priceRange === option.value}
                                            onChange={(e) => setPriceRange(e.target.value)}
                                        />
                                        <span>{option.label}</span>
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>

                    {(currentCategory !== 'Tất cả' || searchTerm || priceRange !== 'all') && (
                        <button 
                            className="btn-clear" 
                            onClick={() => {
                                handleCategoryChange('Tất cả');
                                setSearchTerm('');
                                setPriceRange('all');
                            }}
                        >
                            Xóa bộ lọc
                        </button>
                    )}
                </aside>

                {/* Main Content */}
                <main className="main-products">
                    <div className="filter-controls">
                        <div className="results-count">
                            HIỂN THỊ <span>{filteredProducts.length}</span> SẢN PHẨM
                        </div>
                        <div className="custom-dropdown">
                            <div 
                                className={`dropdown-selected ${isSortOpen ? 'open' : ''}`}
                                onClick={() => setIsSortOpen(!isSortOpen)}
                            >
                                SẮP XẾP: <span>{sortLabels[sortBy]}</span>
                                <FiChevronDown className="arrow icon" />
                            </div>
                            {isSortOpen && (
                                <ul className="dropdown-options fade-in-sm">
                                    <li onClick={() => { setSortBy('newest'); setIsSortOpen(false); }}>Mới nhất</li>
                                    <li onClick={() => { setSortBy('price-low'); setIsSortOpen(false); }}>Giá: Thấp đến Cao</li>
                                    <li onClick={() => { setSortBy('price-high'); setIsSortOpen(false); }}>Giá: Cao đến Thấp</li>
                                </ul>
                            )}
                        </div>
                    </div>

                    <div className="products-grid">
                        {loading ? (
                            <p>Đang tải sản phẩm...</p>
                        ) : filteredProducts.length > 0 ? (
                            filteredProducts.map(product => (
                                <div key={product.id} className="product-card">
                                    <div className="product-img-wrapper">
                                        <img 
                                            src={product.image && product.image.startsWith('/uploads') ? `${API_BASE_URL.replace('/api', '')}${product.image}` : (product.image || '')} 
                                            alt={product.name} 
                                        />
                                        <div className="product-badge">{product.category}</div>
                                    </div>
                                    <div className="product-info">
                                        <h3>{product.name}</h3>
                                        <div className="product-card-footer">
                                            <span className="price">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}</span>
                                            <Link to={`/product/${product.id}`} className="btn-add-sm">Xem chi tiết</Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="no-results">Không tìm thấy sản phẩm nào phù hợp.</p>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ProductPage;
