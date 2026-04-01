const sql = require('mssql');
require('dotenv').config();

// Kiểm tra xem có đang chạy trên môi trường Render không
const isRender = process.env.RENDER === 'true' || process.env.NODE_ENV === 'production';

if (process.env.DB_USER && process.env.DB_PASSWORD) {
    // Cấu hình dạng biến lẻ cho Somee/Production
    config = {
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        server: process.env.DB_SERVER || 'localhost',
        database: process.env.DB_DATABASE || 'ShopMoHinhDB',
        port: parseInt(process.env.DB_PORT) || 1433,
        options: {
            encrypt: false,
            trustServerCertificate: true
        }
    };
    useStandardMssql = true;
    console.log('Using Individual Variables (SQL Server Authentication)');
} else if (process.env.DB_CONNECTION_STRING) {
    // Cấu hình dạng chuỗi kết nối
    config = {
        connectionString: process.env.DB_CONNECTION_STRING,
        options: {
            encrypt: false,
            trustServerCertificate: true
        }
    };
    useStandardMssql = true;
    console.log('Using Connection String (SQL Server Authentication)');
} else if (isRender) {
    // Nếu ở trên Render mà không có các biến trên thì báo lỗi rõ ràng
    console.error('CRITICAL ERROR: Thiếu cấu hình Database trên Render!');
    console.error('Bạn cần thêm DB_USER và DB_PASSWORD vào mục Environment Variables trên Render Dashboard.');
    process.exit(1);
} else {
    // Cấu hình mặc định Local (Windows Authentication)
    let sqlLocal;
    try {
        sqlLocal = require('mssql/msnodesqlv8');
    } catch (e) {
        // Chỉ hiện lỗi này nếu không phải Render
        console.error('Lỗi: Không tìm thấy driver Local (msnodesqlv8).');
    }

    if (sqlLocal) {
        config = {
            connectionString: `Driver={SQL Server};Server=${process.env.DB_SERVER || 'localhost'};Database=${process.env.DB_DATABASE || 'ShopMoHinhDB'};Trusted_Connection=yes;`,
            options: {
                trustedConnection: true
            }
        };
        console.log('Using Windows Authentication (Local)');
    } else {
        console.error('Không thể khởi tạo kết nối Database. Vui lòng kiểm tra lại cấu hình.');
        process.exit(1);
    }
}

const getPoolPromise = () => {
    let poolCreator;
    if (useStandardMssql) {
        poolCreator = sql;
    } else {
        try {
            poolCreator = require('mssql/msnodesqlv8');
        } catch (e) {
            throw new Error('Không thể khởi động driver Database trên môi trường này.');
        }
    }
    return new poolCreator.ConnectionPool(config)
        .connect()
        .then(pool => {
            console.log('Connected to SQL Server successfully!');
            return pool;
        })
        .catch(err => {
            console.error('Database Connection Failed! ', err);
            // Không thoát (exit) ở đây để Render có thể giữ container sống nếu cần debug
        });
};

const poolPromise = getPoolPromise();

module.exports = {
    sql, poolPromise
};
