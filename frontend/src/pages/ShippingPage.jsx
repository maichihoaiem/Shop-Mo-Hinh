import React, { useEffect } from 'react';
import { FiTruck, FiClock, FiShield, FiMapPin } from 'react-icons/fi';
import './ShippingPage.css';

const ShippingPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="shipping-page fade-in">
            <section className="shipping-hero">
                <div className="container">
                    <div className="hero-content reveal">
                        <h1>Chính Sách Vận Chuyển</h1>
                        <p className="subtitle">Nhanh Chóng - Cẩn Thận - Tuyệt Đối</p>
                        <div className="divider mx-auto"></div>
                    </div>
                </div>
            </section>

            <section className="shipping-info py-20">
                <div className="container">
                    <div className="info-grid">
                        <div className="info-card reveal">
                            <FiTruck className="info-icon" />
                            <h3>Phạm Vi Giao Hàng</h3>
                            <p>Lọ Len Gift hỗ trợ giao hàng tận nơi trên toàn quốc (63 tỉnh thành). Chúng tôi sử dụng các đơn vị vận chuyển uy tín như GHTK, Viettel Post để đảm bảo hàng hóa an toàn.</p>
                        </div>
                        <div className="info-card reveal">
                            <FiClock className="info-icon" />
                            <h3>Thời Gian Nhận Hàng</h3>
                            <p>Sản phẩm của chúng tôi là hàng thủ công mỹ nghệ tinh xảo, nên thời gian giao hàng bao gồm cả thời gian hoàn thiện sản phẩm.</p>
                        </div>
                        <div className="info-card reveal">
                            <FiShield className="info-icon" />
                            <h3>Bảo Hiểm Hàng Hóa</h3>
                            <p>Mọi đơn hàng đều được đóng gói tỉ mỉ trong hộp gỗ hoặc hộp carton siêu cứng và được bảo hiểm 100% giá trị trong suốt quá trình vận chuyển.</p>
                        </div>
                    </div>

                    <div className="fees-section mt-20 reveal">
                        <h2 className="text-center">Biểu Phí Vận Chuyển</h2>
                        <div className="divider mx-auto"></div>
                        <div className="fees-table-container">
                            <table className="fees-table">
                                <thead>
                                    <tr>
                                        <th>Khu vực</th>
                                        <th>Loại đơn hàng</th>
                                        <th>Phí vận chuyển</th>
                                        <th>Thời gian dự kiến</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Nội thành Cần Thơ</strong></td>
                                        <td>Mọi đơn hàng</td>
                                        <td><span className="price">Miễn phí</span></td>
                                        <td>1-2 ngày</td>
                                    </tr>
                                    <tr>
                                        <td><strong>TP. Hồ Chí Minh</strong></td>
                                        <td>Mọi đơn hàng</td>
                                        <td><span className="price">30.000₫</span></td>
                                        <td>2-3 ngày</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Các tỉnh thành khác</strong></td>
                                        <td>Dưới 2.000.000₫</td>
                                        <td><span className="price">45.000₫</span></td>
                                        <td>3-5 ngày</td>
                                    </tr>
                                    <tr className="highlight-row">
                                        <td><strong>Toàn quốc</strong></td>
                                        <td>Trên 2.000.000₫</td>
                                        <td><span className="free-badge">Miễn phí ship</span></td>
                                        <td>Theo khu vực</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="shipping-notes mt-20 reveal">
                        <h3>Lưu ý quan trọng:</h3>
                        <ul>
                            <li><FiCheckCircle /> Quý khách vui lòng kiểm tra sản phẩm trước khi thanh toán.</li>
                            <li><FiCheckCircle /> Trong trường hợp sản phẩm bị hư hỏng do vận chuyển, Lọ Len Gift sẽ đổi mới sản phẩm tương đương mà không thu thêm bất kỳ khoản phí nào.</li>
                            <li><FiCheckCircle /> Thời gian giao hàng có thể thay đổi trong các dịp lễ tết hoặc điều kiện thời tiết bất khả kháng.</li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
};

const FiCheckCircle = () => (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{color: 'var(--primary)', marginRight: '10px'}}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);

export default ShippingPage;
