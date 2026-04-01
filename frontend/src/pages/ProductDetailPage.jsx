import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiChevronLeft, FiMinus, FiPlus, FiShoppingBag, FiHeart, FiShare2, FiCheckCircle } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './ProductDetailPage.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ProductDetailPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('description');
    const [showToast, setShowToast] = useState(false);
    const [activeImage, setActiveImage] = useState('');
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchProductDetail();
    }, [id]);

    const fetchProductDetail = async () => {
        setLoading(true);
        try {
            // Fetch main product
            const response = await fetch(`${API_BASE_URL}/products/${id}`);
            const data = await response.json();
            
            // Parse JSON fields
            try {
                if (data.images && typeof data.images === 'string') {
                    data.image_list = JSON.parse(data.images);
                } else {
                    data.image_list = [data.image];
                }

                if (data.specifications && typeof data.specifications === 'string') {
                    data.spec_list = JSON.parse(data.specifications);
                } else {
                    data.spec_list = {};
                }
            } catch (e) {
                console.error("Error parsing product JSON fields", e);
                data.image_list = [data.image];
                data.spec_list = {};
            }

            setProduct(data);
            setActiveImage(data.image);

            // Fetch related products (same category)
            const allRes = await fetch(`${API_BASE_URL}/products`);
            const allData = await allRes.json();
            const related = allData
                .filter(p => p.category === data.category && p.id !== data.id)
                .slice(0, 4);
            setRelatedProducts(related);
            
            setLoading(false);
        } catch (error) {
            console.error('Error fetching product detail:', error);
            setLoading(false);
        }
    };

    const handleQuantityChange = (type) => {
        if (type === 'inc') setQuantity(q => q + 1);
        if (type === 'dec' && quantity > 1) setQuantity(q => q - 1);
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const handleBuyNow = () => {
        addToCart(product, quantity);
        navigate('/checkout');
    };

    const getImageUrl = (url) => {
        if (!url) return '';
        const base = API_BASE_URL.replace('/api', '');
        return url.startsWith('/uploads') ? `${base}${url}` : url;
    };

    if (loading) return <div className="loading-container">Đang tải tuyệt tác...</div>;
    if (!product) return <div className="error-container">Sản phẩm không tồn tại.</div>;

    return (
        <div className="product-detail-page fade-in">
            <div className="container">
                <Link to="/products" className="back-link">
                    <FiChevronLeft /> Quay lại danh sách
                </Link>

                <div className="product-main-grid">
                    {/* Left: Image Gallery */}
                    <div className="product-gallery-view">
                        <div className="main-image-container">
                            <img src={getImageUrl(activeImage || product.image)} alt={product.name} className="main-product-img" />
                            <div className="product-badge-detail">{product.category}</div>
                        </div>
                        {/* Dynamic Thumbnails */}
                        {product.image_list && product.image_list.length > 1 && (
                            <div className="thumbnail-list">
                                {product.image_list.map((img, idx) => (
                                    <div 
                                        key={idx} 
                                        className={`thumb ${activeImage === img ? 'active' : ''}`}
                                        onClick={() => setActiveImage(img)}
                                    >
                                        <img src={getImageUrl(img)} alt={`Góc nhìn ${idx + 1}`} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Product Info */}
                    <div className="product-info-view">
                        <div className="product-header">
                            <h1 className="product-title">{product.name}</h1>
                            <div className="product-meta">
                                <span className="sku">Mã SP: LOLEN-{product.id}00</span>
                                <span className="availability"><FiCheckCircle /> Còn hàng</span>
                            </div>
                            <div className="product-price-detail">
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                            </div>
                        </div>

                        <div className="product-short-desc">
                            <p>{product.description}</p>
                            <ul>
                                <li><FiCheckCircle /> Chất liệu cao cấp tự nhiên.</li>
                                <li><FiCheckCircle /> Chế tác thủ công 100%.</li>
                                <li><FiCheckCircle /> Đóng gói hộp quà sang trọng.</li>
                            </ul>
                        </div>

                        <div className="purchase-controls">
                            <div className="quantity-box">
                                <button onClick={() => handleQuantityChange('dec')}><FiMinus /></button>
                                <span>{quantity}</span>
                                <button onClick={() => handleQuantityChange('inc')}><FiPlus /></button>
                            </div>
                            
                            <div className="action-buttons">
                                <button className="btn-add-cart" onClick={handleAddToCart}>
                                    <FiShoppingBag /> THÊM VÀO GIỎ HÀNG
                                </button>
                                <button className="btn-buy-now" onClick={handleBuyNow}>MUA NGAY</button>
                            </div>
                        </div>

                        <div className="product-extra-actions">
                            <button className="action-item"><FiHeart /> Yêu thích</button>
                            <button className="action-item"><FiShare2 /> Chia sẻ</button>
                        </div>

                        {/* Tabs */}
                        <div className="product-tabs">
                            <div className="tab-headers">
                                <button 
                                    className={activeTab === 'description' ? 'active' : ''} 
                                    onClick={() => setActiveTab('description')}
                                >
                                    MÔ TẢ CHI TIẾT
                                </button>
                                <button 
                                    className={activeTab === 'specs' ? 'active' : ''} 
                                    onClick={() => setActiveTab('specs')}
                                >
                                    THÔNG SỐ KỸ THUẬT
                                </button>
                            </div>
                            <div className="tab-content">
                                {activeTab === 'description' ? (
                                    <div className="tab-pane fade-in-sm">
                                        <div dangerouslySetInnerHTML={{ __html: product.description.replace(/\n/g, '<br/>') }} />
                                        <p style={{ marginTop: '20px', color: 'var(--text-light)', fontStyle: 'italic' }}>
                                            * Lưu ý: Mỗi sản phẩm của Lọ Len Gift đều được thiết kế và chế tác thủ công nên sẽ có những nét riêng biệt độc đáo duy nhất.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="tab-pane fade-in-sm">
                                        {Object.keys(product.spec_list).length > 0 ? (
                                            <ul className="specs-list">
                                                {Object.entries(product.spec_list).map(([label, value], idx) => (
                                                    <li key={idx}><span>{label}:</span> {value}</li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p>Chưa có thông số kỹ thuật chi tiết cho sản phẩm này.</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="related-section">
                        <div className="section-title">
                            <h2>SẢN PHẨM LIÊN QUAN</h2>
                            <div className="divider"></div>
                        </div>
                        <div className="related-grid">
                            {relatedProducts.map(p => (
                                <Link to={`/product/${p.id}`} key={p.id} className="related-card reveal">
                                    <div className="related-img">
                                        <img src={getImageUrl(p.image)} alt={p.name} />
                                    </div>
                                    <div className="related-info">
                                        <h4>{p.name}</h4>
                                        <p>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.price)}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Success Toast */}
            <div className={`cart-toast ${showToast ? 'show' : ''}`}>
                <div className="toast-content">
                    <FiCheckCircle />
                    <span>Đã thêm vào giỏ hàng thành công!</span>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
