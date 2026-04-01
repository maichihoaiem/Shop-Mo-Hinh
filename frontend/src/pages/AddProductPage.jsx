import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './AddProductPage.css';

const AddProductPage = () => {
    const { token } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Váy cô dâu'
    });
    const [imageFiles, setImageFiles] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
    const [activePreviewIndex, setActivePreviewIndex] = useState(0);
    const [specifications, setSpecifications] = useState([
        { label: '', value: '' }
    ]);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (status.message) setStatus({ type: '', message: '' });
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setImageFiles(prev => [...prev, ...files]);
            const newUrls = files.map(file => URL.createObjectURL(file));
            setPreviewUrls(prev => [...prev, ...newUrls]);
        }
    };

    const removeImage = (index) => {
        const newFiles = [...imageFiles];
        newFiles.splice(index, 1);
        setImageFiles(newFiles);

        const newUrls = [...previewUrls];
        URL.revokeObjectURL(newUrls[index]);
        newUrls.splice(index, 1);
        setPreviewUrls(newUrls);

        if (activePreviewIndex >= newUrls.length) {
            setActivePreviewIndex(Math.max(0, newUrls.length - 1));
        }
    };

    const handleSpecChange = (index, field, value) => {
        const newSpecs = [...specifications];
        newSpecs[index][field] = value;
        setSpecifications(newSpecs);
    };

    const addSpecRow = () => {
        setSpecifications([...specifications, { label: '', value: '' }]);
    };

    const removeSpecRow = (index) => {
        const newSpecs = [...specifications];
        newSpecs.splice(index, 1);
        setSpecifications(newSpecs);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (imageFiles.length === 0) {
            return setStatus({ type: 'error', message: 'Vui lòng chọn ít nhất một hình ảnh cho sản phẩm' });
        }

        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            const dataToSend = new FormData();
            dataToSend.append('name', formData.name);
            dataToSend.append('description', formData.description);
            dataToSend.append('price', formData.price);
            dataToSend.append('category', formData.category);
            
            // Append multiple files
            imageFiles.forEach(file => {
                dataToSend.append('images', file);
            });

            // Filter and process specifications
            const validSpecs = {};
            specifications.forEach(spec => {
                if (spec.label && spec.value) {
                    validSpecs[spec.label] = spec.value;
                }
            });
            dataToSend.append('specifications', JSON.stringify(validSpecs));

            const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
            const response = await fetch(`${apiBase}/products`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: dataToSend
            });

            const data = await response.json();

            if (response.ok) {
                setStatus({ type: 'success', message: 'Sản phẩm, hình ảnh và thông số đã được đăng tải thành công!' });
                setFormData({
                    name: '',
                    description: '',
                    price: '',
                    category: 'Váy cô dâu'
                });
                setImageFiles([]);
                setPreviewUrls([]);
                setSpecifications([{ label: '', value: '' }]);
            } else {
                setStatus({ type: 'error', message: data.error || 'Lỗi khi thêm sản phẩm' });
            }
        } catch (err) {
            setStatus({ type: 'error', message: 'Không thể kết nối đến máy chủ' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="admin-page fade-in">
            <div className="admin-container">
                <div className="admin-header">
                    <h1>Đăng Sản Phẩm Mới</h1>
                    <p>Thêm tuyệt tác mới vào bộ sưu tập Lọ Len Gift</p>
                    <div className="divider"></div>
                </div>

                {status.message && (
                    <div className={`status-msg ${status.type}`}>
                        {status.message}
                    </div>
                )}

                <div className="admin-grid">
                    <div className="admin-card">
                        <form className="product-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Tên sản phẩm</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Ví dụ: Váy Cưới Công Chúa Ren"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="price">Giá bán (VNĐ)</label>
                                    <input
                                        type="number"
                                        id="price"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                        placeholder="Ví dụ: 1500000"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="category">Danh mục</label>
                                    <select
                                        id="category"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="Váy cô dâu">Váy Cô Dâu</option>
                                        <option value="Vest chú rể">Vest Chú Rể</option>
                                        <option value="Cặp đôi">Cặp Đôi</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="image">Hình ảnh sản phẩm</label>
                                <div className="file-input-wrapper">
                                    <input
                                        type="file"
                                        id="images"
                                        name="images"
                                        onChange={handleFileChange}
                                        accept="image/*"
                                        multiple
                                    />
                                    <div className="file-custom">
                                        {imageFiles.length > 0 ? `Đã chọn ${imageFiles.length} hình ảnh` : 'Nhấn để chọn ảnh (Bắt buộc ít nhất 1 ảnh)'}
                                    </div>
                                </div>
                            </div>

                            <div className="form-group specs-section">
                                <label>Thông số kỹ thuật</label>
                                {specifications.map((spec, index) => (
                                    <div key={index} className="spec-row">
                                        <input
                                            type="text"
                                            placeholder="Tên (VD: Kích thước)"
                                            value={spec.label}
                                            onChange={(e) => handleSpecChange(index, 'label', e.target.value)}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Giá trị (VD: 20cm)"
                                            value={spec.value}
                                            onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                                        />
                                        {specifications.length > 1 && (
                                            <button type="button" className="btn-remove-spec" onClick={() => removeSpecRow(index)} title="Xóa dòng">&times;</button>
                                        )}
                                    </div>
                                ))}
                                <button type="button" className="btn-add-spec" onClick={addSpecRow}>
                                    + Thêm dòng thông số
                                </button>
                            </div>

                            <div className="form-group">
                                <label htmlFor="description">Mô tả sản phẩm</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder="Mô tả chi tiết về chất liệu, kiểu dáng..."
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-submit" disabled={isSubmitting}>
                                {isSubmitting ? 'ĐANG ĐĂNG TẢI...' : 'ĐĂNG SẢN PHẨM'}
                            </button>
                        </form>
                    </div>

                    <div className="admin-card preview-card">
                        <h3>Xem trước hiển thị</h3>
                        <div className="image-preview">
                            {previewUrls.length > 0 ? (
                                <img src={previewUrls[activePreviewIndex]} alt="Preview" />
                            ) : (
                                <div className="no-image">Chưa có hình ảnh</div>
                            )}
                        </div>
                        {previewUrls.length > 1 && (
                            <div className="multi-preview-list">
                                {previewUrls.map((url, idx) => (
                                    <div 
                                        key={idx} 
                                        className={`preview-thumb ${activePreviewIndex === idx ? 'active' : ''}`}
                                        onClick={() => setActivePreviewIndex(idx)}
                                    >
                                        <img src={url} alt={`Thumbnail ${idx}`} />
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="preview-details">
                            <h3>{formData.name || 'Tên sản phẩm'}</h3>
                            <p className="preview-price">
                                {formData.price ? Number(formData.price).toLocaleString('vi-VN') + '₫' : '0₫'}
                            </p>
                            
                            <div className="preview-specs" style={{ marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '10px' }}>
                                {specifications.map((spec, idx) => (
                                    spec.label && spec.value && (
                                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', padding: '2px 0' }}>
                                            <span style={{ color: '#999' }}>{spec.label}:</span>
                                            <span style={{ fontWeight: 600 }}>{spec.value}</span>
                                        </div>
                                    )
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddProductPage;
