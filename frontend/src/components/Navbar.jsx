import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiShoppingCart, FiSearch, FiUser, FiChevronDown, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { getCartCount } = useCart();
    const { user, logout } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > 50) {
                setIsScrolled(true);
                if (currentScrollY > lastScrollY && currentScrollY > 200) {
                    setIsHidden(true);
                } else {
                    setIsHidden(false);
                }
            } else {
                setIsScrolled(false);
                setIsHidden(false);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <nav className={`navbar ${isScrolled || !isHomePage ? 'scrolled' : 'transparent'} ${isHidden ? 'hidden' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
            <div className="container nav-content">
                <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <FiX /> : <FiMenu />}
                </button>
                <Link to="/" className="logo">
                    <h1>Lọ Len Gift<span>.</span></h1>
                    <p>Cửa Hàng Mô Hình Cưới Mini</p>
                </Link>
                <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                    <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Trang Chủ</Link></li>
                    <li className="dropdown">
                        <Link to="/products" className="dropdown-toggle" onClick={() => setIsMenuOpen(false)}>
                            Sản Phẩm <FiChevronDown />
                        </Link>
                        <ul className="dropdown-menu">
                            <li><Link to="/products?category=Váy cô dâu" onClick={() => setIsMenuOpen(false)}>Váy Cô Dâu</Link></li>
                            <li><Link to="/products?category=Vest chú rể" onClick={() => setIsMenuOpen(false)}>Vest Chú Rể</Link></li>
                            <li><Link to="/products?category=Cặp đôi" onClick={() => setIsMenuOpen(false)}>Cặp Đôi</Link></li>
                        </ul>
                    </li>
                    <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>Về Chúng Tôi</Link></li>
                    <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Liên Hệ</Link></li>
                </ul>
                <div className="nav-actions">
                    <button className="icon-btn search-trigger" onClick={() => setIsSearchOpen(true)} aria-label="Tìm kiếm" title="Tìm kiếm"><FiSearch /></button>
                    <div className="nav-divider"></div>
                    
                    {user ? (
                        <div className="user-nav-dropdown">
                            <button className="user-btn" onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}>
                                <FiUser /> <span>{user.fullName.split(' ')[user.fullName.split(' ').length - 1]}</span>
                            </button>
                            {isUserMenuOpen && (
                                <ul className="user-dropdown-menu">
                                    <li><Link to="/profile" onClick={() => setIsUserMenuOpen(false)}>Tài khoản</Link></li>
                                    {user.isAdmin && (
                                        <li><Link to="/admin/add-product" onClick={() => setIsUserMenuOpen(false)}>Thêm sản phẩm</Link></li>
                                    )}
                                    <li><button onClick={() => { logout(); setIsUserMenuOpen(false); navigate('/'); }}><FiLogOut /> Đăng xuất</button></li>
                                </ul>
                            )}
                        </div>
                    ) : (
                        <Link to="/login" className="icon-btn" aria-label="Tài khoản" title="Đăng nhập"><FiUser /></Link>
                    )}

                    <Link to="/checkout" className="icon-btn cart-btn" aria-label="Giỏ hàng" title="Giỏ hàng">
                        <FiShoppingCart />
                        <span className="cart-count">{getCartCount()}</span>
                    </Link>
                </div>
            </div>

            {/* Search Overlay */}
            <div className={`search-overlay ${isSearchOpen ? 'open' : ''}`}>
                <button className="close-search" onClick={() => setIsSearchOpen(false)}>&times;</button>
                <div className="search-container">
                    <h2>Tìm kiếm tuyệt tác của bạn</h2>
                    <div className="search-input-wrapper">
                        <input type="text" placeholder="Bạn đang tìm kiếm gì..." autoFocus={isSearchOpen} />
                        <FiSearch />
                    </div>
                    <div className="popular-tags">
                        <span>Gợi ý:</span>
                        <Link to="/products?category=Váy cô dâu" onClick={() => setIsSearchOpen(false)}>#Váy_Cô_Dâu</Link>
                        <Link to="/products?category=Vest chú rể" onClick={() => setIsSearchOpen(false)}>#Vest_Chú_Rể</Link>
                        <Link to="/products?category=Cặp đôi" onClick={() => setIsSearchOpen(false)}>#Cặp_Đôi</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
