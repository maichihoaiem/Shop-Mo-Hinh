import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductGallery from '../components/ProductGallery';
import { FiAward, FiTruck, FiGift, FiChevronRight, FiArrowRight } from 'react-icons/fi';
import './HomePage.css';

const HomePage = () => {
    return (
        <div className="home-page fade-in">
            <Hero />
            
            <ProductGallery />
            
            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-item reveal">
                            <FiAward className="feature-icon" />
                            <h3>Chế Tác Thủ Công</h3>
                            <p>Mỗi sản phẩm đều được các nghệ nhân tài hoa của Lọ Len Gift tỉ mỉ chế tác thủ công trong nhiều giờ liền để đạt độ tinh xảo tối đa.</p>
                        </div>
                        <div className="feature-item reveal">
                            <FiTruck className="feature-icon" />
                            <h3>Giao Hàng Toàn Quốc</h3>
                            <p>Chúng tôi đảm bảo quy trình đóng gói nghiêm ngặt và giao hàng an toàn đến tận tay khách hàng trên khắp 63 tỉnh thành.</p>
                        </div>
                        <div className="feature-item reveal">
                            <FiGift className="feature-icon" />
                            <h3>Bộ Quà Tặng Cao Cấp</h3>
                            <p>Tất cả sản phẩm đều được đi kèm bộ hộp quà, túi xách và thiệp chúc mừng thiết kế riêng, sẵn sàng để gửi trao yêu thương.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Luxury Collections Section */}
            <section className="collections-section">
                <div className="container">
                    <div className="section-title-wrapper reveal">
                        <h2>Bộ Sưu Tập Tiêu Biểu</h2>
                        <div className="divider mx-auto"></div>
                    </div>
                    
                    <div className="collection-grid">
                        <div className="collection-card reveal">
                            <img src="/images/product1.png" alt="Bridal" />
                            <div className="col-overlay">
                                <h3>Váy Cô Dâu</h3>
                                <Link to="/products?category=Váy cô dâu" className="btn btn-outline-white">Khám phá</Link>
                            </div>
                        </div>
                        <div className="collection-card reveal">
                            <img src="/images/product5.png" alt="Groom" />
                            <div className="col-overlay">
                                <h3>Vest Chú Rể</h3>
                                <Link to="/products?category=Vest chú rể" className="btn btn-outline-white">Khám phá</Link>
                            </div>
                        </div>
                        <div className="collection-card reveal">
                            <img src="/images/product6.png" alt="Couple" />
                            <div className="col-overlay">
                                <h3>Cặp Đôi</h3>
                                <Link to="/products?category=Cặp đôi" className="btn btn-outline-white">Khám phá</Link>
                            </div>
                        </div>
                    </div>

                    <div className="view-all-wrapper reveal">
                        <Link to="/products" className="btn-view-all">
                            <span>XEM TẤT CẢ DANH MỤC</span>
                            <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials-section">
                <div className="container">
                    <div className="testimonial-quote reveal">
                        "Sản phẩm thực sự vượt xa mong đợi của tôi. Độ chi tiết của chiếc váy cưới mini giống hệt chiếc váy tôi đã mặc trong ngày cưới. Thật tuyệt vời để lưu giữ kỷ niệm."
                    </div>
                    <div className="testimonial-author reveal">
                        <span className="author-name">Minh Anh & Hoàng Nam</span>
                        <span className="author-title">Khách hàng tại Hà Nội</span>
                    </div>
                </div>
            </section>

            {/* Blog Section */}
            <section className="blog-section">
                <div className="container">
                    <div className="section-title-wrapper reveal">
                        <h2>Blog & Xu Hướng</h2>
                        <div className="divider mx-auto"></div>
                    </div>
                    
                    <div className="blog-grid">
                        <div className="blog-card reveal">
                            <div className="blog-img">
                                <img src="/images/product2.png" alt="Blog 1" />
                            </div>
                            <div className="blog-content">
                                <span className="blog-date">25 Mar, 2024</span>
                                <h4>Cách chọn mô hình cưới cho ngày trọng đại</h4>
                                <p>Lựa chọn mô hình cưới phù hợp với phong cách trang trí tiệc cưới của bạn là một nghệ thuật...</p>
                                <Link to="#" className="btn-read-more">Đọc tiếp <FiChevronRight /></Link>
                            </div>
                        </div>
                        <div className="blog-card reveal">
                            <div className="blog-img">
                                <img src="/images/product3.png" alt="Blog 2" />
                            </div>
                            <div className="blog-content">
                                <span className="blog-date">20 Mar, 2024</span>
                                <h4>Xu hướng trang trí tiệc cưới 2024</h4>
                                <p>Cùng Lọ Len Gift khám phá những xu hướng trang trí tối giản nhưng vẫn đậm chất sang trọng...</p>
                                <Link to="#" className="btn-read-more">Đọc tiếp <FiChevronRight /></Link>
                            </div>
                        </div>
                        <div className="blog-card reveal">
                            <div className="blog-img">
                                <img src="/images/product4.png" alt="Blog 3" />
                            </div>
                            <div className="blog-content">
                                <span className="blog-date">15 Mar, 2024</span>
                                <h4>Câu chuyện đằng sau mỗi tác phẩm</h4>
                                <p>Hành trình từ những sợi tơ mỏng manh đến khi trở thành một chiếc váy cưới mini tinh xảo...</p>
                                <Link to="#" className="btn-read-more">Đọc tiếp <FiChevronRight /></Link>
                            </div>
                        </div>
                    </div>

                    <div className="view-all-wrapper reveal">
                        <Link to="#" className="btn-view-all">
                            <span>XEM TẤT CẢ BLOG</span>
                            <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="newsletter-section">
                <div className="container">
                    <div className="newsletter-box reveal">
                        <h2>Tham Gia Boutique</h2>
                        <p>Nhận thông tin về các bộ sưu tập mới nhất và ưu đãi đặc quyền dành riêng cho bạn.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Email của bạn..." />
                            <button type="submit" className="btn-subscribe">Đăng ký</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
