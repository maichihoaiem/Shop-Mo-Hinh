import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './ProductGallery.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ProductGallery = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE_URL}/products`)
            .then(res => res.json())
            .then(data => {
                setProducts(data.slice(0, 6));
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching products:', err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="container py-20 text-center">Đang tải sản phẩm...</div>;

    return (
        <section id="products" className="product-gallery py-20">
            <div className="container">
                <div className="section-header text-center mb-16">
                    <h2 className="fade-in">Bộ Sưu Tập Của Chúng Tôi</h2>
                    <h3 className="fade-in">Những Thiết Kế Tinh Xảo Nhất</h3>
                    <div className="divider mx-auto"></div>
                </div>
                
                <div className="home-products-slider">
                    {products.map(product => (
                        <div key={product.id} className="product-card fade-in">
                            <div className="product-img-wrapper">
                                <img 
                                    src={product.image && product.image.startsWith('/uploads') ? `${API_BASE_URL.replace('/api', '')}${product.image}` : (product.image || '')} 
                                    alt={product.name} 
                                    className="product-img" 
                                />
                                <div className="product-overlay">
                                    <Link to={`/product/${product.id}`} className="btn btn-primary">Xem Chi Tiết</Link>
                                </div>
                            </div>
                            <div className="product-info">
                                <h4>{product.name}</h4>
                                <p className="product-desc">{product.description}</p>
                                <p className="product-price">
                                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                                </p>
                            </div>
                        </div>
                    ))}                </div>

                <div className="view-all-wrapper fade-in">
                    <Link to="/products" className="btn-view-all">
                        <span>XEM TẤT CẢ SẢN PHẨM</span>
                        <FiArrowRight />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProductGallery;
