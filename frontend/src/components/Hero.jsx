import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();
    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <img src="/images/banner_products.png" alt="Wedding Banner" className="hero-img" />
            <div className="container">
                <div className="hero-content text-center mx-auto">
                    <h2>Lọ Len Gift.</h2>
                    <h1>Lưu Giữ Kỷ Niệm Cưới</h1>
                    <p className="mx-auto">Mỗi tác phẩm là một câu chuyện tình yêu được khắc họa qua những mô hình thủ công tinh xảo nhất.</p>
                    <div className="hero-btns">
                        <button className="btn btn-hero-primary" onClick={() => navigate('/products')}>KHÁM PHÁ BỘ SƯU TẬP</button>
                        <button className="btn btn-hero-outline" onClick={() => navigate('/about')}>VỀ CHÚNG TÔI</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
