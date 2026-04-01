import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500); // 2.5 seconds of elegance

        return () => clearTimeout(timer);
    }, []);

    if (!isLoading) return null;

    return (
        <div className="loading-screen">
            <div className="loading-content">
                <div className="loading-logo">
                    <h1>Lọ Len Gift<span>.</span></h1>
                    <p>Cửa Hàng Mô Hình Cưới Mini</p>
                </div>
                <div className="loading-bar-container">
                    <div className="loading-bar"></div>
                </div>
                <div className="loading-text">Đang chuẩn bị tuyệt tác...</div>
            </div>
        </div>
    );
};

export default LoadingScreen;
