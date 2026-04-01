import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="container footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="logo">
                            <h1>Lọ Len Gift<span>.</span></h1>
                            <p>Cửa Hàng Mô Hình Cưới Mini</p>
                        </Link>
                        <p className="brand-desc">
                            Chuyên chế tác mô hình đồ cưới mini thủ công cao cấp. Tỉ mỉ trong từng đường kim mũi chỉ để lưu giữ khoảnh khắc trọn đời.
                        </p>
                        <div className="social-links">
                            <a href="#"><FiFacebook /></a>
                            <a href="#"><FiInstagram /></a>
                            <a href="#"><FiTwitter /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h3>Khám Phá</h3>
                        <ul>
                            <li><Link to="/products?category=Váy cô dâu">Váy Cô Dâu</Link></li>
                            <li><Link to="/products?category=Vest chú rể">Vest Chú Rể</Link></li>
                            <li><Link to="/products?category=Cặp đôi">Cặp Đôi</Link></li>
                            <li><Link to="/products">Tất cả sản phẩm</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Thông Tin</h3>
                        <ul>
                            <li><Link to="/about">Về chúng tôi</Link></li>
                            <li><Link to="/#policy">Chính sách bảo hành</Link></li>
                            <li><Link to="/shipping">Giao hàng toàn quốc</Link></li>
                            <li><Link to="/contact">Liên hệ</Link></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h3>Liên Hệ</h3>
                        <ul className="contact-info">
                            <li><FiMapPin /> Long Hòa, Bình Thủy, Cần Thơ</li>
                            <li><FiPhone /> 0398 104 122</li>
                            <li><FiMail /> contact@lolen-gift.com</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer-instagram">
                <div className="container">
                    <h3>Theo dõi chúng tôi @LoLen_Gift</h3>
                    <div className="insta-grid">
                        <div className="insta-item"><img src="/images/product1.png" alt="Insta" /></div>
                        <div className="insta-item"><img src="/images/product2.png" alt="Insta" /></div>
                        <div className="insta-item"><img src="/images/product3.png" alt="Insta" /></div>
                        <div className="insta-item"><img src="/images/product4.png" alt="Insta" /></div>
                        <div className="insta-item"><img src="/images/product5.png" alt="Insta" /></div>
                        <div className="insta-item"><img src="/images/product6.png" alt="Insta" /></div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; 2026 Lọ Len Gift. Mọi quyền được bảo lưu. Thực hiện bởi Lọ Len Gift.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
