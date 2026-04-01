const sql = require('mssql');
require('dotenv').config();

let config;
let useStandardMssql = false;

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
} else {
    // Cấu hình mặc định Local (Windows Authentication)
    let sqlLocal;
    try {
        sqlLocal = require('mssql/msnodesqlv8');
    } catch (e) {
        console.error('Lỗi: Không tìm thấy module msnodesqlv8 (Cần cho Local Windows Auth).');
        console.error('Nếu bạn đang ở trên Linux/Render, mã nguồn vẫn sẽ chạy nếu có DB_CONNECTION_STRING hoặc User/Pass.');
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
        // Fallback or error
        console.error('Cảnh báo: Không thể khởi tạo kết nối Local (Thiếu driver).');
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
            throw new Error('Không thể khởi tạo SQL Pool: Thiếu driver phù hợp.');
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
            process.exit(1);
        });
};

const poolPromise = getPoolPromise();

module.exports = {
    sql, poolPromise
};
