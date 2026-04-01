import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
    return (
        <div className="about-page fade-in">
            <section className="about-hero">
                <div className="container">
                    <div className="hero-content reveal">
                        <h1>Câu Chuyện Của Lọ Len Gift</h1>
                        <p className="subtitle">Nơi Những Kỷ Niệm Được Lưu Giữ Mãi Mãi</p>
                        <div className="divider mx-auto"></div>
                    </div>
                </div>
            </section>

            <section className="about-content py-20">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-text reveal">
                            <h2>Sứ Mệnh Của Chúng Tôi</h2>
                            <p>
                                Tại Lọ Len Gift (Shop Mô Hình), chúng tôi tin rằng mỗi ngày cưới là một tuyệt tác duy nhất trong đời người. 
                                Sứ mệnh của chúng tôi là tái hiện lại vẻ đẹp rạng ngời đó thông qua những mô hình váy cưới và vest chú rể tinh xảo, 
                                giúp bạn lưu giúp khoảnh khắc hạnh phúc nhất một cách vẹn nguyên trên bàn làm việc hay trong tủ kính trưng bày.
                            </p>
                            <p>
                                Mỗi sản phẩm tại Lọ Len Gift không chỉ là một mô hình, mà là một tác phẩm nghệ thuật được chăm chút tỉ mỉ từ những chi tiết nhỏ nhất như ren, 
                                hạt cườm hay đường cắt may tinh tế.
                            </p>
                        </div>
                        <div className="about-image reveal">
                            <img src="/images/product4.png" alt="Craftsmanship" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="craftsmanship-section bg-secondary py-20">
                <div className="container">
                    <div className="section-title text-center reveal">
                        <h2>Nghệ Thuật Chế Tác</h2>
                        <div className="divider mx-auto"></div>
                    </div>
                    <div className="craft-features">
                        <div className="craft-item reveal">
                            <div className="craft-number">01</div>
                            <h3>Thiết Kế Tinh Xảo</h3>
                            <p>Chúng tôi nghiên cứu kỹ lưỡng các xu hướng váy cưới hiện đại để đưa vào từng bản thiết kế mô hình.</p>
                        </div>
                        <div className="craft-item reveal">
                            <div className="craft-number">02</div>
                            <h3>Chất Liệu Cao Cấp</h3>
                            <p>Chỉ sử dụng những loại vải vol, ren và phụ kiện cao cấp nhất để đảm bảo độ bền và vẻ đẹp sang trọng.</p>
                        </div>
                        <div className="craft-item reveal">
                            <div className="craft-number">03</div>
                            <h3>Bàn Tay Nghệ Nhân</h3>
                            <p>Từng đường kim mũi chỉ đều được thực hiện thủ công bởi những nghệ nhân có tâm huyết và tay nghề cao.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-stats py-20">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item reveal">
                            <span className="stat-number">5+</span>
                            <span className="stat-label">Năm Kinh Nghiệm</span>
                        </div>
                        <div className="stat-item reveal">
                            <span className="stat-number">2000+</span>
                            <span className="stat-label">Sản Phẩm Đã Giao</span>
                        </div>
                        <div className="stat-item reveal">
                            <span className="stat-number">1500+</span>
                            <span className="stat-label">Khách Hàng Hài Lòng</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-location py-20">
                <div className="container">
                    <div className="section-title text-center reveal">
                        <h2>Ghé Thăm Xưởng Chế Tác</h2>
                        <p>Long Hòa, Bình Thủy, Cần Thơ</p>
                        <div className="divider mx-auto"></div>
                    </div>
                    <div className="map-container">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.793282216892!2d105.7277864147429!3d10.03418599282773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0882dd1a3c613%3A0xe541c62f275e7a9b!2sLong%20Ho%C3%A0%2C%20Binh%20Thuy%2C%20Can%20Tho!5e0!3m2!1sen!2svn!4v1711910000000!5m2!1sen!2svn" 
                            width="100%" 
                            height="450" 
                            style={{ border: 0, borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} 
                            allowFullScreen="" 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lọ Len Gift Location"
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
