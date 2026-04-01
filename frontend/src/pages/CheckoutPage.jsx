import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiChevronLeft, FiTrash2, FiMapPin, FiPhone, FiUser, FiCreditCard, FiTruck, FiCheckCircle } from 'react-icons/fi';
import './CheckoutPage.css';

const CheckoutPage = () => {
    const { cart, getCartTotal, removeFromCart, updateQuantity, clearCart } = useCart();
    const navigate = useNavigate();
    
    // States for location API
    const [provinces, setProvinces] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [isLoadingLoc, setIsLoadingLoc] = useState(false);

    const [orderStep, setOrderStep] = useState(1); // 1: Cart, 2: Shipping, 3: Success
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        address: '',
        city: 'Cần Thơ',
        district: '',
        note: '',
        paymentMethod: 'cod'
    });

    // Fetch Provinces on mount
    useEffect(() => {
        const fetchProvinces = async () => {
            try {
                const response = await fetch('https://provinces.open-api.vn/api/p/');
                const data = await response.json();
                setProvinces(data);
            } catch (error) {
                console.error('Error fetching provinces:', error);
            }
        };
        fetchProvinces();
    }, []);

    // Fetch Districts when city (province) changes
    useEffect(() => {
        const selectedProvince = provinces.find(p => p.name === formData.city);
        if (selectedProvince) {
            const fetchDistricts = async () => {
                try {
                    setIsLoadingLoc(true);
                    const response = await fetch(`https://provinces.open-api.vn/api/p/${selectedProvince.code}?depth=2`);
                    const data = await response.json();
                    setDistricts(data.districts || []);
                    setIsLoadingLoc(false);
                } catch (error) {
                    console.error('Error fetching districts:', error);
                    setIsLoadingLoc(false);
                }
            };
            fetchDistricts();
        }
    }, [formData.city, provinces]);

    // Shipping fee logic: Local Cần Thơ = 0, Major Cities = 30k, Others = 45k
    const calculateShipping = () => {
        if (formData.city === 'Cần Thơ') return 0;
        const majorCities = ["Thành phố Hồ Chí Minh", "Thành phố Hà Nội", "Thành phố Đà Nẵng", "Thành phố Hải Phòng"];
        if (majorCities.includes(formData.city)) return 30000;
        return 45000;
    };

    const shippingFee = calculateShipping();
    const total = getCartTotal() + shippingFee;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: value,
            // Reset district when city changes
            ...(name === 'city' ? { district: '' } : {})
        }));
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        setOrderStep(3);
        clearCart();
    };

    if (orderStep === 3) {
        return (
            <div className="checkout-success fade-in">
                <div className="container">
                    <div className="success-card reveal">
                        <FiCheckCircle className="success-icon" />
                        <h1>Đặt Hàng Thành Công!</h1>
                        <p>Cảm ơn bạn đã tin tưởng Lọ Len Gift. Chúng tôi sẽ sớm liên hệ để xác nhận đơn hàng của bạn.</p>
                        <div className="order-details-mini">
                            <p>Mã đơn hàng: <strong>#LOLEN-{Math.floor(Math.random() * 90000) + 10000}</strong></p>
                            <p>Phương thức: <strong>{formData.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng' : 'Chuyển khoản ngân hàng'}</strong></p>
                        </div>
                        <button className="btn btn-primary" onClick={() => navigate('/')}>QUAY LẠI TRANG CHỦ</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="checkout-page fade-in">
            <div className="container">
                <Link to="/products" className="back-link">
                    <FiChevronLeft /> TIẾP TỤC MUA SẮM
                </Link>

                <div className="checkout-grid mt-10">
                    {/* Left Column: Cart Items or Shipping Form */}
                    <div className="checkout-main">
                        {orderStep === 1 ? (
                            <div className="cart-review-section">
                                <h2>Giỏ hàng của bạn ({cart.length})</h2>
                                {cart.length === 0 ? (
                                    <div className="empty-cart-msg">
                                        <p>Giỏ hàng đang trống.</p>
                                        <Link to="/products" className="premium-link">Đi mua sắm ngay</Link>
                                    </div>
                                ) : (
                                    <div className="cart-items-list">
                                        {cart.map(item => (
                                            <div key={item.id} className="checkout-item">
                                                <div className="item-img">
                                                    <img src={item.image} alt={item.name} />
                                                </div>
                                                <div className="item-info">
                                                    <h4>{item.name}</h4>
                                                    <p className="item-category">{item.category}</p>
                                                    <div className="item-controls">
                                                        <div className="item-qty">
                                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                                            <span>{item.quantity}</span>
                                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                                        </div>
                                                        <button className="remove-item" onClick={() => removeFromCart(item.id)}>
                                                            <FiTrash2 /> Xóa
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="item-price">
                                                    {(item.price * item.quantity).toLocaleString()}₫
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="shipping-form-section">
                                <h2>Thông tin giao hàng</h2>
                                <form id="checkout-form" onSubmit={handlePlaceOrder}>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label><FiUser /> Họ và tên</label>
                                            <input type="text" name="fullName" required placeholder="Nhập họ và tên" value={formData.fullName} onChange={handleChange} />
                                        </div>
                                        <div className="form-group">
                                            <label><FiPhone /> Số điện thoại</label>
                                            <input type="tel" name="phone" required placeholder="Nhập số điện thoại" value={formData.phone} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="form-group full">
                                        <label><FiMapPin /> Địa chỉ chi tiết</label>
                                        <input type="text" name="address" required placeholder="Số nhà, tên đường, phường/xã" value={formData.address} onChange={handleChange} />
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Tỉnh / Thành phố</label>
                                            <select name="city" value={formData.city} onChange={handleChange}>
                                                {provinces.map(province => (
                                                    <option key={province.code} value={province.name}>{province.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label>Quận / Huyện</label>
                                            <select 
                                                name="district" 
                                                value={formData.district} 
                                                onChange={handleChange}
                                                disabled={!formData.city || isLoadingLoc}
                                            >
                                                <option value="">Chọn Quận / Huyện</option>
                                                {districts.map(district => (
                                                    <option key={district.code} value={district.name}>{district.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-group full">
                                        <label>Ghi chú đơn hàng (Tùy chọn)</label>
                                        <textarea name="note" rows="3" placeholder="Yêu cầu đặc biệt về sản phẩm hoặc thời gian giao hàng" value={formData.note} onChange={handleChange}></textarea>
                                    </div>

                                    <div className="payment-methods mt-10">
                                        <h3>Phương thức thanh toán</h3>
                                        <div className={`payment-option ${formData.paymentMethod === 'cod' ? 'active' : ''}`} onClick={() => setFormData({...formData, paymentMethod: 'cod'})}>
                                            <input type="radio" checked={formData.paymentMethod === 'cod'} readOnly />
                                            <div className="payment-icon"><FiTruck /></div>
                                            <div className="payment-text">
                                                <strong>Thanh toán khi nhận hàng (COD)</strong>
                                                <p>Giao hàng và thu tiền tận nơi trên toàn quốc.</p>
                                            </div>
                                        </div>
                                        <div className={`payment-option ${formData.paymentMethod === 'bank' ? 'active' : ''}`} onClick={() => setFormData({...formData, paymentMethod: 'bank'})}>
                                            <input type="radio" checked={formData.paymentMethod === 'bank'} readOnly />
                                            <div className="payment-icon"><FiCreditCard /></div>
                                            <div className="payment-text">
                                                <strong>Chuyển khoản ngân hàng</strong>
                                                <p>Thành toán qua Techcombank hoặc Vietcombank.</p>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="checkout-summary-container">
                        <div className="summary-card">
                            <h3>Tóm tắt đơn hàng</h3>
                            <div className="summary-row">
                                <span>Tạm tính ({cart.length} sản phẩm)</span>
                                <span>{getCartTotal().toLocaleString()}₫</span>
                            </div>
                            <div className="summary-row">
                                <span>Phí vận chuyển</span>
                                <span>{shippingFee === 0 ? 'Miễn phí' : `${shippingFee.toLocaleString()}₫`}</span>
                            </div>
                            <div className="summary-divider"></div>
                            <div className="summary-row total">
                                <span>Tổng cộng</span>
                                <span>{total.toLocaleString()}₫</span>
                            </div>

                            {orderStep === 1 ? (
                                <button className="btn btn-primary w-full mt-10" disabled={cart.length === 0} onClick={() => setOrderStep(2)}>
                                    TIẾP TỤC ĐẶT HÀNG
                                </button>
                            ) : (
                                <div className="action-buttons-final">
                                    <button className="btn btn-secondary" onClick={() => setOrderStep(1)}>
                                        QUAY LẠI GIỎ HÀNG
                                    </button>
                                    <button type="submit" form="checkout-form" className="btn btn-primary">
                                        XÁC NHẬN ĐẶT HÀNG
                                    </button>
                                </div>
                            )}

                            <div className="summary-info mt-10">
                                <p><small>Bằng cách nhấn Đặt hàng, bạn đồng ý với <Link to="/shipping" target="_blank" className="premium-link">Chính sách vận chuyển</Link> và quy định của Lọ Len Gift.</small></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
