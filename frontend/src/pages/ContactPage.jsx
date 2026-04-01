import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import './ContactPage.css';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setSubmitted(true);
        // Reset form after 3 seconds
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 3000);
    };

    return (
        <div className="contact-page fade-in">
            <section className="contact-hero">
                <div className="container">
                    <div className="hero-content reveal">
                        <h1>Liên Hệ Với Chúng Tôi</h1>
                        <p className="subtitle">Hãy Để Chúng Tôi Giúp Bạn Lưu Giữ Kỷ Niệm</p>
                        <div className="divider mx-auto"></div>
                    </div>
                </div>
            </section>

            <section className="contact-content py-20">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Info */}
                        <div className="contact-info reveal">
                            <div className="info-item">
                                <div className="info-icon">
                                    <FiMapPin />
                                </div>
                                <div className="info-text">
                                    <h3>Địa Chỉ</h3>
                                    <p>Long Hòa, Bình Thủy, Cần Thơ</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <FiPhone />
                                </div>
                                <div className="info-text">
                                    <h3>Điện Thoại</h3>
                                    <p>0398 104 122</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <FiMail />
                                </div>
                                <div className="info-text">
                                    <h3>Email</h3>
                                    <p>contact@lolen-gift.com</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <FiClock />
                                </div>
                                <div className="info-text">
                                    <h3>Giờ Làm Việc</h3>
                                    <p>Thứ 2 - Thứ 7: 08:00 - 20:00</p>
                                    <p>Chủ Nhật: 09:00 - 17:00</p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-container reveal">
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <input 
                                        type="text" 
                                        name="name" 
                                        placeholder="Họ và tên của bạn" 
                                        value={formData.name}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <input 
                                        type="email" 
                                        name="email" 
                                        placeholder="Địa chỉ Email" 
                                        value={formData.email}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <input 
                                        type="text" 
                                        name="subject" 
                                        placeholder="Chủ đề quan tâm" 
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <textarea 
                                        name="message" 
                                        placeholder="Tin nhắn của bạn..." 
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary btn-send">
                                    {submitted ? 'Đã gửi thành công!' : <>Gửi Tin Nhắn <FiSend /></>}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Google Map Section */}
            <section className="map-section">
                <div className="container px-0">
                    <div className="map-container" style={{ height: '450px', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.793282216892!2d105.7277864147429!3d10.03418599282773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0882dd1a3c613%3A0xe541c62f275e7a9b!2sLong%20Ho%C3%A0%2C%20Binh%20Thuy%2C%20Can%20Tho!5e0!3m2!1sen!2svn!4v1711910000000!5m2!1sen!2svn" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen="" 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lọ Len Gift Contact Location"
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
